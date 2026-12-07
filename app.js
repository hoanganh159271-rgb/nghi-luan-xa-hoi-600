(() => {
  'use strict';

  const { sources: readingSources = [], prompts = [], readings = [] } = window.NLXH_REFERENCES || {};
  const { sources: skillSources = [], stages = [] } = window.NLXH_SKILLS || {};
  const { outline, byPrompt, referencePrompt } = window.NLXH_RUBRICS;
  const evidence = window.NLXH_EVIDENCE || [];
  const sourceMap = new Map([...readingSources, ...skillSources].map(source => [source.id, source]));
  const promptsById = new Map(prompts.map(prompt => [prompt.id, prompt]));
  const stageIds = new Set(stages.map(stage => stage.id));
  const fieldsByKey = new Map(stages.flatMap(stage => stage.fields.map(field => [stage.id + ':' + field.id, field])));
  const checkIds = new Set(stages.flatMap(stage => stage.checks.map(check => stage.id + ':' + check.id)));
  const reviewChecksByPrompt = new Map(Object.entries(byPrompt).map(([id, plan]) => [
    id, (plan.review || []).map((label, index) => ({ id: `theo-de-${index + 1}`, label }))
  ]));
  const reviewStage = 'ra-soat';
  const evidenceById = new Map(evidence.map(item => [item.id, item]));
  const KEY = 'nlxh-600-workshop-v1';
  const CUSTOM = 'tu-chon';
  const TIMER_MS = 40 * 60 * 1000;
  const views = ['xuong-viet', 'dan-chung', 'thu-vien'];
  const $ = id => document.getElementById(id);
  const formatDate = new Intl.DateTimeFormat('vi-VN', { dateStyle: 'short', timeStyle: 'short' });
  const editor = $('draft');
  const promptSelect = $('prompt-select');
  const guide = $('guide');
  const stageBar = $('stage-bar');
  const versions = $('versions-dialog');
  const wordCount = text => text.trim() ? text.trim().split(/\s+/u).length : 0;
  const escape = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
  const fold = value => String(value ?? '').normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/đ/g, 'd');
  const object = value => value !== null && typeof value === 'object' && !Array.isArray(value);
  const short = (value, max) => typeof value === 'string' && value.length <= max;
  const initialPrompt = prompts[0]?.id || CUSTOM;
  const initialStage = stages[0]?.id || '';
  let state = readState() || { active: initialPrompt, custom: '', drafts: {} };
  let filter = '';
  let timerEnd = 0;
  let timeRemaining = TIMER_MS;
  let noticeTimer = 0;

  function isPrompt(id) {
    return id === CUSTOM || promptsById.has(id);
  }

  function validDraft(draft, promptId) {
    if (!object(draft) || !short(draft.text, 30000) || !stageIds.has(draft.stage) ||
        !object(draft.notes) || !object(draft.checked) || !Array.isArray(draft.evidence) || !Array.isArray(draft.versions)) return false;
    const topicChecks = (reviewChecksByPrompt.get(promptId) || []).map(check => `${reviewStage}:${check.id}`);
    return Object.entries(draft.notes).every(([key, value]) => fieldsByKey.has(key) && short(value, 2500)) &&
      Object.entries(draft.checked).every(([key, value]) => (checkIds.has(key) || topicChecks.includes(key)) && typeof value === 'boolean') &&
      draft.evidence.every(id => evidenceById.has(id)) && new Set(draft.evidence).size === draft.evidence.length &&
      draft.versions.length <= 5 && draft.versions.every(entry => object(entry) && short(entry.text, 30000) &&
        short(entry.date, 40) && Number.isFinite(Date.parse(entry.date)));
  }

  function validState(value) {
    return object(value) && isPrompt(value.active) && short(value.custom, 2500) && object(value.drafts) &&
      Object.entries(value.drafts).every(([id, draft]) => isPrompt(id) && validDraft(draft, id));
  }

  function readState() {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY));
      return validState(saved) ? saved : null;
    } catch { return null; }
  }

  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
      $('save-status').textContent = 'Đã lưu trên trình duyệt';
      return true;
    } catch {
      $('save-status').textContent = 'Chưa lưu được. Hãy tải bản sao lưu.';
      return false;
    }
  }

  function currentDraft() {
    if (!Object.hasOwn(state.drafts, state.active)) {
      state.drafts[state.active] = { text: '', stage: initialStage, notes: {}, checked: {}, evidence: [], versions: [] };
    }
    return state.drafts[state.active];
  }

  function sourceLink(source, label = 'Mở nguồn') {
    if (!source) return '';
    try {
      if (new URL(source.url).protocol !== 'https:') return '';
    } catch { return ''; }
    return `<a href="${escape(source.url)}" target="_blank" rel="noopener noreferrer">${escape(label)}</a>`;
  }

  function showNotice(message) {
    const notice = $('notice');
    clearTimeout(noticeTimer);
    notice.textContent = message;
    notice.hidden = false;
    noticeTimer = setTimeout(() => { notice.hidden = true; }, 4500);
  }

  function showView() {
    const requested = location.hash.slice(1);
    const active = views.includes(requested) ? requested : 'xuong-viet';
    for (const view of views) $(`view-${view}`).hidden = view !== active;
    document.querySelectorAll('[data-view]').forEach(link => {
      if (link.dataset.view === active) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
    if (active === 'dan-chung') renderEvidence();
    if (requested === active) window.scrollTo(0, 0);
  }

  function selectPrompt(id) {
    if (!isPrompt(id)) return;
    state.active = id;
    editor.value = currentDraft().text;
    renderPrompt();
    renderOutline();
    renderGuide();
    updateWordCount();
    save();
  }

  function renderPrompt() {
    promptSelect.value = state.active;
    const custom = state.active === CUSTOM;
    $('custom-prompt-wrap').hidden = !custom;
    $('custom-prompt').value = state.custom;
    $('prompt-task').hidden = custom;
    const prompt = promptsById.get(state.active);
    if (prompt) {
      $('prompt-task').textContent = prompt.task;
      const source = sourceMap.get(prompt.sourceId);
      $('prompt-source').innerHTML = `${escape(source?.organization || '')} ${sourceLink(source, 'Xem đề tại nguồn')}`;
    } else {
      $('prompt-source').textContent = 'Đề bạn tự nhập';
    }
    $('hero-topic').textContent = prompt?.title || 'Đề của bạn';
  }

  function outlineForPrompt() {
    const plan = byPrompt[state.active];
    const rubric = plan?.criteria ? plan : byPrompt[referencePrompt];
    const sections = outline.map((section, index) => ({ ...section, moves: plan?.outline[index] || section.moves }));
    return {
      sections,
      planSource: sourceMap.get(promptsById.get(state.active)?.sourceId),
      relatedSources: (plan?.relatedSourceIds || []).map(id => sourceMap.get(id)).filter(Boolean),
      reviewChecks: reviewChecksByPrompt.get(state.active) || [],
      rubric,
      source: sourceMap.get(rubric.sourceId),
      reference: rubric !== plan,
      heading: rubric !== plan ? 'Thang điểm tham chiếu' : rubric.practice ? 'Biểu điểm trong tài liệu luyện' : 'Thang điểm của đề'
    };
  }

  function renderOutline() {
    const { sections, planSource, relatedSources, rubric, source, reference, heading } = outlineForPrompt();
    $('outline-content').innerHTML = `<dl class="outline-sections">${sections.map(section =>
      `<div><dt>${escape(section.title)}</dt><dd><ul>${section.moves.map(move => `<li>${escape(move)}</li>`).join('')}</ul></dd></div>`).join('')}</dl>
      <p class="source-meta">Có thể sắp xếp luận điểm theo cách khác nếu vẫn bám đề và lập luận thuyết phục.</p>
      ${planSource && planSource !== source ? `<p class="source-meta">${sourceLink(planSource, 'Đối chiếu đề tại nguồn')}</p>` : ''}
      ${relatedSources.length ? `<details class="guide-sources"><summary>Bài đọc để chọn dẫn chứng</summary><ul>${relatedSources.map(item => `<li>${sourceLink(item, item.title)}</li>`).join('')}</ul></details>` : ''}
      <h3>${heading} · 4,0 điểm</h3>
      <p class="source-meta">${escape(rubric.title)}</p>
      ${reference ? '<p class="source-meta">Các mức điểm bên dưới thuộc đề của Bộ năm 2025. Khi rà bài, đối chiếu loại dẫn chứng và nội dung với đề đang luyện.</p>' : ''}
      <dl class="rubric-criteria">${rubric.criteria.map(item =>
        `<div><dt>${escape(item.label)}</dt><dd>${escape(item.points)} điểm</dd>${item.detail ? `<dd class="rubric-detail">${escape(item.detail)}</dd>` : ''}</div>`).join('')}</dl>
      <p class="source-meta">${escape(source?.note || '')} ${sourceLink(source, 'Mở hướng dẫn chấm')}</p>`;
  }

  function checksForStage(stage) {
    const topicChecks = stage.id === reviewStage ? reviewChecksByPrompt.get(state.active) || [] : [];
    return [...stage.checks, ...topicChecks];
  }

  function stageComplete(stage, draft) {
    const checks = checksForStage(stage);
    return checks.length > 0 && checks.every(check => draft.checked[`${stage.id}:${check.id}`]);
  }

  function renderStages() {
    const draft = currentDraft();
    const complete = stages.filter(stage => stageComplete(stage, draft)).length;
    stageBar.innerHTML = stages.map((stage, index) => {
      const checked = stageComplete(stage, draft);
      const shortened = ['Đọc đề', 'Lập luận', 'Dẫn chứng', 'Phản biện', 'Rà soát'][index];
      return `<button class="stage-tab${checked ? ' is-done' : ''}" data-action="stage" data-id="${escape(stage.id)}" aria-pressed="${draft.stage === stage.id}" type="button"><span class="stage-index" aria-hidden="true">${checked ? '✓' : index + 1}</span>${escape(shortened || stage.title)}${checked ? '<span class="sr-only">, đã rà</span>' : ''}</button>`;
    }).join('');
    $('hero-progress').textContent = `${complete}/${stages.length} bước đã tự rà`;
    $('hero-meter').innerHTML = stages.map(stage => `<span class="${stageComplete(stage, draft) ? 'is-done' : ''}" aria-hidden="true"></span>`).join('');
  }

  function renderGuide() {
    const draft = currentDraft();
    const stage = stages.find(item => item.id === draft.stage);
    if (!stage) return;
    const index = stages.indexOf(stage);
    const prompt = promptsById.get(state.active);
    const focus = stage.id === initialStage && prompt?.skills?.length ? `<p class="source-meta">Kỹ năng trọng tâm · ${prompt.skills.map(escape).join(' · ')}</p>` : '';
    const saved = stage.id === 'dan-chung' ? `<div class="saved-evidence"><strong>Dẫn chứng đã chọn (${draft.evidence.length})</strong>${draft.evidence.length ? `<ul>${draft.evidence.map(id => {
      const item = evidenceById.get(id);
      return `<li>${sourceLink(item, item.title)} <button class="text-button" data-action="evidence" data-id="${escape(id)}" type="button" aria-label="Bỏ ${escape(item.title)}">Bỏ</button></li>`;
    }).join('')}</ul>` : ''}<a class="text-button" href="#dan-chung">Mở kho dẫn chứng</a></div>` : '';
    guide.innerHTML = `<p class="eyebrow">Bước ${index + 1}/${stages.length}</p><h2 id="guide-title">${escape(stage.title)}</h2>
      <p class="guide-goal">${escape(stage.goal)}</p>${focus}
      ${stage.id === initialStage ? '<button class="text-button" type="button" data-action="open-outline">Mở dàn ý và thang điểm</button>' : ''}
      <ul class="tip-list">${stage.tips.map(tip => `<li>${escape(tip)}</li>`).join('')}</ul>
      ${stage.fields.map(field => {
        const key = `${stage.id}:${field.id}`;
        return `<label class="guide-field">${escape(field.label)}<textarea rows="2" maxlength="2500" data-note="${escape(key)}" placeholder="${escape(field.placeholder)}">${escape(draft.notes[key] || '')}</textarea></label>`;
      }).join('')}${saved}
      <fieldset class="guide-checks"><legend>Tự rà bước này</legend>${checksForStage(stage).map(check => {
        const key = `${stage.id}:${check.id}`;
        return `<label><input type="checkbox" data-check="${escape(key)}" ${draft.checked[key] ? 'checked' : ''}><span>${escape(check.label)}</span></label>`;
      }).join('')}</fieldset>
      <div class="guide-actions inline-actions">${index + 1 < stages.length ? `<button class="button button-primary" type="button" data-action="stage" data-id="${escape(stages[index + 1].id)}">Bước tiếp theo</button>` : ''}<button class="button" type="button" data-action="download-plan">Tải dàn ý</button></div>
      <details class="guide-sources"><summary>Nguồn cho bước này</summary><ul>${stage.sourceIds.map(id => sourceMap.get(id)).filter(Boolean).map(source => `<li>${sourceLink(source, source.title)}</li>`).join('')}</ul></details>`;
    renderStages();
  }

  function updateWordCount() {
    const count = wordCount(editor.value);
    $('word-count').textContent = `${count.toLocaleString('vi-VN')} chữ`;
    $('word-description').textContent = count === 0 ? 'Chưa viết' : count < 520 ? 'Đang triển khai' : count < 700 ? 'Gần mốc 600 chữ' : count <= 1000 ? 'Bản luyện mở rộng' : 'Rà lại ý trùng và câu có thể rút gọn';
  }

  function renderEvidence() {
    const activeEvidence = currentDraft().evidence;
    const search = fold($('evidence-search').value.trim());
    const topics = [...new Set(evidence.map(item => item.topic))];
    const shown = evidence.filter(item => (!filter || item.topic === filter) &&
      fold([item.title, item.topic, item.organization, item.fact, item.use].join(' ')).includes(search));
    $('evidence-filters').innerHTML = ['', ...topics].map(topic => `<button class="button button-small" type="button" data-action="filter-evidence" data-id="${escape(topic)}" aria-pressed="${filter === topic}">${escape(topic || 'Tất cả')}</button>`).join('');
    $('evidence-count').textContent = `${shown.length} dẫn chứng · ${activeEvidence.length} đã chọn cho đề đang luyện`;
    $('evidence-list').innerHTML = shown.map(item => {
      const picked = activeEvidence.includes(item.id);
      return `<article class="surface archive-card"><p class="topic">${escape(item.topic)} · ${escape(item.year)}</p><h3>${escape(item.title)}</h3><p>${escape(item.fact)}</p>
        <details><summary>Cách dùng và giới hạn</summary><p><strong>Cách dùng:</strong> ${escape(item.use)}</p><p><strong>Giới hạn:</strong> ${escape(item.limit)}</p></details>
        <p class="source-meta">${sourceLink(item, item.organization)}</p>
        <div class="inline-actions"><button class="button ${picked ? '' : 'button-primary'}" data-action="evidence" data-id="${escape(item.id)}" aria-pressed="${picked}" type="button">${picked ? 'Đã lưu · Bỏ khỏi bài' : 'Lưu cho bài đang viết'}</button></div></article>`;
    }).join('') || '<p class="empty-state">Chưa tìm thấy dẫn chứng phù hợp.</p>';
  }

  function renderLibrary() {
    $('library-prompts').innerHTML = prompts.map(prompt => {
      const source = sourceMap.get(prompt.sourceId);
      const plan = byPrompt[prompt.id];
      const scoringSource = plan?.criteria ? sourceMap.get(plan.sourceId) : null;
      const links = scoringSource === source
        ? sourceLink(source, 'Xem đề và hướng dẫn chấm')
        : [sourceLink(source, 'Xem đề tại nguồn'), sourceLink(scoringSource, 'Xem hướng dẫn chấm')].filter(Boolean).join(' · ');
      return `<article class="surface archive-card"><p class="topic">${escape(source?.organization || '')}</p><h3>${escape(prompt.title)}</h3><p>${escape(prompt.task)}</p><p class="source-meta">${links}</p><div class="inline-actions"><button class="button button-primary" data-action="use-prompt" data-id="${escape(prompt.id)}" type="button">Luyện đề này</button></div></article>`;
    }).join('');
    $('library-readings').innerHTML = readings.map(reading => {
      const source = sourceMap.get(reading.sourceId);
      return `<article class="surface archive-card"><p class="topic">${escape(source?.organization || '')}</p><h3>${escape(reading.title)}</h3><p>${escape(reading.focus)}</p>${reading.note ? `<p class="source-meta">${escape(reading.note)}</p>` : ''}
        <details><summary>Câu hỏi để tự phân tích</summary><ol class="tip-list">${reading.questions.map(question => `<li>${escape(question)}</li>`).join('')}</ol></details>
        <p class="source-meta">${sourceLink(source, 'Đọc bài tại nguồn')}</p></article>`;
    }).join('');
    $('library-skills').innerHTML = skillSources.map(source => `<article class="surface archive-card"><p class="topic">${escape(source.organization)}</p><h3>${escape(source.title)}</h3><p>${escape(source.note)}</p><p class="source-meta">${sourceLink(source, 'Mở tài liệu')}</p></article>`).join('');
  }

  function renderVersions() {
    const draft = currentDraft();
    const position = draft.versions.length - 1;
    const lastVersion = draft.versions[position];
    const latest = draft.text.trim();
    const compareSaved = lastVersion && latest === lastVersion.text && position > 0;
    const base = compareSaved ? draft.versions[position - 1] : lastVersion;
    const first = base?.text || '';
    const delta = wordCount(latest) - wordCount(first);
    const comparison = base ? `<p class="source-meta">Chênh lệch dung lượng · ${delta > 0 ? '+' : ''}${delta} chữ</p>` : '';
    $('versions-body').innerHTML = `<div class="inline-actions"><button type="button" class="button button-primary" data-action="snapshot" ${!latest || latest === lastVersion?.text ? 'disabled' : ''}>Lưu bản hiện tại</button></div>
      <p class="source-meta">${draft.versions.length}/5 bản gần nhất đã lưu. Lưu trước khi sửa để đối chiếu lại.</p>${comparison}
      <div class="version-grid"><section class="version-card"><h3>Bản đã lưu</h3><p class="source-meta">${base ? escape(formatDate.format(new Date(base.date))) + ' · ' + wordCount(first) + ' chữ' : 'Chưa lưu bản nào'}</p><p class="version-text">${escape(first)}</p></section>
      <section class="version-card"><h3>Bản hiện tại</h3><p class="source-meta">${wordCount(latest)} chữ</p><p class="version-text">${escape(latest)}</p></section></div>`;
  }

  function download(name, contents, type = 'text/plain;charset=utf-8') {
    const url = URL.createObjectURL(new Blob([contents], { type }));
    const link = document.createElement('a');
    link.href = url;
    link.download = name;
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 500);
  }

  function downloadPlan() {
    const draft = currentDraft();
    const { sections, planSource, relatedSources, reviewChecks, rubric, source, heading } = outlineForPrompt();
    const notesFor = keys => keys.filter(key => draft.notes[key]?.trim()).map(key =>
      `${fieldsByKey.get(key).label}\n${draft.notes[key].trim()}`);
    const plan = sections.map(section => {
      const moves = section.moves.map(move => `- ${move}`).join('\n');
      return [`${section.title}\n${moves}`, ...notesFor(section.notes)].join('\n\n');
    });
    const review = [
      ...notesFor([...fieldsByKey.keys()].filter(key => key.startsWith(reviewStage + ':'))),
      ...reviewChecks.map(check => `[${draft.checked[`${reviewStage}:${check.id}`] ? 'x' : ' '}] ${check.label}`)
    ];
    const criteria = rubric.criteria.map(item => `- ${item.label} (${item.points} điểm)${item.detail ? `. ${item.detail}` : ''}`);
    const sources = draft.evidence.map(id => evidenceById.get(id)).map(item => `${item.title}\n${item.fact}\n${item.organization} (${item.year}) · ${item.url}`);
    const prompt = promptsById.get(state.active)?.task || state.custom;
    const scoring = [`${heading} · 4,0 điểm`, rubric.title, ...criteria, source?.note, source?.url].filter(Boolean).join('\n');
    const referenceLinks = [planSource, ...relatedSources].filter(item => item && item !== source)
      .map(item => `${item.title}\n${item.url}`);
    download('dan-y-nghi-luan.txt', [prompt, ...plan, ...(review.length ? ['Rà soát', ...review] : []),
      ...(referenceLinks.length ? ['Đề và bài đọc', ...referenceLinks] : []),
      ...(sources.length ? ['Dẫn chứng đã chọn', ...sources] : []), scoring].filter(Boolean).join('\n\n'));
  }

  function updateTimer() {
    if (timerEnd && timerEnd <= Date.now()) {
      timerEnd = 0;
      timeRemaining = 0;
      showNotice('Đã hết 40 phút. Hãy dành lượt tiếp theo để rà bài.');
    }
    const seconds = Math.max(0, Math.ceil((timerEnd ? timerEnd - Date.now() : timeRemaining) / 1000));
    $('timer-display').textContent = `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;
    $('timer-toggle').textContent = timerEnd ? 'Tạm dừng' : seconds > 0 && seconds < TIMER_MS / 1000 ? 'Tiếp tục' : 'Bấm giờ';
  }

  const actions = {
    'jump-editor': () => { editor.focus(); },
    'open-outline': () => {
      const details = $('essay-outline');
      details.open = true;
      details.querySelector('summary').focus();
    },
    stage: (id, button) => {
      if (!stageIds.has(id)) return;
      currentDraft().stage = id;
      renderGuide();
      if (stageBar.contains(button) || button.classList.contains('stage-tab')) stageBar.querySelector('[aria-pressed="true"]')?.focus();
      else { $('guide-title').tabIndex = -1; $('guide-title').focus(); }
      save();
    },
    'use-prompt': id => { selectPrompt(id); location.hash = 'xuong-viet'; },
    'filter-evidence': id => { filter = id; renderEvidence(); $('evidence-filters').querySelector('[aria-pressed="true"]')?.focus(); },
    evidence: id => {
      const item = evidenceById.get(id);
      if (!item) return;
      const draft = currentDraft();
      const picked = draft.evidence.includes(id);
      draft.evidence = picked ? draft.evidence.filter(value => value !== id) : [...draft.evidence, id];
      save();
      if (location.hash === '#dan-chung') {
        renderEvidence();
        $('evidence-list').querySelector(`[data-id="${CSS.escape(id)}"]`)?.focus();
      } else renderGuide();
      showNotice(picked ? 'Đã bỏ dẫn chứng khỏi bài.' : 'Đã lưu dẫn chứng vào bước Dẫn chứng.');
    },
    versions: () => { $('versions-status').textContent = ''; renderVersions(); versions.showModal(); },
    snapshot: () => {
      const draft = currentDraft();
      const value = draft.text.trim();
      if (!value || draft.versions.at(-1)?.text === value) return;
      draft.versions = [...draft.versions, { text: value, date: new Date().toISOString() }].slice(-5);
      $('versions-status').textContent = save() ? 'Đã lưu phiên bản.' : 'Chưa lưu được phiên bản trên trình duyệt.';
      renderVersions();
    },
    'download-draft': () => {
      const text = currentDraft().text.trim();
      if (!text) showNotice('Hãy viết bản nháp trước khi tải.');
      else download('bai-nghi-luan-xa-hoi.txt', text);
    },
    'download-plan': downloadPlan,
    export: () => download('sao-luu-xuong-nghi-luan.json', JSON.stringify({ app: 'xuong-nghi-luan', version: 1, data: state }, null, 2), 'application/json'),
    import: () => $('backup-input').click()
  };

  document.addEventListener('click', event => {
    const control = event.target.closest('button[data-action]');
    if (control && Object.hasOwn(actions, control.dataset.action)) actions[control.dataset.action](control.dataset.id, control);
  });
  promptSelect.addEventListener('change', () => selectPrompt(promptSelect.value));
  $('custom-prompt').addEventListener('input', event => { state.custom = event.target.value; save(); });
  editor.addEventListener('input', () => { currentDraft().text = editor.value; updateWordCount(); save(); });
  guide.addEventListener('input', event => {
    const key = event.target.dataset.note;
    if (fieldsByKey.has(key)) { currentDraft().notes[key] = event.target.value; save(); }
  });
  guide.addEventListener('change', event => {
    const key = event.target.dataset.check;
    const stage = stages.find(item => item.id === currentDraft().stage);
    if (stage && checksForStage(stage).some(check => `${stage.id}:${check.id}` === key)) {
      currentDraft().checked[key] = event.target.checked;
      renderStages();
      save();
    }
  });
  $('evidence-search').addEventListener('input', renderEvidence);
  $('timer-toggle').addEventListener('click', () => {
    if (timerEnd) { timeRemaining = Math.max(0, timerEnd - Date.now()); timerEnd = 0; }
    else { if (timeRemaining <= 0) timeRemaining = TIMER_MS; timerEnd = Date.now() + timeRemaining; }
    updateTimer();
  });
  $('timer-reset').addEventListener('click', () => { timerEnd = 0; timeRemaining = TIMER_MS; updateTimer(); });
  $('backup-input').addEventListener('change', async event => {
    const file = event.target.files[0];
    event.target.value = '';
    if (!file) return;
    try {
      if (file.size > 4 * 1024 * 1024) throw new Error('large');
      const parsed = JSON.parse(await file.text());
      if (parsed.app !== 'xuong-nghi-luan' || parsed.version !== 1 || !validState(parsed.data)) throw new Error('format');
      if (!window.confirm('Thay dữ liệu hiện tại bằng bản sao lưu đã chọn?')) return;
      localStorage.setItem(KEY, JSON.stringify(parsed.data));
      state = parsed.data;
      selectPrompt(state.active);
      if (location.hash === '#dan-chung') renderEvidence();
      showNotice('Đã nhập bài viết và dàn ý.');
    } catch { showNotice('Không nhập được bản sao lưu. Hãy kiểm tra tệp và dung lượng trình duyệt.'); }
  });

  document.querySelector('.skip').addEventListener('click', event => {
    event.preventDefault();
    $('main').focus();
  });
  window.addEventListener('hashchange', showView);
  promptSelect.innerHTML = [...prompts.map(prompt => `<option value="${escape(prompt.id)}">${escape(prompt.title)}</option>`), `<option value="${CUSTOM}">Tự nhập đề</option>`].join('');
  renderLibrary();
  selectPrompt(state.active);
  showView();
  setInterval(updateTimer, 250);
})();

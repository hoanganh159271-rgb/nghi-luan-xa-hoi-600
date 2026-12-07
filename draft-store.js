(() => {
  'use strict';

  function create(storage, key, { validState, validDraft, promptIds, initialState, newDraft }) {
    const prompts = new Set(promptIds);
    const headKey = `${key}:head`;
    const overlayKey = (generation, field) => `${key}:${generation}:${field}`;
    const draftField = id => `draft:${encodeURIComponent(id)}`;

    function decoded(raw, valid) {
      if (raw === null) return null;
      let value;
      try { value = JSON.parse(raw); } catch { return null; }
      return valid(value) ? value : null;
    }

    function cachedReader(name, valid) {
      let previous;
      let value;
      return () => {
        const raw = storage.getItem(name);
        if (raw !== previous) {
          value = decoded(raw, valid);
          previous = raw;
        }
        return value;
      };
    }

    const readHead = cachedReader(headKey, value => value &&
      typeof value.generation === 'string' && /^[\da-f]{24}$/u.test(value.generation) && validState(value.state));
    const readLegacy = cachedReader(key, validState);
    const validCustom = value => validState({ ...initialState(), custom: value });

    function baseline() {
      return readHead() || { generation: 'legacy', state: readLegacy() };
    }

    function overlay(generation, field, valid) {
      return decoded(storage.getItem(overlayKey(generation, field)), valid);
    }

    function readDraft(base, id) {
      const saved = overlay(base.generation, draftField(id), draft => validDraft(draft, id));
      if (saved) return saved;
      const drafts = base.state?.drafts;
      return drafts && Object.hasOwn(drafts, id) ? structuredClone(drafts[id]) : null;
    }

    function readGeneration(base) {
      const active = overlay(base.generation, 'active', id => prompts.has(id));
      const custom = overlay(base.generation, 'custom', validCustom);
      const drafts = [];
      for (const id of prompts) {
        const draft = readDraft(base, id);
        if (draft) drafts.push([id, draft]);
      }
      if (!base.state && active === null && custom === null && !drafts.length) return null;
      const defaults = base.state || initialState();
      return { active: active ?? defaults.active, custom: custom ?? defaults.custom, drafts: Object.fromEntries(drafts) };
    }

    function read() {
      for (let attempt = 0; attempt < 2; attempt += 1) {
        const base = baseline();
        const value = readGeneration(base);
        if (baseline().generation === base.generation) return value;
      }
      throw new Error('Draft storage changed during loading.');
    }

    function writeOverlay(base, field, value) {
      if (baseline().generation !== base.generation) throw new Error('Draft storage changed during saving.');
      storage.setItem(overlayKey(base.generation, field), JSON.stringify(value));
      if (baseline().generation !== base.generation) throw new Error('Draft storage changed during saving.');
    }

    function setActive(id) {
      if (!prompts.has(id)) throw new Error('Invalid prompt.');
      writeOverlay(baseline(), 'active', id);
    }

    function setCustom(text) {
      if (!validCustom(text)) throw new Error('Invalid custom prompt.');
      writeOverlay(baseline(), 'custom', text);
    }

    function updateDraft(id, updater) {
      if (!prompts.has(id)) throw new Error('Invalid prompt.');
      const base = baseline();
      const draft = readDraft(base, id) || newDraft();
      updater(draft);
      if (!validDraft(draft, id)) throw new Error('Invalid draft.');
      writeOverlay(base, draftField(id), draft);
      return draft;
    }

    function replace(state) {
      if (!validState(state)) throw new Error('Invalid backup.');
      const previous = baseline().generation;
      const generation = Array.from(crypto.getRandomValues(new Uint8Array(12)), byte => byte.toString(16).padStart(2, '0')).join('');
      storage.setItem(headKey, JSON.stringify({ generation, state }));

      // Only retired overlays are eligible for cleanup after the backup is committed.
      const fields = ['active', 'custom', ...Array.from(prompts, draftField)];
      for (const field of fields) {
        try { storage.removeItem(overlayKey(previous, field)); } catch { /* Cleanup is optional. */ }
      }
    }

    return { read, setActive, setCustom, updateDraft, replace };
  }

  window.NLXH_DRAFT_STORE = { create };
})();

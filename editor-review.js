(() => {
  'use strict';

  const LONG_SENTENCE_WORDS = 40;
  const PREVIEW_LENGTH = 110;
  const paragraphBreak = /(?:\r\n|\r(?!\n)|\n)[ \t]*(?:\r\n|\r(?!\n)|\n)/gu;
  const sentenceBreak = /[.!?…]+["'”’»)}\]]*(?=\s|$)/gu;
  const abbreviation = /(?:^|[\s("“])(?:PGS|GS|TS|ThS|BS|TP|Q|P)$/u;

  function wordCount(text) {
    const trimmed = text.trim();
    return trimmed ? trimmed.split(/\s+/u).length : 0;
  }

  function preview(text) {
    const characters = Array.from(text.replace(/\s+/gu, ' '));
    return characters.length > PREVIEW_LENGTH
      ? characters.slice(0, PREVIEW_LENGTH).join('') + '…'
      : characters.join('');
  }

  function span(text, from, to) {
    const raw = text.slice(from, to);
    const trimmed = raw.trim();
    return trimmed ? { text: trimmed, start: from + raw.search(/\S/u) } : null;
  }

  function analyze(text) {
    const paragraphs = [];
    const longSentences = [];
    let paragraphStart = 0;
    let sentenceNumber = 0;

    function recordParagraph(end) {
      const paragraph = span(text, paragraphStart, end);
      if (!paragraph) return;
      const number = paragraphs.length + 1;
      paragraphs.push({
        number, words: wordCount(paragraph.text), start: paragraph.start,
        end: paragraph.start + paragraph.text.length, preview: preview(paragraph.text)
      });

      let sentenceStart = 0;
      function recordSentence(sentenceEnd) {
        const sentence = span(paragraph.text, sentenceStart, sentenceEnd);
        if (!sentence) return;
        sentenceNumber += 1;
        const words = wordCount(sentence.text);
        if (words >= LONG_SENTENCE_WORDS) {
          const start = paragraph.start + sentence.start;
          longSentences.push({
            number: sentenceNumber, paragraph: number, words,
            start, end: start + sentence.text.length, preview: preview(sentence.text)
          });
        }
      }

      for (const ending of paragraph.text.matchAll(sentenceBreak)) {
        if (ending[0] === '.') {
          const preceding = paragraph.text.slice(Math.max(sentenceStart, ending.index - 5), ending.index);
          if (abbreviation.test(preceding)) continue;
        }
        const sentenceEnd = ending.index + ending[0].length;
        recordSentence(sentenceEnd);
        sentenceStart = sentenceEnd;
      }
      recordSentence(paragraph.text.length);
    }

    for (const gap of text.matchAll(paragraphBreak)) {
      recordParagraph(gap.index);
      paragraphStart = gap.index + gap[0].length;
    }
    recordParagraph(text.length);
    return { words: wordCount(text), paragraphs, longSentences };
  }

  window.NLXH_EDITOR_REVIEW = { analyze };
})();

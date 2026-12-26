/* learning-system 阅读页通用脚本（每本书的内容页必须加载）
 * 功能：左侧固定目录（由 h2/h3 自动生成、滚动高亮、层级字号/加粗）
 *      正文只读（contenteditable=false + beforeinput/paste/drop 拦截）
 *      5 色划词高亮；同一高亮下多次带时间批注；跨列表项/段落分段高亮；删除不多行；localStorage 保存；导出 Markdown
 * 依赖：BOOK_PAGE.html 中的 #article / #toc-nav / #notes-sidebar 等约定 id；无外部库。
 */
(function () {
  'use strict';
  const article = document.getElementById('article');
  if (!article) return;

  /* ---------------- Read-only article (prevent accidental edits) ---------------- */
  article.setAttribute('contenteditable', 'false');
  article.setAttribute('aria-readonly', 'true');
  article.setAttribute('spellcheck', 'false');
  ['beforeinput', 'paste', 'drop'].forEach(function (evt) {
    article.addEventListener(evt, function (ev) { ev.preventDefault(); });
  });

  /* ---------------- Left TOC sidebar ---------------- */
  const nav = document.getElementById('toc-nav');
  const tocLinks = [];
  if (nav) {
    const headings = Array.from(article.querySelectorAll('h2, h3')).filter(function (h) {
      if (h.closest('details')) return false;
      const txt = (h.textContent || '').trim();
      return txt !== '目录' && !txt.startsWith('版本说明');
    });
    let auto = 0;
    headings.forEach(function (h) {
      let anchorId = null;
      const prev = h.previousElementSibling;
      if (prev) {
        if (prev.tagName === 'A' && prev.id) anchorId = prev.id;
        else {
          const a = prev.querySelector ? prev.querySelector('a[id]') : null;
          if (a) anchorId = a.id;
        }
      }
      if (!anchorId) { auto += 1; anchorId = 'auto-h-' + auto; }
      if (!h.id) h.id = anchorId;
      const a = document.createElement('a');
      a.href = '#' + anchorId;
      a.className = 'toc-link toc-level-' + (h.tagName === 'H2' ? '2' : '3');
      a.textContent = (h.textContent || '').trim();
      const target = document.getElementById(anchorId) || h;
      a.addEventListener('click', function (ev) {
        ev.preventDefault();
        history.replaceState(null, '', '#' + anchorId);
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
      nav.appendChild(a);
      tocLinks.push({ link: a, target: target });
    });

    let ticking = false;
    function updateActive() {
      ticking = false;
      const y = window.scrollY + 140;
      let current = tocLinks.length ? tocLinks[0] : null;
      for (let i = 0; i < tocLinks.length; i++) {
        const top = tocLinks[i].target.getBoundingClientRect().top + window.scrollY;
        if (top <= y) current = tocLinks[i]; else break;
      }
      tocLinks.forEach(function (item) { item.link.classList.toggle('active', item === current); });
      if (current) {
        const r = current.link.getBoundingClientRect();
        const sidebar = current.link.closest('.sidebar');
        if (sidebar && (r.top < 40 || r.bottom > window.innerHeight - 40)) {
          sidebar.scrollTop += r.top - sidebar.clientHeight / 2;
        }
      }
    }
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; window.requestAnimationFrame(updateActive); }
    }, { passive: true });
    window.addEventListener('resize', updateActive);
    updateActive();
  }

  /* ---------------- Notes sidebar ---------------- */
  const notesList = document.getElementById('notes-list');
  const noteInput = document.getElementById('note-input');
  const btnHighlight = document.getElementById('btn-highlight');
  const btnAdd = document.getElementById('btn-add-note');
  const btnExport = document.getElementById('btn-export');
  const btnClear = document.getElementById('btn-clear');
  const notesCount = document.getElementById('notes-count');
  const notesStatus = document.getElementById('notes-status');
  if (!notesList || !noteInput || !btnHighlight) return;

  const PALETTE = {
    yellow: { name: '黄色', hex: '#ffe58a' },
    blue: { name: '蓝色', hex: '#bfdbfe' },
    green: { name: '绿色', hex: '#bbf7d0' },
    pink: { name: '粉色', hex: '#fbcfe8' },
    purple: { name: '紫色', hex: '#ddd6fe' }
  };
  const storageKey = 'learning-system-notes-v1:' + location.pathname;
  let storageOk = true;
  let notes = [];

  function uid(prefix) { return (prefix || 'n') + '-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 7); }
  function nowIso() { return new Date().toISOString(); }
  function formatTime(iso) {
    try { return new Date(iso).toLocaleString(); } catch (e) { return iso || ''; }
  }
  function setStatus(msg, isWarn) {
    if (!notesStatus) return;
    notesStatus.textContent = msg || '';
    notesStatus.classList.toggle('warn', !!isWarn);
  }
  function persist() {
    if (!storageOk) return;
    try { localStorage.setItem(storageKey, JSON.stringify(notes)); }
    catch (e) { storageOk = false; setStatus('浏览器限制本地存储：笔记仅保存在当前页面，请及时导出 Markdown。', true); }
  }
  function normalizeEntry(raw) {
    if (!raw || !raw.id) return null;
    if (Array.isArray(raw.annotations)) {
      return { id: raw.id, quote: raw.quote || '', occurrence: raw.occurrence || 0, color: PALETTE[raw.color] ? raw.color : 'yellow', created: raw.created || nowIso(), annotations: raw.annotations.filter(function (a) { return a && a.text; }) };
    }
    // normalize legacy single-comment note {comment, created}
    const anns = raw.comment ? [{ id: uid('a'), text: raw.comment, created: raw.created || nowIso() }] : [];
    return { id: raw.id, quote: raw.quote || '', occurrence: raw.occurrence || 0, color: 'yellow', created: raw.created || nowIso(), annotations: anns };
  }
  try {
    const raw = localStorage.getItem(storageKey);
    if (raw) notes = (JSON.parse(raw) || []).map(normalizeEntry).filter(Boolean);
  } catch (e) { storageOk = false; notes = []; }

  function textNodesOf(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (node) {
        if (!node.nodeValue) return NodeFilter.FILTER_REJECT;
        const p = node.parentElement;
        if (!p) return NodeFilter.FILTER_REJECT;
        if (p.closest('script, style, noscript, .topbar, footer')) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    const arr = [];
    let n;
    while ((n = walker.nextNode())) arr.push(n);
    return arr;
  }
  function escapeRegex(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
  function quotePattern(quote, loose) {
    const parts = String(quote || '').trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return null;
    return new RegExp(parts.map(escapeRegex).join(loose ? '\\s*' : '\\s+'), 'g');
  }
  function buildFullText(root) {
    const blockSelector = 'p,li,h1,h2,h3,h4,blockquote,tr,td,th,figcaption,pre,div,section,article';
    const nodes = textNodesOf(root);
    let text = '';
    const map = [];
    let prevBlock = null;
    nodes.forEach(function (node) {
      const block = node.parentElement ? node.parentElement.closest(blockSelector) : null;
      if (prevBlock !== null && block !== prevBlock && text.length && !/\s$/.test(text)) {
        text += ' ';
        map.push(null);
      }
      const v = node.nodeValue;
      for (let i = 0; i < v.length; i++) {
        text += v[i];
        map.push({ node: node, offset: i });
      }
      prevBlock = block;
    });
    return { text: text, map: map };
  }
  function getMatches(text, quote, loose) {
    const re = quotePattern(quote, loose);
    if (!re) return [];
    const out = [];
    let m;
    while ((m = re.exec(text)) !== null) {
      if (!m[0].length) { re.lastIndex += 1; continue; }
      out.push({ start: m.index, end: m.index + m[0].length });
    }
    return out;
  }
  function segmentsFromMatch(full, match) {
    const segs = [];
    let cur = null;
    for (let idx = match.start; idx < match.end; idx++) {
      const pt = full.map[idx];
      if (!pt) { cur = null; continue; }
      if (!cur || cur.node !== pt.node) {
        cur = { node: pt.node, s: pt.offset, e: pt.offset + 1 };
        segs.push(cur);
      } else {
        cur.e = pt.offset + 1;
      }
    }
    return segs.filter(function (sg) { return sg.node.nodeValue.slice(sg.s, sg.e).trim().length > 0; });
  }
  function findSegmentsByQuote(quote, occurrence) {
    const full = buildFullText(article);
    let matches = getMatches(full.text, quote, false);
    if (!matches.length) matches = getMatches(full.text, quote, true);
    if (!matches.length) return [];
    const target = Math.min(Math.max(0, occurrence || 0), matches.length - 1);
    return segmentsFromMatch(full, matches[target]);
  }
  function wrapSegments(segs, id, color) {
    let count = 0;
    for (let i = segs.length - 1; i >= 0; i--) {
      const sg = segs[i];
      if (!sg.node || !sg.node.parentNode) continue;
      const len = sg.node.nodeValue.length;
      const s = Math.max(0, Math.min(len, sg.s));
      const e = Math.max(s, Math.min(len, sg.e));
      if (e <= s) continue;
      const r = document.createRange();
      r.setStart(sg.node, s);
      r.setEnd(sg.node, e);
      const mark = document.createElement('mark');
      mark.className = 'user-highlight hl-' + (PALETTE[color] ? color : 'yellow');
      mark.dataset.noteId = id;
      mark.dataset.color = PALETTE[color] ? color : 'yellow';
      try {
        r.surroundContents(mark);
        count += 1;
      } catch (err) { /* skip segment if DOM changed */ }
    }
    return count;
  }
  function unwrapNote(id) {
    const marks = Array.from(article.querySelectorAll('mark.user-highlight[data-note-id="' + id + '"]'));
    marks.forEach(function (mark) {
      const parent = mark.parentNode;
      if (!parent) return;
      while (mark.firstChild) parent.insertBefore(mark.firstChild, mark);
      parent.removeChild(mark);
      parent.normalize();
    });
  }
  function getSelectionRange() {
    const sel = window.getSelection();
    if (!sel || sel.rangeCount === 0) return null;
    const range = sel.getRangeAt(0);
    if (range.collapsed) return null;
    if (!article.contains(range.commonAncestorContainer)) return null;
    return range;
  }
  function selectionSegments(range) {
    const nodes = textNodesOf(article);
    const segs = [];
    nodes.forEach(function (node) {
      let intersects = false;
      try { intersects = range.intersectsNode(node); } catch (e) { intersects = false; }
      if (!intersects) return;
      let s = 0, e = node.nodeValue.length;
      if (node === range.startContainer) s = range.startOffset;
      if (node === range.endContainer) e = range.endOffset;
      s = Math.max(0, Math.min(node.nodeValue.length, s));
      e = Math.max(0, Math.min(node.nodeValue.length, e));
      if (e > s && node.nodeValue.slice(s, e).trim().length > 0) {
        segs.push({ node: node, s: s, e: e });
      }
    });
    return segs;
  }
  function overlappingMark(range) {
    const marks = article.querySelectorAll('mark.user-highlight');
    for (let i = 0; i < marks.length; i++) {
      try { if (range.intersectsNode(marks[i])) return marks[i]; } catch (e) {}
    }
    return null;
  }
  function rangeQuoteInfo(range) {
    const fallback = function () {
      return { quote: range.toString().replace(/\s+/g, ' ').trim(), occurrence: 0 };
    };
    try {
      if (range.startContainer.nodeType !== 3 || range.endContainer.nodeType !== 3) return fallback();
      const full = buildFullText(article);
      let startPos = -1;
      for (let i = 0; i < full.map.length; i++) {
        const pt = full.map[i];
        if (pt && pt.node === range.startContainer && pt.offset === range.startOffset) { startPos = i; break; }
      }
      let endPos = -1;
      if (range.endOffset > 0) {
        const want = range.endOffset - 1;
        for (let i = 0; i < full.map.length; i++) {
          const pt = full.map[i];
          if (pt && pt.node === range.endContainer && pt.offset === want) { endPos = i + 1; break; }
        }
      }
      if (startPos < 0 || endPos <= startPos) return fallback();
      let raw = full.text.slice(startPos, endPos);
      const lead = raw.length - raw.replace(/^\s+/, '').length;
      raw = raw.replace(/^\s+/, '').replace(/\s+$/, '');
      if (!raw) return fallback();
      const pos = startPos + lead;
      const matches = getMatches(full.text, raw, false);
      const occurrence = matches.filter(function (m) { return m.start < pos; }).length;
      return { quote: raw, occurrence: occurrence };
    } catch (e) { return fallback(); }
  }
  function currentColor() {
    const el = document.querySelector('input[name="highlight-color"]:checked');
    return el && PALETTE[el.value] ? el.value : 'yellow';
  }
  function focusNote(id, focusInput) {
    notesList.querySelectorAll('.note-card').forEach(function (c) {
      c.classList.toggle('active', c.dataset.noteId === id);
    });
    const mark = article.querySelector('mark.user-highlight[data-note-id="' + id + '"]');
    if (mark) {
      mark.scrollIntoView({ behavior: 'smooth', block: 'center' });
      mark.classList.add('flash');
      setTimeout(function () { mark.classList.remove('flash'); }, 900);
    }
    const card = notesList.querySelector('.note-card[data-note-id="' + id + '"]');
    if (card) {
      card.scrollIntoView({ block: 'nearest' });
      const ta = card.querySelector('.note-add-input');
      if (focusInput && ta) setTimeout(function () { ta.focus(); }, 350);
    }
  }
  function addAnnotationToNote(note, text) {
    const t = (text || '').trim();
    if (!t) return false;
    note.annotations.push({ id: uid('a'), text: t, created: nowIso() });
    persist();
    return true;
  }
  function renderNotes() {
    notesList.innerHTML = '';
    if (notesCount) notesCount.textContent = notes.length + ' 处高亮/笔记';
    if (!notes.length) {
      const empty = document.createElement('p');
      empty.className = 'notes-empty';
      empty.textContent = '还没有高亮或笔记。在正文中选择文字（可跨列表项/段落）→ 选高亮颜色 → 写批注（可选）→ 点击“高亮并添加批注”。之后点击正文高亮可在同一处继续追加批注。';
      notesList.appendChild(empty);
      return;
    }
    notes.forEach(function (note, idx) {
      const hasMark = !!article.querySelector('mark.user-highlight[data-note-id="' + note.id + '"]');
      const card = document.createElement('div');
      card.className = 'note-card' + (note.quote && !hasMark ? ' missing' : '');
      card.dataset.noteId = note.id;

      const head = document.createElement('div');
      head.className = 'note-head';
      const left = document.createElement('span');
      left.className = 'note-num';
      if (note.quote) {
        const dot = document.createElement('span');
        dot.className = 'color-dot';
        dot.style.background = (PALETTE[note.color] || PALETTE.yellow).hex;
        dot.title = '高亮颜色：' + (PALETTE[note.color] || PALETTE.yellow).name;
        left.appendChild(dot);
        left.appendChild(document.createTextNode('高亮 #' + (idx + 1)));
      } else {
        left.textContent = '笔记 #' + (idx + 1);
      }
      const time = document.createElement('span');
      time.className = 'note-time';
      time.textContent = '创建 ' + formatTime(note.created);
      head.appendChild(left); head.appendChild(time);
      card.appendChild(head);

      if (note.quote) {
        const q = document.createElement('blockquote');
        q.className = 'note-quote';
        q.textContent = '“' + note.quote + '”';
        q.title = hasMark ? '点击定位到正文高亮' : '未在正文中定位到对应高亮（可能正文结构已变化）';
        q.addEventListener('click', function () { focusNote(note.id, false); });
        card.appendChild(q);
        if (!hasMark) {
          const warn = document.createElement('div');
          warn.className = 'note-missing';
          warn.textContent = '未定位到正文高亮：仍保留笔记；可删除后重新标注。';
          card.appendChild(warn);
        }
      }

      const annList = document.createElement('div');
      annList.className = 'annotation-list';
      if (!note.annotations.length) {
        const none = document.createElement('div');
        none.className = 'annotation-empty';
        none.textContent = note.quote ? '暂无批注，可在下方追加。' : '';
        if (none.textContent) annList.appendChild(none);
      } else {
        note.annotations.forEach(function (ann, aIdx) {
          const item = document.createElement('div');
          item.className = 'annotation-item';
          const meta = document.createElement('div');
          meta.className = 'annotation-meta';
          meta.textContent = '批注 ' + (aIdx + 1) + ' · ' + formatTime(ann.created);
          const txt = document.createElement('div');
          txt.className = 'annotation-text';
          txt.textContent = ann.text;
          item.appendChild(meta); item.appendChild(txt);
          annList.appendChild(item);
        });
      }
      card.appendChild(annList);

      if (note.quote) {
        const ta = document.createElement('textarea');
        ta.className = 'note-add-input';
        ta.rows = 2;
        ta.placeholder = '在此高亮下追加批注…（Ctrl/⌘+Enter 提交）';
        const addRow = document.createElement('div');
        addRow.className = 'note-actions';
        const addBtn = document.createElement('button');
        addBtn.type = 'button'; addBtn.className = 'mini-btn primary'; addBtn.textContent = '添加批注';
        function submitAnn() {
          const val = ta.value;
          if (!val.trim()) { setStatus('请先输入批注内容。', true); ta.focus(); return; }
          addAnnotationToNote(note, val);
          renderNotes();
          setStatus('已在高亮下追加一条批注（含时间）。');
          focusNote(note.id, true);
        }
        addBtn.addEventListener('click', submitAnn);
        ta.addEventListener('keydown', function (ev) {
          if ((ev.ctrlKey || ev.metaKey) && ev.key === 'Enter') { ev.preventDefault(); submitAnn(); }
        });
        addRow.appendChild(addBtn);
        card.appendChild(ta);
        card.appendChild(addRow);
      }

      const actions = document.createElement('div');
      actions.className = 'note-actions footer-actions';
      if (note.quote) {
        const locate = document.createElement('button');
        locate.type = 'button'; locate.className = 'mini-btn'; locate.textContent = '定位高亮';
        locate.addEventListener('click', function () { focusNote(note.id, false); });
        actions.appendChild(locate);
      }
      const del = document.createElement('button');
      del.type = 'button'; del.className = 'mini-btn danger'; del.textContent = note.quote ? '删除高亮及笔记' : '删除笔记';
      del.addEventListener('click', function () {
        unwrapNote(note.id);
        notes = notes.filter(function (n) { return n.id !== note.id; });
        persist(); renderNotes(); setStatus('已删除（高亮与批注一并移除，正文版面不变）。');
      });
      actions.appendChild(del);
      card.appendChild(actions);
      notesList.appendChild(card);
    });
  }
  function addHighlight(useSelection) {
    const comment = (noteInput.value || '').trim();
    const color = currentColor();
    if (useSelection) {
      const range = getSelectionRange();
      if (range) {
        const overlap = overlappingMark(range);
        if (overlap) {
          setStatus('选区与已有高亮重叠：请点击已有高亮在其下追加批注，或先删除原高亮。', true);
          return;
        }
        const segs = selectionSegments(range);
        if (!segs.length) {
          if (!comment) { setStatus('选区没有可高亮的文字（仅空白或受保护），或直接输入批注后点“仅添加笔记”。', true); return; }
        } else {
          const info = rangeQuoteInfo(range);
          const quote = info.quote;
          if (!quote) { setStatus('未能读取选中的文字，请重新选择。', true); return; }
          const occurrence = info.occurrence;
          const id = uid('h');
          const created = nowIso();
          const marks = wrapSegments(segs, id, color);
          if (!marks) { setStatus('未能创建高亮，请重试选择更多文字。', true); return; }
          const note = { id: id, quote: quote, occurrence: occurrence, color: color, created: created, annotations: [] };
          if (comment) addAnnotationToNote(note, comment);
          notes.push(note);
          persist(); renderNotes();
          try { window.getSelection().removeAllRanges(); } catch (e) {}
          noteInput.value = '';
          setStatus('已添加' + PALETTE[color].name + '高亮（跨 ' + marks + ' 个片段）' + (comment ? '与首条批注。' : '；点击正文高亮可继续批注。'));
          focusNote(id, false);
          return;
        }
      }
    }
    if (!comment) { setStatus('请在正文中选择文字（可跨列表项/段落），或输入批注后点击“仅添加笔记”。', true); return; }
    const note = { id: uid('g'), quote: '', occurrence: 0, color: '', created: nowIso(), annotations: [] };
    addAnnotationToNote(note, comment);
    notes.push(note);
    noteInput.value = '';
    persist(); renderNotes();
    setStatus('已添加普通笔记（含时间）。');
  }

  btnHighlight.addEventListener('click', function () { addHighlight(true); });
  if (btnAdd) btnAdd.addEventListener('click', function () { addHighlight(false); });
  noteInput.addEventListener('keydown', function (ev) {
    if ((ev.ctrlKey || ev.metaKey) && ev.key === 'Enter') { ev.preventDefault(); addHighlight(true); }
  });
  article.addEventListener('click', function (ev) {
    const mark = ev.target.closest ? ev.target.closest('mark.user-highlight') : null;
    if (mark) {
      const sidebar = document.getElementById('notes-sidebar');
      if (sidebar && window.innerWidth <= 1250) sidebar.classList.add('open');
      focusNote(mark.dataset.noteId, true);
    }
  });
  if (btnClear) {
    btnClear.addEventListener('click', function () {
      if (!notes.length) { setStatus('当前没有高亮或笔记。'); return; }
      if (!window.confirm('确定清空本页所有高亮、批注与笔记吗？')) return;
      notes.forEach(function (n) { unwrapNote(n.id); });
      notes = []; persist(); renderNotes(); setStatus('已清空本页所有高亮与笔记。');
    });
  }
  if (btnExport) {
    btnExport.addEventListener('click', function () {
      if (!notes.length) { setStatus('当前没有高亮或笔记可导出。', true); return; }
      const title = (document.querySelector('h1') && document.querySelector('h1').textContent.trim()) || document.title;
      const lines = [];
      lines.push('# 学习笔记 · ' + title);
      lines.push('');
      lines.push('- 导出时间：' + new Date().toLocaleString());
      lines.push('- 页面：' + document.title);
      lines.push('- 条目数：' + notes.length);
      lines.push('');
      lines.push('---');
      lines.push('');
      notes.forEach(function (n, i) {
        if (n.quote) {
          lines.push('## 高亮 ' + (i + 1) + ' · ' + (PALETTE[n.color] || PALETTE.yellow).name + ' · 创建于 ' + formatTime(n.created));
          lines.push('');
          lines.push('> ' + n.quote);
          lines.push('');
          if (!n.annotations.length) {
            lines.push('（暂无批注）');
            lines.push('');
          } else {
            lines.push('### 批注（' + n.annotations.length + ' 条）');
            lines.push('');
            n.annotations.forEach(function (a, ai) {
              lines.push((ai + 1) + '. **' + formatTime(a.created) + '**：' + a.text.replace(/\n/g, ' '));
            });
            lines.push('');
          }
        } else {
          lines.push('## 笔记 ' + (i + 1) + ' · 创建于 ' + formatTime(n.created));
          lines.push('');
          n.annotations.forEach(function (a, ai) {
            lines.push((ai + 1) + '. **' + formatTime(a.created) + '**：' + a.text.replace(/\n/g, ' '));
          });
          lines.push('');
        }
      });
      const blob = new Blob([lines.join('\n')], { type: 'text/markdown;charset=utf-8' });
      const a = document.createElement('a');
      const safeTitle = title.replace(/[\\/:*?"<>|]+/g, '_').slice(0, 60);
      a.href = URL.createObjectURL(blob);
      a.download = safeTitle + '_阅读笔记.md';
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
      setStatus('已导出 Markdown 笔记文件（' + notes.length + ' 条高亮/笔记，含批注时间）。');
    });
  }

  // Restore saved highlights on a clean DOM, after MathJax has finished typesetting.
  // (MathJax rewrites text nodes; restoring before it finishes would fail to match quotes.)
  function restoreAllHighlights() {
    let changed = false;
    notes.forEach(function (n) {
      if (!n.quote) return;
      if (article.querySelector('mark.user-highlight[data-note-id="' + n.id + '"]')) return;
      const segs = findSegmentsByQuote(n.quote, n.occurrence || 0);
      if (segs.length) {
        wrapSegments(segs, n.id, n.color || 'yellow');
        changed = true;
      }
    });
    if (changed) renderNotes();
  }
  renderNotes();
  if (window.MathJax && window.MathJax.startup && window.MathJax.startup.promise) {
    try {
      window.MathJax.startup.promise.then(function () { setTimeout(restoreAllHighlights, 80); });
    } catch (e) {}
  }
  let restoreTry = 0;
  const restoreDelays = [350, 900, 1800, 3500, 6000];
  (function scheduleRestore() {
    restoreAllHighlights();
    if (restoreTry < restoreDelays.length) {
      const d = restoreDelays[restoreTry];
      restoreTry += 1;
      setTimeout(scheduleRestore, d);
    }
  })();
  if (!storageOk) setStatus('浏览器限制本地存储：笔记仅保存在当前页面，请用“导出 Markdown”备份。', true);
  else setStatus('正文只读；笔记保存在本浏览器（localStorage），可导出 Markdown。');

  /* ---------------- Narrow-screen notes toggle ---------------- */
  const toggle = document.getElementById('notes-toggle');
  const sidebar = document.getElementById('notes-sidebar');
  const closeBtn = document.getElementById('notes-close');
  if (toggle && sidebar) toggle.addEventListener('click', function () { sidebar.classList.toggle('open'); });
  if (closeBtn && sidebar) closeBtn.addEventListener('click', function () { sidebar.classList.remove('open'); });
})();

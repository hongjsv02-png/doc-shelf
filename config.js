// 사이트 설정 — 이름을 바꾸고 싶으면 title만 고치면 됩니다.
window.SITE = {
  title: '문서함',
  owner: 'hongjsv02-png',
  repo: 'doc-shelf',
  branch: 'main',
  maxMB: 25,
};

// 지원 형식
window.TYPES = {
  pdf: 'PDF', docx: 'Word', md: 'Markdown', markdown: 'Markdown', txt: '텍스트',
  png: '이미지', jpg: '이미지', jpeg: '이미지', gif: '이미지', webp: '이미지',
  xlsx: 'Excel', xls: 'Excel', csv: 'CSV',
};

window.util = {
  esc: s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])),
  ext: name => (name.split('.').pop() || '').toLowerCase(),
  date: iso => { const d = new Date(iso); return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')}`; },
  size: n => n < 1024 * 1024 ? `${Math.max(1, Math.round(n / 1024))} KB` : `${(n / 1024 / 1024).toFixed(1)} MB`,
  loadDocs: () => fetch(`docs.json?t=${Date.now()}`, { cache: 'no-store' }).then(r => r.json()),
};

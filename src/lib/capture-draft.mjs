export const capturePort = 4322;
export const captureOrigin = 'http://127.0.0.1:' + capturePort;
export const capturePath = '/__garden_capture/';
export const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export const fieldLimits = {
  title: 100,
  slug: 72,
  summary: 240,
  trigger: 800,
  takeaway: 2600,
  followUp: 800,
};

export function normalizeShareLink(value) {
  const url = new URL(value.trim());
  const shareId = url.pathname.match(/^\/share\/([0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12})\/?$/i)?.[1];
  if (url.origin !== 'https://chatgpt.com' || url.username || url.password || !shareId) {
    throw new Error('请输入 https://chatgpt.com/share/ 开头的分享链接。');
  }
  return 'https://chatgpt.com/share/' + shareId.toLowerCase();
}

function markdownText(text) {
  return text.trim().replace(/[\\\x60*_[\]<>]/g, '\\$&');
}

export function formatDraft(draft) {
  const lines = [
    '---',
    'title: ' + JSON.stringify(draft.title),
    'summary: ' + JSON.stringify(draft.summary),
    'order: ' + draft.order,
    'sources:',
    '  - label: ChatGPT 分享对话',
    '    url: ' + JSON.stringify(draft.source),
  ];
  if (draft.concepts.length) {
    lines.push('concepts:');
    for (const link of draft.concepts) {
      lines.push('  - concept: ' + JSON.stringify(link.concept));
      lines.push('    reason: ' + JSON.stringify(link.reason));
    }
  } else {
    lines.push('concepts: []');
  }
  lines.push(
    '---', '',
    '## 触发点', '', markdownText(draft.trigger), '',
    '## 留下的判断', '', markdownText(draft.takeaway), '',
    '## 下次想验证', '', markdownText(draft.followUp), '',
  );
  return lines.join('\n');
}

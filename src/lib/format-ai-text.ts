/** 将 mock 段落合并为适合打字机输出的纯文本 */
export function linesToStreamText(lines: string[]): string {
  return lines
    .map((line) => line.trimEnd())
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
}

import { remark } from 'remark';
import strip from 'strip-markdown';

/**
 * Strip markdown formatting from text
 */
export async function stripMarkdown(markdown: string): Promise<string> {
  const file = await remark().use(strip).process(markdown);
  return String(file).trim();
}

/**
 * Get the first line of text with markdown stripped
 */
export async function getFirstLine(markdown: string): Promise<string> {
  const stripped = await stripMarkdown(markdown);
  const firstLine = stripped.split('\n')[0];
  return firstLine || 'Empty note';
}

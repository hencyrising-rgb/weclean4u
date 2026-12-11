export type Segment = { text: string; tone?: 'primary' | 'secondary' };

/** "Common *Carpet* Problems ~Now~"  ->  *blue*  ~orange~ */
export function parseTitle(title: string): Segment[] {
  return title
    .split(/(\*[^*]+\*|~[^~]+~)/)
    .filter(Boolean)
    .map((part) =>
      part.startsWith('*')
        ? { text: part.slice(1, -1), tone: 'primary' as const }
        : part.startsWith('~')
          ? { text: part.slice(1, -1), tone: 'secondary' as const }
          : { text: part },
    );
}

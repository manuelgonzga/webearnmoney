/**
 * Renders `text` word by word, coloring only the words listed in `keywords`
 * (case-insensitive, punctuation-agnostic). Used to give Canarina headlines a
 * green accent on the word(s) that actually carry the point of the sentence,
 * instead of alternating colors mechanically.
 */
export function HighlightedText({
  text,
  keywords,
  highlightClassName = 'text-emerald-500 dark:text-emerald-400',
}: {
  text: string;
  keywords: Set<string> | string[];
  highlightClassName?: string;
}) {
  const kw = keywords instanceof Set ? keywords : new Set(keywords);
  return (
    <>
      {text.split(' ').map((word, i) => {
        const isKeyword = kw.has(word.replace(/[.,!?¡¿()]+/g, '').toLowerCase());
        return (
          <span key={i}>
            <span className={isKeyword ? highlightClassName : undefined}>{word}</span>{' '}
          </span>
        );
      })}
    </>
  );
}

type ApiCodeBlockProps = {
  children: string;
  maxHeightClassName?: string;
};

export function ApiCodeBlock({ children, maxHeightClassName = 'max-h-80' }: ApiCodeBlockProps) {
  return (
    <pre
      className={[
        'overflow-auto rounded-lg border border-stone-200 bg-stone-950 p-4 text-xs leading-6 text-stone-100',
        maxHeightClassName,
      ].join(' ')}
    >
      <code>{children}</code>
    </pre>
  );
}

/** Static stack tag. The interactive version on the home page is `TagButton`. */
export function Tag({ children }: { children: string }) {
  return (
    <span className="inline-flex h-7 items-center rounded-xs bg-fill px-2 font-mono text-tag text-ink-2">{children}</span>
  );
}

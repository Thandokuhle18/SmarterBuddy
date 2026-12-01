export function LoadingPlaceholder() {
  return (
    <div className="loading-placeholder" aria-busy="true" aria-label="Loading">
      <span className="loading-placeholder__line loading-placeholder__line--heading bg-[var(--sb-border)]" />
      <span className="loading-placeholder__line bg-[var(--sb-border)]" />
      <span className="loading-placeholder__line loading-placeholder__line--short bg-[var(--sb-border)]" />
    </div>
  );
}

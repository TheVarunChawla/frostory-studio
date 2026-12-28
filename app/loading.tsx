export default function Loading() {
  return (
    <div className="section" role="status" aria-live="polite">
      <div className="container-page flex flex-col items-center gap-4 py-16 text-center">
        <span className="h-10 w-10 animate-spin rounded-full border-4 border-primary/25 border-t-primary" aria-hidden="true" />
        <p className="text-sm font-semibold text-muted-foreground">Whipping up something sweet...</p>
      </div>
    </div>
  );
}

export default function GlobalLoading() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4">
      <div className="relative">
        <div className="size-14 rounded-2xl bg-primary/10 flex items-center justify-center animate-pulse">
          <span className="text-primary font-bold text-2xl">SC</span>
        </div>
      </div>
      <p className="text-sm text-muted-foreground animate-pulse">Chargement...</p>
    </div>
  );
}

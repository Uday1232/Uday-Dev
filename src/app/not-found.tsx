import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center bg-background">
      <div className="max-w-md w-full p-8 rounded-lg bg-card border border-border shadow-sm">
        <span className="inline-block px-3 py-1 mb-4 text-xs font-mono font-semibold rounded-full bg-primary/10 text-primary border border-primary/20">
          404 ERROR
        </span>
        <h1 className="text-2xl font-bold text-foreground mb-2">Page Not Found</h1>
        <p className="text-sm text-muted-foreground mb-6">
          The requested page could not be located. It might have been moved, removed, or never existed.
        </p>
        <Link
          href="/"
          className="inline-flex items-center justify-center w-full px-4 py-2 rounded-md bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
        >
          Return to Uday.dev Home
        </Link>
      </div>
    </div>
  );
}

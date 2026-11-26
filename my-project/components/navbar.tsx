import Link from "next/link";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2.5 text-lg font-bold tracking-tight text-foreground">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-sm font-black text-primary-foreground">
            iL
          </span>
          <span>
            i<span className="text-accent">Listen</span>
          </span>
        </Link>

        {/* Navigation Links */}
        <nav className="hidden items-center gap-6 text-sm font-medium text-muted-foreground md:flex">
          <Link href="/#trending" className="transition-colors hover:text-text-primary">
            Trending
          </Link>
          <Link href="/#genres" className="transition-colors hover:text-text-primary">
            Genres
          </Link>
          <Link href="/album/yonkagor" className="transition-colors hover:text-foreground">
            Albums
          </Link>
        </nav>

        {/* Auth Actions */}
        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="rounded-lg border border-border bg-card px-3.5 py-2 text-sm font-medium text-card-foreground transition-colors hover:bg-muted"
          >
            Log in
          </Link>
          <Link
            href="/signup"
            className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:opacity-90"
          >
            Sign up
          </Link>
        </div>
      </div>
    </header>
  );
}
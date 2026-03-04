import Link from 'next/link';

const routes = [
  { href: '/', label: 'Home' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/demo', label: 'Request a Demo' }
];

export function Navigation() {
  return (
    <header className="border-b border-border bg-background">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 md:px-6">
        <Link href="/" className="text-lg font-semibold text-foreground">
          DataPulse
        </Link>
        <nav className="hidden items-center gap-6 md:flex" aria-label="Main navigation">
          {routes.map((route) => (
            <Link key={route.href} href={route.href} className="text-sm font-medium text-foreground hover:text-primary">
              {route.label}
            </Link>
          ))}
        </nav>
        <details className="relative md:hidden">
          <summary className="list-none rounded-md border border-border px-3 py-2 text-sm font-medium text-foreground" aria-label="Toggle navigation menu">
            Menu
          </summary>
          <div className="absolute right-0 z-10 mt-2 w-48 rounded-md border border-border bg-background shadow-lg">
            <nav className="flex flex-col p-2" aria-label="Mobile navigation">
              {routes.map((route) => (
                <Link key={route.href} href={route.href} className="rounded px-3 py-2 text-sm text-foreground hover:bg-muted">
                  {route.label}
                </Link>
              ))}
            </nav>
          </div>
        </details>
      </div>
    </header>
  );
}

export default Navigation;

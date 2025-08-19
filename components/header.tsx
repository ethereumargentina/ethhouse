import { cn } from "@/lib/utils";

export function Header() {
  const navLinks = [
    { href: "#about", label: "About" },
    { href: "#themes", label: "Themes" },
    { href: "#space", label: "Space" },
    { href: "#code-of-conduct", label: "Code of Conduct" },
  ];

  return (
    <header className="fixed top-0 inset-x-0 z-50 border-b border-border/60 bg-background/70 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="max-w-6xl mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        <a href="#" className="flex items-center gap-2">
          <div className="w-6 h-6 md:w-8 md:h-8">
            <img src="/assets/eth-diamond-purple.svg" alt="Ethereum Logo" />
          </div>
          <span className="font-semibold tracking-tight">
            Ethereum House Buenos Aires
          </span>
        </a>
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              className={cn(
                "text-sm text-muted-foreground hover:text-foreground transition-colors data-[active=true]:text-foreground",
                "focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm"
              )}
            >
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

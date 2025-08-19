import { cn } from "@/lib/utils";

export function Footer() {
  const navLinks = [
    { href: "#about", label: "About" },
    { href: "#themes", label: "Themes" },
    { href: "#space", label: "Space" },
    { href: "#code-of-conduct", label: "Code of Conduct" },
    { href: "#privacy", label: "Privacy" },
  ];

  return (
    <footer className="border-t border-border/60 bg-muted/30">
      <div className="max-w-6xl mx-auto py-6 px-4 md:px-6 flex flex-col items-center sm:flex-row sm:justify-between gap-4">
        <p className="text-sm text-muted-foreground order-2 sm:order-1">
          © {new Date().getFullYear()} Ethereum House Buenos Aires
        </p>
        <div className="flex gap-5 order-1 sm:order-2">
          {navLinks.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              className={cn(
                "text-sm text-muted-foreground hover:text-foreground transition-colors",
                "focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm"
              )}
            >
              {label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

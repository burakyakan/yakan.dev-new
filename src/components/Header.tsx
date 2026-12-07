import Link from "next/link";
import { Button } from "./ui/button";
import { Download } from "lucide-react";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-4xl items-center justify-between px-6">
        <Link
          href="/"
          className="font-bold tracking-tight text-lg text-foreground transition-colors hover:text-muted-foreground"
        >
          Burak Yakan
        </Link>

        <nav className="flex items-center gap-50 text-sm text-muted-foreground sm:gap-6">
          <Link href="/#about" className="transition-colors hover:text-foreground">
            About
          </Link>
          <Link href="/#projects" className="transition-colors hover:text-foreground">
            Projects
          </Link>
          <Link href="/blog" className="transition-colors hover:text-foreground">
            Blog
          </Link>
          <Link href="/#contact" className="transition-colors hover:text-foreground">
            Contact
          </Link>
          <Button variant="default" size="sm" nativeButton={false} render={<a href="/Burak_Yakan_CV_EN.pdf" target="_blank" rel="noopener noreferrer"></a>}>
            <Download className="mr-1.5 h-3.5 w-3.5" />
              Download CV
          </Button>
        </nav>
      </div>
    </header>
  );
}
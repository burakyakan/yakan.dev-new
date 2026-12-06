function Footer() {

  return (
    <footer className="mt-auto border-t border-border/60 py-8 text-sm text-muted-foreground">
      <div className="mx-auto flex max-w-4xl flex-col items-center justify-between gap-4 px-6 sm:flex-row">
        <p>© {new Date().getFullYear()} Burak Yakan</p>

        <div className="flex items-center gap-6">
          <a
            href="https://github.com/burakyakan"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-foreground"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com/in/burakyakan"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-foreground"
          >
            LinkedIn
          </a>
          <a
            href="mailto:burak@yakan.dev"
            className="transition-colors hover:text-foreground"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );

}

export default Footer
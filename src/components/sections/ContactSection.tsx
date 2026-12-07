"use client";

import { useState } from "react";
import { Check, Copy, Mail, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const email = "burak@yakan.dev";

  const handleCopyEmail = async () => {
    await navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="contact"
      className="border-t border-border/60 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-6">
        <div className="max-w-xl space-y-4">
          <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Get in touch
          </h2>
          <p className="text-base leading-relaxed text-muted-foreground">
            I&apos;m currently looking for a Summer 2027 software engineering
            internship across Europe. Whether you have an opportunity, a
            project idea, or just want to say hi, feel free to reach out.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          {/* Doğrudan mail istemcisini açan ana CTA */}
          <Button
            nativeButton={false}
            render={<a href={`mailto:${email}`} />}
            className="gap-2"
          >
            <Mail className="size-4" />
            Say hello
          </Button>

          {/* Tek tıkla e-posta kopyalama (Recruiter'lar için çok pratik) */}
          <Button
            type="button"
            variant="outline"
            onClick={handleCopyEmail}
            className="gap-2 font-mono text-xs sm:text-sm"
          >
            {copied ? (
              <>
                <Check className="size-4 text-emerald-500" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="size-4 text-muted-foreground" />
                {email}
              </>
            )}
          </Button>
        </div>

        {/* Alternatif hızlı bağlantı satırı */}
        <div className="mt-8 flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
          <a
            href="https://linkedin.com/in/burakyakan"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 transition-colors hover:text-foreground"
          >
            LinkedIn
            <ArrowUpRight className="size-3.5" />
          </a>
          <a
            href="https://github.com/burakyakan"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 transition-colors hover:text-foreground"
          >
            GitHub
            <ArrowUpRight className="size-3.5" />
          </a>
          <a
            href="https://yakan.medium.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 transition-colors hover:text-foreground"
          >
            Medium
            <ArrowUpRight className="size-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
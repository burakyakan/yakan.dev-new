import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function HeroSection() {
  return (
    <section id="hero" className="flex flex-col items-center space-y-6 pt-4 text-center sm:pt-8">
      <div>
        <Image
          src="/avatarr.jpg"
          alt="Burak Yakan"
          width={256}
          height={256}
          preload
          className="rounded-full border border-border object-cover" />
      </div>

      {/* Durum Rozeti */}
      <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs text-muted-foreground">
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
        Open to Summer 2027 Erasmus+ Internships
      </div>

      {/* Ana Başlık & Kısa Tanıtım */}
      <div className="space-y-3">
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          👋 Hi, I'm Burak Yakan
        </h1>
        <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          I'm a third-year Computer Engineering student at Yaşar University, building clean and
          fast web applications with React, Next.js, and TypeScript.
        </p>
      </div>

      {/* Aksiyon Butonları */}
      <div className="flex flex-wrap items-center gap-3 pt-1">
        <Button nativeButton={false} render={<Link href="/#projects" />}>
          View projects
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>

        <Button nativeButton={false} variant="outline" render={<Link href="/#contact" />}>
          Get in touch
        </Button>
      </div>
    </section>
  );
}
const skills = [
  "TypeScript",
  "JavaScript",
  "React",
  "Next.js",
  "Tailwind CSS",
  "Java",
  "C",
  "HTML & CSS",
  "Git & GitHub",
];

export default function AboutSection() {
  return (
    <section id="about" className="scroll-mt-24 space-y-6">
      <div className="space-y-1">
        <h2 className="text-xl font-semibold tracking-tight text-foreground">
          About
        </h2>
        <p className="text-sm text-muted-foreground">
          Background, experience, and how I build software.
        </p>
      </div>

      <div className="space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
        <p>
          I&apos;m a third-year Computer Engineering student at{" "}
          <span className="font-medium text-foreground">Yaşar University</span>{" "}
          in İzmir, focused on full-stack web development and product
          engineering. I learn best by building and deploying complete
          applications end-to-end—caring just as much about clean state
          management and underlying logic as I do about fast, uncluttered
          interfaces.
        </p>

        <p>
          Previously, I worked as a{" "}
          <span className="font-medium text-foreground">
            Frontend &amp; Software Developer Intern at Univenn
          </span>
          , where I built responsive React and TypeScript web applications and
          worked on mobile game level tooling. I also completed an{" "}
          <span className="font-medium text-foreground">
            Erasmus+ exchange semester in Bruges, Belgium
          </span>
          , studying Applied Computer Science in an international environment.
        </p>

        <p>
          Currently, I&apos;m strengthening my core computer science foundations
          in algorithms, data structures, and electronics while preparing for{" "}
          <span className="font-medium text-foreground">
            Summer 2027 software engineering internships
          </span>{" "}
          across Europe.
        </p>
      </div>

      {/* Teknoloji Etiketleri */}
      <div className="flex flex-wrap gap-2 pt-2">
        {skills.map((skill) => (
          <span
            key={skill}
            className="rounded-md border border-border bg-card px-2.5 py-1 text-xs font-medium text-muted-foreground"
          >
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
}
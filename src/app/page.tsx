// Edit these arrays to update the site — that's all there is to it.

const NAME = "Kevin Roy";
const TAGLINE = "zero to one.";

const projects: { label: string; href: string }[] = [
  { label: "about", href: "/about" },
  { label: "project one", href: "#" },
  { label: "project two", href: "#" },
  { label: "blog", href: "/blog" },
  { label: "resume", href: "#" },
];

const socials: { label: string; href: string }[] = [
  { label: "GitHub", href: "https://github.com/matheusromeus" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/kevnroy/" },
  { label: "Email", href: "mailto:kevnroy1@gmail.com" },
];

function LinkRow({ links }: { links: { label: string; href: string }[] }) {
  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-base">
      {links.map((link) => (
        <a
          key={link.label}
          href={link.href}
          target={link.href.startsWith("http") ? "_blank" : undefined}
          rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
          className="text-muted underline decoration-transparent underline-offset-4 transition-colors hover:text-foreground hover:decoration-foreground"
        >
          {link.label}
        </a>
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <main className="flex flex-1 items-center justify-center px-6">
      <div className="flex w-full max-w-md flex-col gap-8">
        <div>
          <h1 className="text-5xl font-bold tracking-tight text-foreground">
            {NAME}
          </h1>
          <p className="mt-1 text-lg text-muted">{TAGLINE}</p>
        </div>

        <LinkRow links={projects} />
        <LinkRow links={socials} />
      </div>
    </main>
  );
}

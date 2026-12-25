import { Github, Globe, Linkedin } from "lucide-react";

const LINKS = [
  { href: "https://github.com/namandoshi8/prepaired", label: "GitHub", Icon: Github },
  { href: "https://www.linkedin.com/in/namandoshi8/", label: "LinkedIn", Icon: Linkedin },
  { href: "https://www.namandoshi.in", label: "Portfolio", Icon: Globe },
];

function Footer() {
  return (
    <footer className="relative mt-16 border-t border-foreground/10 bg-background/60 backdrop-blur-xl">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand/60 to-transparent" />
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-6 text-sm text-muted-foreground sm:flex-row">
        <p className="text-center sm:text-left">
          © {new Date().getFullYear()} <span className="text-gradient font-semibold">prepAIred</span>{" "}
          · Naman Doshi · All rights reserved
        </p>
        <div className="flex items-center gap-2">
          {LINKS.map(({ href, label, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="group flex items-center gap-2 rounded-full border border-foreground/10 px-3 py-1.5 transition-all hover:border-brand/50 hover:text-foreground hover:shadow-[0_0_20px_-6px_hsl(var(--brand)/0.7)]"
            >
              <Icon className="size-4 transition-transform group-hover:scale-110" />
              <span className="hidden sm:inline">{label}</span>
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

export default Footer;

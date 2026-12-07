import { ExternalLink, Github, Play } from 'lucide-react';

// The three most recent projects, each with the problem in one line and a walkthrough that plays
// in the browser (GitHub release assets download instead of playing). The full cards are in the
// grid below; figures here are the ones stated in each repository's README.
const RECENT = [
  {
    title: 'Backstop',
    problem: 'Stops a prompt or model change from shipping when it breaks a behavioural contract on held-out calls.',
    image: '/projects/backstop/1.webp',
    code: 'https://github.com/ghantapavan93/backstop',
    video: '/demos/backstop-demo.mp4',
    videoLength: '88 s',
  },
  {
    title: 'Verity',
    problem: 'Contract-review answers where code, not the model, checks every quote word-for-word against the document.',
    image: '/projects/verity/1.webp',
    code: 'https://github.com/ghantapavan93/verity',
    video: '/demos/verity-demo.mp4',
    videoLength: '70 s',
  },
  {
    title: 'Verified Recovery Agent',
    problem: 'Decides from evidence whether a production line actually recovered after a fix; a deterministic check, not the model, closes the incident.',
    image: '/projects/efficastvra/1.webp',
    code: 'https://github.com/ghantapavan93/verified-recovery-agent',
    video: '/demos/vra-demo.mp4',
    videoLength: '74 s',
    live: 'https://efficast-vra.vercel.app',
    liveNote: 'earlier build',
  },
];

function LinkPill({ href, children, label }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs font-medium transition-colors hover:border-primary/50 hover:text-primary"
    >
      {children}
    </a>
  );
}

export function RecentWork() {
  return (
    <section aria-labelledby="recent-heading" className="relative border-b border-border/20 py-12 md:py-16">
      <div className="container mx-auto px-4">
      <div className="mb-8 text-center">
        <p className="mb-2 text-sm font-medium uppercase tracking-wider text-primary">Latest</p>
        <h2 id="recent-heading" className="text-2xl font-bold md:text-3xl lg:text-4xl">Evaluation and verification for AI systems</h2>
      <p className="mx-auto mt-3 max-w-2xl text-sm text-muted-foreground md:text-base">
        Prototypes on synthetic or public data. In each, deterministic code, not the model, makes the final call.
      </p>
      </div>
      <div className="grid gap-5 md:grid-cols-3">
        {RECENT.map((p) => (
          <article key={p.title} className="flex flex-col overflow-hidden rounded-2xl border border-border/60 bg-card shadow-sm">
            <img src={p.image} alt="" width="1280" height="800" loading="lazy" className="aspect-[16/9] w-full object-cover object-top" />
            <div className="flex flex-1 flex-col p-5">
              <h3 className="text-lg font-bold">{p.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{p.problem}</p>
              <div className="mt-auto flex flex-wrap gap-2 pt-4">
                <LinkPill href={p.video} label={`Watch the ${p.title} walkthrough (${p.videoLength}), opens in a new tab`}>
                  <Play className="h-3.5 w-3.5" aria-hidden="true" /> Watch ({p.videoLength})
                </LinkPill>
                <LinkPill href={p.code} label={`${p.title} source code on GitHub, opens in a new tab`}>
                  <Github className="h-3.5 w-3.5" aria-hidden="true" /> Code
                </LinkPill>
                {p.live && (
                  <LinkPill href={p.live} label={`${p.title} hosted demo (${p.liveNote}), opens in a new tab`}>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" /> Live demo ({p.liveNote})
                  </LinkPill>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
      </div>
    </section>
  );
}

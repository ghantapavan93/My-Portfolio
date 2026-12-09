import { useRef } from 'react';
import { Plus, Check } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

// ─────────────────────────────────────────────────────────────────────────────
// INTRO — one section, laid out once. Every block plays its own entrance the
// first time it scrolls into view (kicker + roles spring, headline words pop,
// intro lines open like shutters, metric panels wipe in and count up, the
// systems heading types out, the closing rises) and then STAYS in its final
// state. Animations are time-based, not scroll-scrubbed, so no number or line
// can freeze half-way, and nothing is shown twice.
// Reduced motion: everything is shown settled, no animation.
// ─────────────────────────────────────────────────────────────────────────────

const ROLES = [
  { t: 'AI Engineer', grad: 'from-[#007cf0] to-[#00dfd8]', delay: '0s' },
  { t: 'Full-Stack Developer', grad: 'from-[#7928ca] to-[#ff0080]', delay: '3s' },
  { t: 'Product Builder', grad: 'from-[#ff4d4d] to-[#f9cb28]', delay: '6s' },
];

const HEADLINE_TEXT = 'Turning real-world problems into deployed AI products and full-stack platforms across real-world domains.';
// word index → gradient classes ("deployed AI products", "full-stack platforms")
const HEADLINE_GRADIENTS = {
  4: 'from-blue-500 via-purple-500 to-pink-500',
  5: 'from-blue-500 via-purple-500 to-pink-500',
  6: 'from-blue-500 via-purple-500 to-pink-500',
  8: 'from-emerald-500 to-cyan-500',
  9: 'from-emerald-500 to-cyan-500',
};

const INTRO_LINES = [
  { t: "I'm an AI Engineer & Full-Stack Developer", hl: 'from-blue-500 via-purple-500 to-pink-500' },
  { t: 'focused on taking real problems people face' },
  { t: 'and turning them into deployed products.' },
  { t: 'My motivation is simple: use technology' },
  { t: 'to quietly reduce everyday friction.', hl: 'from-emerald-500 to-cyan-500' },
];

// Figures from cv.md. `from`/`to` drive the count-up; `fmt` renders a value.
const STATS = [
  {
    from: [0, 0],
    to: [5000, 10000],
    fmt: ([lo, hi]) => `${Math.round(lo).toLocaleString()}–${Math.round(hi).toLocaleString()}`,
    label: 'Subscribers using the AI health coach I built',
    grad: 'from-blue-500 to-cyan-500',
  },
  { from: [0], to: [200], fmt: ([v]) => `${Math.round(v)}+`, label: 'Learners in the 20+ hands-on workshops I led', grad: 'from-purple-500 to-pink-500' },
  { from: [0], to: [12000], fmt: ([v]) => `${Math.round(v).toLocaleString()}+`, label: 'Users on the crowd-safety platform I helped take to production', grad: 'from-emerald-500 to-lime-500' },
];

const SYS_HEADING = "Systems I've shipped to production";
const SYSTEMS = [
  { name: 'AI health coach', facts: ['5,000–10,000 subscribers', 'Rolling out to a 270K+ community'] },
  { name: 'Garmin & Health Connect sync', facts: ['~99.1% successful synchronization'] },
  { name: 'Crowd-safety platform', facts: ['12,000+ users', 'p95 latency ~342 ms → ~198 ms'] },
  { name: 'Account linking rebuild', facts: ['~91% linking success', '11,000+ integrations'] },
];

const CLOSING_PARAGRAPH =
  'Most of what I build starts as a real pain point—health data people can\'t act on, crowded events that feel unsafe, answers buried across campus sites—and ends as working software people use. I enjoy the full lifecycle: listening to problems, shaping them into clear product ideas, designing data and AI workflows, building the backend and UI, wiring in observability, and iterating until the solution genuinely helps people and the teams who run it.';

// Wrap each word in a span for the spring pop. Spaces stay as text nodes (an
// inline-block span holding only a space collapses and glues words together).
function splitWords(el) {
  const words = el.textContent.trim().split(/\s+/);
  el.textContent = '';
  const frag = document.createDocumentFragment();
  words.forEach((w, i) => {
    const s = document.createElement('span');
    s.textContent = w;
    s.dataset.piece = '';
    s.className = 'inline-block will-change-transform';
    const grad = HEADLINE_GRADIENTS[i];
    if (grad) s.classList.add('bg-gradient-to-r', ...grad.split(' '), 'bg-clip-text', 'text-transparent');
    frag.appendChild(s);
    if (i < words.length - 1) frag.appendChild(document.createTextNode(' '));
  });
  el.appendChild(frag);
}

export function IntroCinema() {
  const root = useRef(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      splitWords(q('[data-headline]')[0]);
      if (reduced) return; // markup already holds the final state

      // Ambient background drift.
      gsap.to(q('[data-glow-a]'), { x: -44, y: 32, duration: 9, ease: 'sine.inOut', repeat: -1, yoyo: true });
      gsap.to(q('[data-glow-b]'), { x: 38, y: -26, duration: 11, ease: 'sine.inOut', repeat: -1, yoyo: true });

      // Each block: hide, then play once on enter. `once` keeps the final state.
      const onEnter = (trigger, build, start = 'top 82%') => {
        const tl = gsap.timeline({ paused: true, defaults: { ease: 'power3.out' } });
        build(tl);
        ScrollTrigger.create({ trigger, start, once: true, onEnter: () => tl.play() });
      };

      // 1 · kicker + roles + headline
      gsap.set(q('[data-kicker]'), { autoAlpha: 0, y: 10 });
      gsap.set(q('[data-roles-frame]'), { autoAlpha: 0, y: 14 });
      gsap.set(q('[data-role]'), { scale: 0.4, autoAlpha: 0 });
      gsap.set(q('[data-piece]'), { scale: 0, autoAlpha: 0 });
      onEnter(q('[data-block-hero]')[0], (tl) =>
        tl
          .to(q('[data-kicker]'), { autoAlpha: 1, y: 0, duration: 0.35 })
          .to(q('[data-roles-frame]'), { autoAlpha: 1, y: 0, duration: 0.4 }, '<+=0.05')
          .to(q('[data-role]'), { scale: 1, autoAlpha: 1, duration: 0.55, ease: 'back.out(2.2)', stagger: 0.14 }, '<+=0.1')
          .to(q('[data-piece]'), { scale: 1, autoAlpha: 1, duration: 0.45, ease: 'back.out(1.8)', stagger: 0.035 }, '-=0.2')
      );

      // 2 · intro lines open like shutters
      gsap.set(q('[data-iline]'), { clipPath: 'inset(50% 0 50% 0)', filter: 'blur(6px)', yPercent: 10 });
      onEnter(q('[data-block-intro]')[0], (tl) =>
        tl.to(q('[data-iline]'), { clipPath: 'inset(0% 0 0% 0)', filter: 'blur(0px)', yPercent: 0, stagger: 0.14, duration: 0.6 })
      );

      // 3 · metric panels wipe in, numbers count up to their final values
      const counters = q('[data-count]');
      const state = STATS.map((s) => ({ v: [...s.from] }));
      counters.forEach((el, i) => (el.textContent = STATS[i].fmt(STATS[i].from)));
      gsap.set(q('[data-panel]'), { clipPath: 'inset(0 100% 0 0)' });
      onEnter(q('[data-block-metrics]')[0], (tl) => {
        tl.to(q('[data-panel]'), { clipPath: 'inset(0 0% 0 0)', stagger: 0.18, duration: 0.7 });
        STATS.forEach((s, i) => {
          const proxy = { p: 0 };
          tl.to(
            proxy,
            {
              p: 1,
              duration: 1.4,
              ease: 'power2.out',
              onUpdate: () => {
                state[i].v = s.to.map((end, k) => s.from[k] + (end - s.from[k]) * proxy.p);
                counters[i].textContent = s.fmt(state[i].v);
              },
              onComplete: () => (counters[i].textContent = s.fmt(s.to)),
            },
            i === 0 ? '<+=0.1' : '<'
          );
        });
      });

      // 4 · systems: heading types out, rows slide in, fact chips pop
      const heading = q('[data-tw-heading]')[0];
      const caret = q('[data-tw-caret]')[0];
      const typed = { n: 0 };
      const renderHeading = () => {
        heading.textContent = SYS_HEADING.slice(0, Math.round(typed.n));
        heading.appendChild(caret);
      };
      renderHeading();
      gsap.set(q('[data-sys-row]'), { autoAlpha: 0, x: -18 });
      gsap.set(q('[data-chip]'), { autoAlpha: 0, scale: 0.85 });
      onEnter(q('[data-block-systems]')[0], (tl) =>
        tl
          .to(typed, { n: SYS_HEADING.length, duration: 0.8, ease: 'none', onUpdate: renderHeading })
          .to(q('[data-sys-row]'), { autoAlpha: 1, x: 0, stagger: 0.15, duration: 0.5 })
          .to(q('[data-chip]'), { autoAlpha: 1, scale: 1, stagger: 0.05, duration: 0.35, ease: 'back.out(2)' }, '-=0.45')
          .set(caret, { display: 'none' }, '+=0.6')
      );

      // 5 · closing rises
      gsap.set(q('[data-cline]'), { autoAlpha: 0, y: 18 });
      onEnter(q('[data-block-closing]')[0], (tl) =>
        tl.to(q('[data-cline]'), { autoAlpha: 1, y: 0, stagger: 0.16, duration: 0.55, ease: 'power2.out' })
      );
    },
    { scope: root }
  );

  return (
    <section ref={root} className="relative w-full overflow-hidden bg-background text-foreground">
      {/* backdrop: dot grid + soft drifting glows */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute inset-0 opacity-25 dark:opacity-15" style={{ backgroundImage: 'radial-gradient(circle, rgba(99,102,241,0.12) 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
        <div data-glow-a className="absolute -top-24 right-[8%] w-[420px] h-[420px] rounded-full bg-gradient-to-br from-blue-500/12 to-purple-500/12 blur-3xl" />
        <div data-glow-b className="absolute top-[40%] left-[4%] w-[360px] h-[360px] rounded-full bg-gradient-to-tr from-pink-500/10 to-cyan-500/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-5xl px-6 md:px-8 py-20 md:py-28">
        {/* 1 · kicker + roles + headline */}
        <div data-block-hero className="text-center">
          <p data-kicker className="flex items-center justify-center gap-2 text-xs md:text-sm font-semibold uppercase tracking-widest text-muted-foreground mb-5">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-60 animate-ping" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-500" />
            </span>
            Available for hire
          </p>

          <div data-roles-frame className="relative mx-auto mb-8 md:mb-10 w-fit max-w-full border border-border/70 px-5 py-3 md:px-9 md:py-4 [mask-image:radial-gradient(120rem_22rem_at_center,white,transparent)]">
            <Plus className="absolute -left-3 -top-3 h-5 w-5 md:h-6 md:w-6 text-primary" aria-hidden="true" />
            <Plus className="absolute -bottom-3 -left-3 h-5 w-5 md:h-6 md:w-6 text-primary" aria-hidden="true" />
            <Plus className="absolute -right-3 -top-3 h-5 w-5 md:h-6 md:w-6 text-primary" aria-hidden="true" />
            <Plus className="absolute -bottom-3 -right-3 h-5 w-5 md:h-6 md:w-6 text-primary" aria-hidden="true" />
            <div className="flex flex-col items-center justify-center text-center text-xl md:flex-row md:gap-1 md:text-2xl lg:text-3xl font-extrabold tracking-tighter leading-tight select-none">
              {ROLES.map((r) => (
                <span key={r.t} data-role className="relative inline-block px-1.5">
                  <span className="text-foreground/90">{r.t}.</span>
                  <span aria-hidden="true" className={`gpk-role-grad pointer-events-none absolute inset-0 px-1.5 bg-gradient-to-r ${r.grad} bg-clip-text text-transparent`} style={{ animationDelay: r.delay }}>
                    {r.t}.
                  </span>
                </span>
              ))}
            </div>
          </div>

          <h2 data-headline className="mx-auto max-w-4xl text-3xl sm:text-5xl lg:text-[3.6rem] font-black tracking-tighter leading-[1.05]">
            {HEADLINE_TEXT}
          </h2>
        </div>

        {/* 2 · intro statement */}
        <div data-block-intro className="mt-10 md:mt-12">
          {INTRO_LINES.map((l, i) => (
            <span
              key={i}
              data-iline
              className={`block text-center text-lg sm:text-xl md:text-2xl font-bold tracking-tight leading-snug ${l.hl ? `bg-gradient-to-r ${l.hl} bg-clip-text text-transparent` : 'text-foreground/80'}`}
            >
              {l.t}
            </span>
          ))}
        </div>

        {/* 3 + 4 · one glass card: metrics on top, shipped systems below */}
        <div className="mt-14 md:mt-16 mx-auto max-w-4xl rounded-[2rem] border border-border/60 bg-card/50 backdrop-blur-xl shadow-2xl shadow-primary/[0.06] overflow-hidden">
          <div data-block-metrics className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-border/50">
            {STATS.map((s, i) => (
              <div key={i} data-panel className="px-4 lg:px-6 py-8 text-center">
                <div data-count className={`text-3xl lg:text-[2rem] font-black tabular-nums whitespace-nowrap bg-gradient-to-r ${s.grad} bg-clip-text text-transparent`}>
                  {s.fmt(s.to)}
                </div>
                <p className="mt-2 text-xs font-medium text-muted-foreground leading-snug">{s.label}</p>
              </div>
            ))}
          </div>

          <div data-block-systems className="border-t border-border/50 bg-muted/20 px-6 md:px-8 py-8">
            <p className="text-center text-[11px] font-semibold tracking-[0.28em] uppercase text-muted-foreground mb-6 min-h-[1.5em]">
              <span data-tw-heading>{SYS_HEADING}</span>
              <span data-tw-caret className="gpk-caret ml-0.5 inline-block font-mono text-primary">▋</span>
            </p>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-5">
              {SYSTEMS.map((s) => (
                <li key={s.name} data-sys-row className="flex items-start gap-3 text-left">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-500 text-white shadow-sm">
                    <Check className="h-3 w-3" strokeWidth={3} />
                  </span>
                  <div>
                    <p className="text-[15px] font-semibold text-foreground/90">{s.name}</p>
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {s.facts.map((f) => (
                        <span key={f} data-chip className="inline-block rounded-full border border-border/60 bg-background/70 px-2.5 py-0.5 text-xs font-medium text-muted-foreground tabular-nums">
                          {f}
                        </span>
                      ))}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 5 · closing */}
        <div data-block-closing className="mt-14 md:mt-16 mx-auto max-w-2xl text-center">
          <h3 data-cline className="text-xl md:text-2xl font-bold tracking-tight mb-5">
            How I turn problems into products,{' '}
            <span className="bg-gradient-to-r from-blue-500 to-indigo-500 bg-clip-text text-transparent">end-to-end</span>
          </h3>
          <p data-cline className="gpk-shimmer text-[15px] md:text-lg font-medium leading-relaxed md:leading-loose">
            {CLOSING_PARAGRAPH}
          </p>
          <div data-cline className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a href="#projects" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-primary/25 hover:scale-[1.03] transition-transform">
              Explore Projects
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

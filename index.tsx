import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import * as Icons from "lucide-react";
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import { about, achievements, brand, caseStudies, certificates, experience, future, journey, metrics, profile, projects, skills, socials, testimonials } from "@/content/site";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { Contact } from "@/components/site/Contact";
import { Counter, Cover, Reveal, SectionHead } from "@/components/site/primitives";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Zuhriddin — O'z yo'limni quryapman. Haqiqiy ta'sir yaratyapman." },
      { name: "description", content: "Zuhriddinning shaxsiy brendi: hikoya, yutuqlar, loyihalar, ko'nikmalar va haqiqiy natijalar." },
      { property: "og:title", content: "Zuhriddin — Shaxsiy brend va portfolio" },
      { property: "og:description", content: "Hikoya, yutuqlar, loyihalar, ko'nikmalar va haqiqiy natijalar." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const wrap = "mx-auto max-w-7xl px-6";
const card = "rounded-3xl border border-border bg-card/60 transition-all duration-500 hover:-translate-y-1 hover:border-primary/40 hover:shadow-[0_20px_60px_-20px_var(--glow)]";

function Index() {
  return (
    <main className="overflow-x-hidden">
      <Nav />
      <Hero />
      <About />
      <Achievements />
      <Journey />
      <Projects />
      <Skills />
      <Experience />
      <Certificates />
      <Results />
      <Testimonials />
      <Brand />
      <Vision />
      <Contact />
      <Footer />
    </main>
  );
}

function Hero() {
  const words = ["O'z", "yo'limni", "quryapman.", "Haqiqiy", "ta'sir", "yaratyapman."];
  return (
    <section id="home" className="relative flex min-h-screen items-center pt-28">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 top-20 size-[600px] rounded-full bg-glow blur-[140px] animate-drift" />
        <div className="absolute -right-40 bottom-0 size-[500px] rounded-full bg-accent blur-[120px] animate-drift" style={{ animationDelay: "-9s" }} />
        <div className="grain absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      </div>
      <div className={`${wrap} relative grid items-center gap-16 lg:grid-cols-[1.4fr_1fr]`}>
        <div>
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-border bg-card/50 px-4 py-1.5 text-sm text-muted-foreground backdrop-blur">
            <span className="size-2 animate-pulse rounded-full bg-primary" />{profile.status}
          </div>
          <h1 className="font-display text-6xl uppercase leading-[0.88] md:text-8xl xl:text-[7.5rem]">
            {words.map((w, i) => (
              <span key={i} className="inline-block overflow-hidden pr-[0.2em] align-bottom">
                <span className={`inline-block animate-rise ${i > 2 ? "italic text-gradient" : ""}`} style={{ animationDelay: `${150 + i * 90}ms` }}>{w}</span>
              </span>
            ))}
          </h1>
          <p className="mt-10 max-w-xl animate-rise text-xl leading-relaxed text-muted-foreground" style={{ animationDelay: "800ms" }}>
            Salom, men <span className="text-foreground">{profile.name}</span>man. G'oyalarni mazmunli loyihalarga, o'lchanadigan natijalarga va qimmatli tajribaga aylantiraman.
          </p>
          <div className="mt-10 flex animate-rise flex-wrap gap-4" style={{ animationDelay: "950ms" }}>
            <a href="#journey" className="group inline-flex items-center gap-2 rounded-full bg-primary px-7 py-4 font-medium text-primary-foreground shadow-[0_0_40px_var(--glow)] transition-transform hover:scale-[1.03]">Yo'limni kashf eting <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" /></a>
            <a href="#achievements" className="inline-flex items-center gap-2 rounded-full border border-border px-7 py-4 font-medium transition-colors hover:border-foreground">Yutuqlarimni ko'ring</a>
          </div>
        </div>
        <div className="relative animate-rise" style={{ animationDelay: "400ms" }}>
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-border bg-card">
            {profile.portrait ? <img src={profile.portrait} alt={`${profile.name} portreti`} fetchPriority="high" className="size-full object-cover" /> : (
              <div className="flex size-full flex-col items-center justify-center bg-linear-to-br from-accent to-card">
                <span className="font-display text-[10rem] italic leading-none text-gradient">{profile.initials}</span>
                <span className="mt-4 text-xs uppercase tracking-[0.3em] text-muted-foreground">Portretingizni qo'shing</span>
              </div>
            )}
          </div>
          <div className="absolute -bottom-6 -left-6 rounded-2xl border border-border bg-background/80 p-5 backdrop-blur-xl">
            <p className="font-display text-2xl">{profile.name}</p>
            <p className="text-sm text-muted-foreground">{profile.title}</p>
            <p className="mt-2 flex items-center gap-1 text-sm text-muted-foreground"><MapPin className="size-3.5" />{profile.location}</p>
          </div>
          <div className="absolute -right-4 top-8 rounded-2xl border border-border bg-background/80 px-5 py-4 text-center backdrop-blur-xl">
            <p className="font-display text-4xl text-primary">{profile.yearsOfExperience}</p>
            <p className="text-xs text-muted-foreground">yillik<br />tajriba</p>
          </div>
        </div>
      </div>
      <p className={`${wrap} absolute inset-x-0 bottom-8 hidden text-sm text-muted-foreground lg:block`}>{profile.intro}</p>
    </section>
  );
}

function About() {
  return (
    <section className={`${wrap} py-32`}>
      <SectionHead id="about" index="01" kicker="Men haqimda" title={<>Ish ortidagi <em className="text-gradient">hikoya.</em></>} />
      <div className="grid gap-px overflow-hidden rounded-3xl border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
        {about.blocks.map((b, i) => (
          <Reveal key={b.label} delay={i * 60} className="bg-background p-10">
            <p className="text-xs uppercase tracking-[0.25em] text-primary">{b.label}</p>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{b.text}</p>
          </Reveal>
        ))}
      </div>
      <div className="mt-16 grid gap-10 lg:grid-cols-3">
        {[["Vizyon", about.vision], ["Missiya", about.mission], ["Intilayotganim", about.workingToward]].map(([k, v]) => (
          <Reveal key={k}><p className="text-sm text-muted-foreground">{k}</p><p className="mt-3 font-display text-3xl leading-tight">{v}</p></Reveal>
        ))}
      </div>
      <Reveal className="mt-16 flex flex-wrap gap-3">
        <span className="py-2 text-sm text-muted-foreground">Qadriyatlarim —</span>
        {about.values.map((v) => <span key={v} className="rounded-full border border-border px-5 py-2">{v}</span>)}
      </Reveal>
    </section>
  );
}

function Achievements() {
  return (
    <section className="border-y border-border bg-card/30 py-32">
      <div className={wrap}>
        <SectionHead id="achievements" index="02" kicker="Yutuqlar" title={<>Natijalar <em className="text-gradient">isboti.</em></>} />
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-border bg-border lg:grid-cols-4">
          {metrics.map((m, i) => (
            <Reveal key={m.label} delay={i * 50} className="bg-background p-8 md:p-10">
              <p className="font-display text-6xl md:text-7xl"><Counter value={m.value} suffix={m.suffix} /></p>
              <p className="mt-3 text-sm text-muted-foreground">{m.label}</p>
            </Reveal>
          ))}
        </div>
        <p className="mt-4 text-xs text-muted-foreground">Haqiqiy raqamlarni qo'shmaguningizcha 0 ko'rinadi.</p>
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {achievements.map((a, i) => (
            <Reveal key={a.id} delay={i * 80}>
              <Link to="/achievements/$id" params={{ id: a.id }} className={`${card} group block p-8`}>
                <div className="flex items-start justify-between"><p className="font-display text-4xl text-primary">{a.result}</p><ArrowUpRight className="size-5 text-muted-foreground transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" /></div>
                <h3 className="mt-6 text-xl font-medium">{a.title}</h3>
                <p className="mt-3 text-muted-foreground">{a.description}</p>
                <p className="mt-6 text-sm text-muted-foreground">{a.date}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Journey() {
  return (
    <section className={`${wrap} py-32`}>
      <SectionHead id="journey" index="03" kicker="Mening yo'lim" title={<>Meni shakllantirgan <em className="text-gradient">har bir qadam.</em></>} />
      <ol className="relative mx-auto max-w-3xl border-l border-border">
        {journey.map((j, i) => (
          <li key={i} className="relative pb-16 pl-10 md:pl-14">
            <span className="absolute -left-[7px] top-2 size-3.5 rounded-full border-2 border-primary bg-background shadow-[0_0_20px_var(--glow)]" />
            <Reveal>
              <p className="font-display text-5xl text-muted-foreground/70">{j.date}</p>
              <span className="mt-2 inline-block rounded-full bg-accent px-3 py-1 text-xs uppercase tracking-widest text-primary">{j.tag}</span>
              <h3 className="mt-4 text-2xl font-medium">{j.title}</h3>
              <p className="mt-2 max-w-md text-muted-foreground">{j.text}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Projects() {
  return (
    <section className={`${wrap} py-32`}>
      <SectionHead id="projects" index="04" kicker="Loyihalar va ishlar" title={<>Tanlangan <em className="text-gradient">ishlar.</em></>} />
      <div className="grid gap-8 md:grid-cols-2">
        {projects.map((p, i) => (
          <Reveal key={p.slug} delay={(i % 2) * 120} className={i % 2 ? "md:mt-24" : ""}>
            <Link to="/projects/$slug" params={{ slug: p.slug }} className="group block">
              <div className="overflow-hidden rounded-3xl border border-border"><Cover hue={p.hue} label={p.category} className="aspect-[4/3] transition-transform duration-700 group-hover:scale-105" /></div>
              <div className="mt-6 flex items-start justify-between gap-4">
                <div className="min-w-0"><p className="text-sm text-muted-foreground">{p.role}</p><h3 className="mt-1 font-display text-4xl">{p.title}</h3><p className="mt-2 text-muted-foreground">{p.description}</p></div>
                <span className="grid size-12 shrink-0 place-items-center rounded-full border border-border transition-colors group-hover:bg-primary group-hover:text-primary-foreground"><ArrowUpRight className="size-5" /></span>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">{p.tools.map((t) => <span key={t} className="rounded-full bg-secondary px-3 py-1 text-xs text-muted-foreground">{t}</span>)}</div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="border-y border-border bg-card/30 py-32">
      <div className={wrap}>
        <SectionHead id="skills" index="05" kicker="Ko'nikmalar va tajriba" title={<>Men nimalarni <em className="text-gradient">bera olaman.</em></>} />
        {skills.map((g) => (
          <div key={g.category} className="mb-14">
            <Reveal><h3 className="mb-6 text-sm uppercase tracking-[0.25em] text-muted-foreground">{g.category}</h3></Reveal>
            <div className="grid gap-6 md:grid-cols-3">
              {g.items.map((s, i) => {
                const Icon = (Icons as unknown as Record<string, Icons.LucideIcon>)[s.icon] ?? Icons.Sparkles;
                return (
                  <Reveal key={i} delay={i * 70} className={`${card} p-8`}>
                    <span className="grid size-12 place-items-center rounded-2xl bg-accent text-primary"><Icon className="size-5" /></span>
                    <div className="mt-6 flex items-baseline justify-between gap-3"><h4 className="text-xl font-medium">{s.name}</h4><span className="text-xs text-muted-foreground">{s.level}</span></div>
                    <p className="mt-3 text-muted-foreground">{s.text}</p>
                    <p className="mt-5 border-t border-border pt-4 text-sm"><span className="text-muted-foreground">Qo'llanilgan: </span>{s.use}</p>
                  </Reveal>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className={`${wrap} py-32`}>
      <SectionHead id="experience" index="06" kicker="Tajriba va ta'lim" title={<>Qayerda <em className="text-gradient">o'rgandim va yetakladim.</em></>} />
      <div className="divide-y divide-border border-y border-border">
        {experience.map((e, i) => (
          <Reveal key={i} className="grid gap-4 py-10 md:grid-cols-[180px_1fr_1.2fr_auto] md:items-baseline">
            <p className="text-xs uppercase tracking-[0.2em] text-primary">{e.group}</p>
            <div><h3 className="text-2xl font-medium">{e.role}</h3><p className="text-muted-foreground">{e.org}</p></div>
            <p className="text-muted-foreground">{e.text}</p>
            <p className="text-sm text-muted-foreground">{e.start} — {e.end}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Certificates() {
  const [open, setOpen] = useState<(typeof certificates)[number] | null>(null);
  return (
    <section className="border-y border-border bg-card/30 py-32">
      <div className={wrap}>
        <SectionHead id="certificates" index="07" kicker="Sertifikatlar va mukofotlar" title={<>Qo'lga kiritilgan <em className="text-gradient">e'tirof.</em></>} />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {certificates.map((c, i) => (
            <Reveal key={c.id} delay={(i % 3) * 70}>
              <button onClick={() => setOpen(c)} className={`${card} group block w-full overflow-hidden text-left`}>
                <div className="aspect-[4/3] overflow-hidden border-b border-border">
                  {c.image ? <img src={c.image} alt={c.title} loading="lazy" className="size-full object-cover transition-transform duration-700 group-hover:scale-105" /> : <Cover hue={250 + i * 8} label="Sertifikat" className="size-full" />}
                </div>
                <div className="p-6"><p className="text-sm text-muted-foreground">{c.org} · {c.date}</p><h3 className="mt-2 text-lg font-medium">{c.title}</h3></div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
      <Dialog open={!!open} onOpenChange={(o) => !o && setOpen(null)}>
        <DialogContent className="max-w-3xl">
          {open && (<>
            <DialogTitle className="font-display text-3xl font-normal">{open.title}</DialogTitle>
            <div className="aspect-[4/3] overflow-hidden rounded-2xl">{open.image ? <img src={open.image} alt={open.title} className="size-full object-contain" /> : <Cover hue={258} label="Sertifikat rasmini qo'shing" className="size-full" />}</div>
            <div className="flex flex-wrap items-center justify-between gap-4 text-sm text-muted-foreground">
              <span>{open.org} · {open.date} · ID {open.credentialId}</span>
              <a href={open.verify} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-primary">Tekshirish <ArrowUpRight className="size-4" /></a>
            </div>
          </>)}
        </DialogContent>
      </Dialog>
    </section>
  );
}

function Results() {
  return (
    <section className={`${wrap} py-32`}>
      <SectionHead index="08" kicker="Keyslar" title={<>Haqiqiy <em className="text-gradient">natijalar.</em></>} />
      <div className="space-y-8">
        {caseStudies.map((c, i) => (
          <Reveal key={i} className="grid overflow-hidden rounded-3xl border border-border lg:grid-cols-[1fr_2fr]">
            <div className="flex flex-col justify-between bg-accent p-10">
              <h3 className="font-display text-4xl">{c.title}</h3>
              <p className="mt-10 font-display text-8xl text-primary">{c.headline}</p>
            </div>
            <dl className="grid gap-8 p-10 sm:grid-cols-2">
              {[["Muammo", c.challenge], ["Nima qildim", c.action], ["Strategiya", c.strategy], ["Natija", c.result], ["Nimani o'rgandim", c.lesson]].map(([k, v]) => (
                <div key={k}><dt className="text-xs uppercase tracking-[0.2em] text-primary">{k}</dt><dd className="mt-2 text-muted-foreground">{v}</dd></div>
              ))}
            </dl>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Testimonials() {
  const [i, setI] = useState(0);
  const t = testimonials[i];
  if (!t) return null;
  const go = (d: number) => setI((i + d + testimonials.length) % testimonials.length);
  return (
    <section className="border-y border-border bg-card/30 py-32">
      <div className={wrap}>
        <SectionHead index="09" kicker="Fikrlar" title={<>Iliq <em className="text-gradient">so'zlar.</em></>} />
        <Reveal className="mx-auto max-w-4xl text-center">
          {t.isSample && <span className="rounded-full border border-dashed border-primary/60 px-3 py-1 text-xs uppercase tracking-widest text-primary">Namuna — haqiqiy sharh emas</span>}
          <blockquote key={i} className="mt-8 animate-rise font-display text-4xl leading-tight md:text-5xl">“{t.quote}”</blockquote>
          <div className="mt-10 flex items-center justify-center gap-4">
            <span className="grid size-12 place-items-center overflow-hidden rounded-full bg-accent">{t.photo ? <img src={t.photo} alt={t.name} className="size-full object-cover" /> : t.name.charAt(1)}</span>
            <div className="text-left"><p className="font-medium">{t.name}</p><p className="text-sm text-muted-foreground">{t.position}, {t.company} · {t.project}</p></div>
          </div>
          <div className="mt-10 flex justify-center gap-3">
            <button aria-label="Oldingi fikr" onClick={() => go(-1)} className="grid size-12 place-items-center rounded-full border border-border hover:border-primary"><ChevronLeft /></button>
            <button aria-label="Keyingi fikr" onClick={() => go(1)} className="grid size-12 place-items-center rounded-full border border-border hover:border-primary"><ChevronRight /></button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Brand() {
  return (
    <section className={`${wrap} py-32`}>
      <SectionHead index="10" kicker="Shaxsiy brend va faollik" title={<>Meni <em className="text-gradient">qayerda topasiz.</em></>} />
      <div className="grid gap-6 md:grid-cols-3">
        {brand.map((b, i) => <Reveal key={b.label} delay={(i % 3) * 70} className={`${card} p-8`}><p className="text-xs uppercase tracking-[0.2em] text-primary">{b.label}</p><p className="mt-4 text-muted-foreground">{b.text}</p></Reveal>)}
      </div>
      <Reveal className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-border bg-border md:grid-cols-4">
        {[...socials, { label: "Email", href: `mailto:${profile.email}` }].map((s) => (
          <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="group flex items-center justify-between bg-background p-6 transition-colors hover:bg-accent">{s.label}<ArrowUpRight className="size-4 text-muted-foreground group-hover:text-primary" /></a>
        ))}
      </Reveal>
    </section>
  );
}

function Vision() {
  return (
    <section className="relative overflow-hidden py-40">
      <div className="absolute inset-0 bg-linear-to-b from-background via-accent to-background" />
      <div className="absolute left-1/4 top-1/4 size-[600px] rounded-full bg-glow blur-[160px] animate-drift" />
      <div className={`${wrap} relative text-center`}>
        <Reveal><p className="text-xs uppercase tracking-[0.3em] text-primary">Vizyonim va kelajak</p>
          <h2 className="mx-auto mt-8 max-w-5xl font-display text-5xl italic leading-[1] md:text-8xl">{future.vision}</h2></Reveal>
        <div className="mx-auto mt-20 grid max-w-5xl gap-8 text-left md:grid-cols-2">
          <Reveal><p className="text-sm text-muted-foreground">Maqsadlar</p><ul className="mt-4 space-y-3 text-xl">{future.goals.map((g) => <li key={g}>— {g}</li>)}</ul></Reveal>
          <Reveal delay={120}><p className="text-sm text-muted-foreground">Tez orada</p><ul className="mt-4 space-y-3 text-xl">{future.upcoming.map((g) => <li key={g}>— {g}</li>)}</ul></Reveal>
        </div>
      </div>
    </section>
  );
}

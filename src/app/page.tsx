const primaryFeatures = [
  {
    title: "Launch-ready sections",
    description:
      "Build stunning pages in minutes with pre-built hero, features, testimonials, and CTA blocks designed for conversion.",
    metric: "38%",
    metricLabel: "faster time to ship",
  },
  {
    title: "Smart lead capture",
    description:
      "Connect forms to your CRM, automatically segment subscribers, and trigger tailored onboarding flows instantly.",
    metric: "2.4x",
    metricLabel: "more qualified leads",
  },
  {
    title: "Real-time insights",
    description:
      "Track engagement heatmaps, click-through rates, and revenue impact in one unified dashboard.",
    metric: "92%",
    metricLabel: "customer satisfaction",
  },
];

const testimonials = [
  {
    quote:
      "Aurora helped us launch a marketing site in a single weekend. Our conversions tripled after switching.",
    name: "Riya Mukherjee",
    role: "Head of Growth, Flowdash",
  },
  {
    quote:
      "The template library and analytics gave us a crystal clear picture of what resonates with customers.",
    name: "Noah Chen",
    role: "Founder, Tidal Ops",
  },
];

const faqs = [
  {
    question: "Can I connect Aurora with my existing tools?",
    answer:
      "Yes. Aurora integrates with HubSpot, Salesforce, Zapier, and 2,000+ apps via open webhooks and native connectors.",
  },
  {
    question: "Do I need to know how to code?",
    answer:
      "No coding required. Customize every section with an intuitive editor, then export responsive code when ready.",
  },
  {
    question: "How quickly can I get started?",
    answer:
      "Teams typically design, launch, and validate their landing page within 48 hours using our guided sprints.",
  },
];

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_#38bdf8_0%,_transparent_45%),radial-gradient(circle_at_bottom,_#8b5cf6_0%,_transparent_35%),linear-gradient(180deg,_#020617_0%,_#0f172a_100%)]" />
      <div className="absolute inset-0 -z-10 opacity-30">
        <div className="absolute -top-32 left-1/2 h-[540px] w-[540px] -translate-x-1/2 rounded-full bg-cyan-400/30 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-[340px] w-[340px] rounded-full bg-fuchsia-500/30 blur-3xl" />
        <div className="absolute -right-10 top-20 h-[280px] w-[280px] rounded-full bg-sky-500/40 blur-3xl" />
      </div>

      <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-6 py-10 sm:px-10 lg:px-16">
        <header className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-6 py-4 shadow-2xl shadow-slate-900/20 backdrop-blur">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-cyan-400/20 text-2xl font-semibold text-cyan-200">
              A
            </span>
            <div>
              <p className="text-sm uppercase tracking-[0.32em] text-slate-200/70">
                Aurora
              </p>
              <p className="text-lg font-semibold text-white">
                Launchpad Studio
              </p>
            </div>
          </div>
          <nav className="hidden items-center gap-8 text-sm font-medium text-slate-200/80 md:flex">
            <a href="#features" className="transition hover:text-white">
              Features
            </a>
            <a href="#insights" className="transition hover:text-white">
              Insights
            </a>
            <a href="#pricing" className="transition hover:text-white">
              Pricing
            </a>
            <a href="#faqs" className="transition hover:text-white">
              FAQ
            </a>
            <a
              href="#demo"
              className="rounded-full bg-white/90 px-5 py-2 text-slate-900 transition hover:bg-white"
            >
              Book a demo
            </a>
          </nav>
        </header>

        <main className="flex flex-1 flex-col gap-24 py-16 lg:py-24">
          <section className="relative flex flex-col gap-12 text-center lg:flex-row lg:items-center lg:text-left">
            <div className="flex-1 space-y-8">
              <span className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-400/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.4em] text-cyan-100">
                Launch faster
              </span>
              <h1 className="text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
                Shape your next big release with a landing page that converts.
              </h1>
              <p className="max-w-xl text-lg text-slate-200/85 lg:text-xl">
                Aurora gives design, marketing, and product teams the tools to
                plan, launch, and iterate on conversion-ready pages without the
                waitlists or endless revisions.
              </p>
              <div className="flex flex-col items-center gap-4 sm:flex-row lg:items-start">
                <a
                  href="#demo"
                  className="w-full rounded-full bg-cyan-400 px-8 py-4 text-center text-base font-semibold text-slate-900 shadow-lg shadow-cyan-500/40 transition hover:bg-cyan-300 sm:w-auto"
                >
                  Start free trial
                </a>
                <a
                  href="#insights"
                  className="w-full rounded-full border border-white/20 bg-white/5 px-8 py-4 text-center text-base font-semibold text-white shadow-lg shadow-slate-900/20 transition hover:border-white/40 hover:bg-white/10 sm:w-auto"
                >
                  See what&apos;s new
                </a>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-8 text-left text-sm text-slate-200/70 sm:justify-start">
                <p className="max-w-[180px]">
                  Trusted by product teams at early-stage startups and
                  enterprise innovators.
                </p>
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-base font-semibold text-white">
                    ∆
                  </div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-base font-semibold text-white">
                    ≈
                  </div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-base font-semibold text-white">
                    ⌘
                  </div>
                </div>
              </div>
            </div>
            <div className="flex flex-1 justify-center">
              <div className="relative w-full max-w-md overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 shadow-2xl shadow-slate-900/40 backdrop-blur">
                <div className="absolute inset-x-10 -top-16 h-32 rounded-full bg-cyan-400/30 blur-3xl" />
                <div className="relative space-y-6">
                  <h2 className="text-sm font-semibold uppercase tracking-[0.5em] text-cyan-100">
                    Live preview
                  </h2>
                  <div className="rounded-2xl border border-white/10 bg-slate-950/90 p-6">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-xs uppercase tracking-[0.4em] text-slate-400">
                          Conversion spotlight
                        </p>
                        <p className="mt-2 text-4xl font-semibold text-white">
                          +182%
                        </p>
                      </div>
                      <span className="rounded-full bg-cyan-500/20 px-3 py-1 text-xs font-semibold text-cyan-100">
                        Today
                      </span>
                    </div>
                    <p className="mt-6 text-sm text-slate-300/90">
                      Strong uplift driven by an optimized hero headline, clear
                      CTA stack, and social proof module.
                    </p>
                    <div className="mt-6 grid gap-4 rounded-xl border border-white/5 bg-white/[0.04] p-4">
                      <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-slate-400">
                        <span>Source</span>
                        <span>Impact</span>
                      </div>
                      <div className="space-y-4 text-sm text-white">
                        <div className="flex items-center justify-between rounded-xl bg-white/5 px-3 py-2">
                          <span>Hero headline A/B</span>
                          <span className="font-semibold text-cyan-200">
                            +64%
                          </span>
                        </div>
                        <div className="flex items-center justify-between rounded-xl bg-white/5 px-3 py-2">
                          <span>Testimonials carousel</span>
                          <span className="font-semibold text-cyan-200">
                            +43%
                          </span>
                        </div>
                        <div className="flex items-center justify-between rounded-xl bg-white/5 px-3 py-2">
                          <span>Beacon pricing grid</span>
                          <span className="font-semibold text-cyan-200">
                            +75%
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <button className="w-full rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:border-white/40 hover:bg-white/15">
                    Explore the Aurora editor
                  </button>
                </div>
              </div>
            </div>
          </section>

          <section
            id="features"
            className="rounded-3xl border border-white/10 bg-white/5 p-10 shadow-2xl shadow-slate-900/20 backdrop-blur"
          >
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl space-y-4">
                <h2 className="text-3xl font-semibold text-white sm:text-4xl">
                  What makes Aurora different?
                </h2>
                <p className="text-lg text-slate-200/80">
                  Every block, motion detail, and analytic insight is designed
                  to ship campaigns faster and convert visitors into loyal
                  customers.
                </p>
              </div>
              <a
                href="#demo"
                className="inline-flex items-center gap-2 rounded-full border border-cyan-400/40 bg-cyan-400/10 px-5 py-3 text-sm font-semibold text-cyan-100 transition hover:bg-cyan-400/20"
              >
                View product tour →
              </a>
            </div>
            <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {primaryFeatures.map((feature) => (
                <div
                  key={feature.title}
                  className="group flex flex-col gap-6 rounded-2xl border border-white/10 bg-slate-950/60 p-8 transition hover:border-cyan-300/40 hover:bg-slate-900/80"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-semibold text-white">
                      {feature.title}
                    </h3>
                    <span className="rounded-full bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-cyan-100 group-hover:bg-cyan-400/20">
                      Aurora
                    </span>
                  </div>
                  <p className="text-sm leading-6 text-slate-200/80">
                    {feature.description}
                  </p>
                  <div className="mt-auto">
                    <p className="text-4xl font-semibold text-white">
                      {feature.metric}
                    </p>
                    <p className="text-xs uppercase tracking-[0.35em] text-slate-400">
                      {feature.metricLabel}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section
            id="insights"
            className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 via-white/5 to-white/0 p-10 shadow-inner shadow-white/5 backdrop-blur"
          >
            <div className="grid gap-8 lg:grid-cols-[2fr_3fr] lg:items-center">
              <div className="space-y-6">
                <p className="text-xs uppercase tracking-[0.4em] text-cyan-100">
                  Metric intelligence
                </p>
                <h2 className="text-3xl font-semibold text-white sm:text-4xl">
                  Know exactly what&apos;s working and what&apos;s next.
                </h2>
                <p className="text-lg text-slate-200/80">
                  Monitor performance across every touchpoint. Experiment with
                  AI-powered recommendations that optimize copy, layout, and
                  timing—then deploy in a single click.
                </p>
                <ul className="space-y-4 text-sm text-slate-200/80">
                  <li className="flex items-start gap-3">
                    <span className="mt-1 inline-flex h-6 w-6 items-center justify-center rounded-full border border-cyan-300/50 bg-cyan-400/20 text-xs font-semibold text-cyan-100">
                      1
                    </span>
                    Predictive lift modeling compares campaign variants before
                    they go live.
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-1 inline-flex h-6 w-6 items-center justify-center rounded-full border border-cyan-300/50 bg-cyan-400/20 text-xs font-semibold text-cyan-100">
                      2
                    </span>
                    Real-time heatmaps expose the moments that matter most in
                    your visitor flow.
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-1 inline-flex h-6 w-6 items-center justify-center rounded-full border border-cyan-300/50 bg-cyan-400/20 text-xs font-semibold text-cyan-100">
                      3
                    </span>
                    Auto-sync insights to your product roadmap and activation
                    journeys.
                  </li>
                </ul>
              </div>
              <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-slate-950/70 p-8 shadow-2xl shadow-slate-900/30">
                <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-cyan-500/30 via-transparent to-transparent blur-3xl" />
                <div className="relative grid gap-6">
                  <div className="rounded-2xl border border-white/5 bg-white/[0.04] p-6">
                    <p className="text-xs uppercase tracking-[0.4em] text-slate-400">
                      Campaign velocity
                    </p>
                    <p className="mt-3 text-5xl font-semibold text-white">
                      11.2 days
                    </p>
                    <p className="mt-2 text-sm text-slate-300/90">
                      Average time to ship a new landing page experience after
                      joining Aurora.
                    </p>
                  </div>
                  <div className="grid gap-4 rounded-2xl border border-white/5 bg-white/[0.06] p-6">
                    <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-slate-400">
                      <span>Experiment</span>
                      <span>Result</span>
                    </div>
                    <div className="space-y-3 text-sm text-white">
                      <div className="flex items-center justify-between rounded-xl bg-slate-900/60 px-4 py-2">
                        <span>Dynamic testimonials</span>
                        <span className="font-semibold text-cyan-200">
                          +29%
                        </span>
                      </div>
                      <div className="flex items-center justify-between rounded-xl bg-slate-900/60 px-4 py-2">
                        <span>Microcopy refinement</span>
                        <span className="font-semibold text-cyan-200">
                          +18%
                        </span>
                      </div>
                      <div className="flex items-center justify-between rounded-xl bg-slate-900/60 px-4 py-2">
                        <span>Hero illustration</span>
                        <span className="font-semibold text-cyan-200">
                          +36%
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="grid gap-8 lg:grid-cols-2">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.name}
                className="rounded-3xl border border-white/10 bg-white/5 p-10 shadow-2xl shadow-slate-900/30 backdrop-blur"
              >
                <p className="text-lg leading-relaxed text-slate-200/85">
                  “{testimonial.quote}”
                </p>
                <div className="mt-8">
                  <p className="text-base font-semibold text-white">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-slate-300/80">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            ))}
          </section>

          <section
            id="pricing"
            className="rounded-3xl border border-white/10 bg-slate-950/80 p-10 shadow-2xl shadow-slate-900/30"
          >
            <div className="flex flex-col gap-6 text-center">
              <h2 className="text-3xl font-semibold text-white sm:text-4xl">
                Plans for product teams at any scale
              </h2>
              <p className="mx-auto max-w-2xl text-lg text-slate-200/80">
                Start with a guided sprint, upgrade when you’re ready to unlock
                deeper experiments, automation, and collaboration features.
              </p>
            </div>
            <div className="mt-12 grid gap-6 lg:grid-cols-[1.2fr_1fr]">
              <div className="rounded-3xl border border-cyan-400/50 bg-cyan-400/15 p-8 text-slate-900 shadow-2xl shadow-cyan-500/40">
                <p className="text-xs font-semibold uppercase tracking-[0.4em] text-cyan-900/60">
                  Most popular
                </p>
                <h3 className="mt-3 text-3xl font-semibold text-cyan-950">
                  Scale
                </h3>
                <p className="mt-4 text-base text-cyan-950/80">
                  Advanced experimentation and automation with 24/7 launch
                  support.
                </p>
                <p className="mt-6 text-4xl font-semibold text-cyan-950">
                  $129<span className="text-base font-normal">/month</span>
                </p>
                <ul className="mt-8 space-y-3 text-sm text-cyan-950/80">
                  <li>Unlimited landing page variants and duplication</li>
                  <li>AI copy refinement + conversion scoring</li>
                  <li>Native analytics workspace with CRM sync</li>
                  <li>Priority support with weekly optimization labs</li>
                </ul>
                <a
                  href="#demo"
                  className="mt-10 inline-flex w-full items-center justify-center rounded-full bg-cyan-950 px-6 py-3 text-sm font-semibold text-cyan-100 transition hover:bg-slate-900"
                >
                  Upgrade to Scale
                </a>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-8 text-white">
                <h3 className="text-2xl font-semibold">Starter</h3>
                <p className="mt-3 text-base text-slate-200/80">
                  Everything you need to launch, test, and iterate with a
                  single-brand workspace.
                </p>
                <p className="mt-6 text-4xl font-semibold">
                  $49<span className="text-base font-normal">/month</span>
                </p>
                <ul className="mt-8 space-y-3 text-sm text-slate-200/80">
                  <li>All Aurora templates and design tokens</li>
                  <li>Smart forms with auto-segmentation</li>
                  <li>Heatmaps and engagement analytics</li>
                  <li>Integrations with Notion, HubSpot, Slack</li>
                </ul>
                <a
                  href="#demo"
                  className="mt-10 inline-flex w-full items-center justify-center rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:border-white/40 hover:bg-white/20"
                >
                  Start with Starter
                </a>
              </div>
            </div>
          </section>

          <section
            id="faqs"
            className="grid gap-10 rounded-3xl border border-white/10 bg-white/5 p-10 shadow-2xl shadow-slate-900/30 backdrop-blur md:grid-cols-[1fr_1.2fr]"
          >
            <div className="space-y-6">
              <p className="text-xs uppercase tracking-[0.4em] text-cyan-100">
                FAQ
              </p>
              <h2 className="text-3xl font-semibold text-white sm:text-4xl">
                Ask us anything about building pages with Aurora.
              </h2>
              <p className="text-lg text-slate-200/80">
                Can&apos;t find what you need? Our launch specialists are ready
                to help you get set up in hours, not days.
              </p>
              <a
                href="#demo"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:border-white/40 hover:bg-white/15"
              >
                Chat with a launch specialist →
              </a>
            </div>
            <dl className="space-y-6">
              {faqs.map((item) => (
                <div
                  key={item.question}
                  className="rounded-2xl border border-white/10 bg-slate-950/70 p-6"
                >
                  <dt className="text-base font-semibold text-white">
                    {item.question}
                  </dt>
                  <dd className="mt-3 text-sm text-slate-200/80">
                    {item.answer}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        </main>

        <footer
          id="demo"
          className="mt-10 rounded-3xl border border-white/10 bg-white/5 p-10 text-center shadow-2xl shadow-slate-900/30 backdrop-blur"
        >
          <h2 className="text-3xl font-semibold text-white sm:text-4xl">
            Ready to launch?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-200/80">
            Book a 20-minute strategy session and leave with a tailored
            blueprint for your next high-performing landing page.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="mailto:team@aurora.launch"
              className="w-full rounded-full bg-white px-8 py-4 text-center text-base font-semibold text-slate-950 shadow-lg shadow-white/20 transition hover:bg-slate-100 sm:w-auto"
            >
              Schedule a session
            </a>
            <a
              href="https://cal.com"
              className="w-full rounded-full border border-white/30 px-8 py-4 text-center text-base font-semibold text-white transition hover:border-white/50 hover:bg-white/10 sm:w-auto"
            >
              Explore self-serve →
            </a>
          </div>
          <p className="mt-10 text-xs uppercase tracking-[0.4em] text-slate-400">
            © {new Date().getFullYear()} Aurora Launchpad · Crafted on Next.js
          </p>
        </footer>
      </div>
    </div>
  );
}

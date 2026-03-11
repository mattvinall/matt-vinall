import { PipelineLogo } from "@/components/PipelineLogo";

export default function Home() {
  return (
    <main className="page-container">

      {/* ── HEADER ── */}
      <header className="flex items-center justify-between mb-14 pb-6" style={{ borderBottom: "1px solid var(--border)" }}>
        <div className="flex items-center gap-3">
          <PipelineLogo size={36} />
          <div className="flex flex-col">
            <span className="text-[15px] font-bold tracking-tight" style={{ color: "var(--foreground)" }}>Pipeline Labs</span>
            <span className="text-[11px] font-semibold uppercase tracking-[0.08em]" style={{ color: "var(--muted)", fontFamily: "var(--font-mono)" }}>B2B Lead Generation</span>
          </div>
        </div>
        <div className="flex items-center gap-2 px-4 py-1.5 rounded-full text-[12px] font-semibold" style={{ background: "rgba(249,115,22,0.1)", border: "1px solid rgba(249,115,22,0.3)", color: "#fb923c" }}>
          <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: "var(--primary)" }} />
          Accepting New Clients
        </div>
      </header>

      {/* ── IDENTITY ── */}
      <section className="flex items-start justify-between gap-6 mb-14 pb-10" style={{ borderBottom: "1px solid var(--border)" }}>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-3 text-[11px] font-bold uppercase tracking-[0.08em]" style={{ color: "var(--primary)", fontFamily: "var(--font-mono)" }}>
            <span className="inline-block w-4 h-0.5 rounded" style={{ background: "var(--primary)" }} />
            Revenue Engineer
          </div>
          <h1 className="text-[clamp(36px,5vw,52px)] font-black tracking-[-0.04em] leading-none mb-3" style={{ color: "var(--foreground)" }}>
            Matt Vinall
          </h1>
          <p className="text-[16px] leading-relaxed max-w-[480px]" style={{ color: "var(--muted)" }}>
            <strong style={{ color: "var(--foreground-secondary)", fontWeight: 600 }}>The intersection of AI, go-to-market engineering, and business development.</strong>
            {" "}I build the systems that turn cold prospects into booked calls — then I run them for you.
          </p>
        </div>
        <div className="flex flex-col items-end gap-3 flex-shrink-0">
          <div className="flex flex-col items-end gap-1">
            <a href="mailto:matt.vinall7@gmail.com" className="text-[11px] transition-colors hover:text-[#f97316]" style={{ color: "var(--muted)", fontFamily: "var(--font-mono)", textDecoration: "none" }}>
              matt.vinall7@gmail.com
            </a>
            <a href="https://linkedin.com/in/matt-vinall" target="_blank" rel="noopener noreferrer" className="text-[11px] transition-colors hover:text-[#f97316]" style={{ color: "var(--muted)", fontFamily: "var(--font-mono)", textDecoration: "none" }}>
              linkedin.com/in/matt-vinall
            </a>
            <a href="https://pipeline.help" target="_blank" rel="noopener noreferrer" className="text-[11px] transition-colors hover:text-[#f97316]" style={{ color: "var(--muted)", fontFamily: "var(--font-mono)", textDecoration: "none" }}>
              pipeline.help
            </a>
          </div>
        </div>
      </section>

      {/* ── PROOF NUMBERS ── */}
      <div className="grid grid-cols-4 gap-2.5 mb-14">
        {[
          { num: "$5M+", label: "Pipeline generated for clients" },
          { num: "45+", label: "Demos booked in 56 days for one client" },
          { num: "$100Ks", label: "Revenue closed for clients" },
          { num: "7yrs", label: "Software engineering background" },
        ].map((s) => (
          <div key={s.num} className="rounded-xl p-5 text-center" style={{ background: "var(--card)", border: "1px solid var(--border)" }}>
            <div className="text-[26px] font-black tracking-[-0.04em] leading-none mb-1.5" style={{ color: "var(--primary)" }}>{s.num}</div>
            <div className="text-[11px] leading-snug" style={{ color: "var(--muted)" }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* ── WHAT I DO ── */}
      <section className="mb-12">
        <SectionLabel>What I Do</SectionLabel>
        <p className="text-[17px] leading-[1.7] max-w-[680px] mb-3.5" style={{ color: "var(--foreground-secondary)" }}>
          I build <strong style={{ color: "var(--foreground)", fontWeight: 700 }}>AI-powered systems that generate meetings and close pipeline</strong> for companies. Not just strategy. Not just tools. The actual infrastructure — the data, the sequences, the automations — that turns cold prospects into booked calls.
        </p>
        <p className="text-[17px] leading-[1.7] max-w-[680px]" style={{ color: "var(--foreground-secondary)" }}>
          Every business has the same problem: they need more revenue. I solve it with <strong style={{ color: "var(--foreground)", fontWeight: 700 }}>multi-channel outbound systems</strong> — LinkedIn and cold email working together — that scale without scaling headcount.
        </p>
      </section>

      {/* ── HOW I THINK ── */}
      <section className="mb-12">
        <SectionLabel>How I Think</SectionLabel>
        <div className="rounded-xl p-7 relative overflow-hidden" style={{ background: "var(--card)", border: "1px solid var(--border)" }}>
          <div className="absolute top-0 left-0 right-0 h-0.5" style={{ background: "linear-gradient(90deg, #fb923c, #f97316, #ea580c)" }} />
          <p className="text-[16px] leading-[1.7]" style={{ color: "var(--foreground-secondary)" }}>
            Most companies treat sales and engineering as separate worlds.{" "}
            <strong style={{ color: "var(--foreground)", fontWeight: 700 }}>I live in both.</strong>{" "}
            I approach go-to-market the way a software engineer approaches a product: build it once, automate it, measure it, iterate. No guesswork. No spray-and-pray.{" "}
            <strong style={{ color: "var(--foreground)", fontWeight: 700 }}>Signal-driven, AI-personalized, and built to compound over time.</strong>
          </p>
        </div>
      </section>

      {/* ── WHY IT WORKS ── */}
      <section className="mb-12">
        <SectionLabel>Why It Works</SectionLabel>
        <div className="flex flex-col">
          {[
            {
              icon: "⚙️",
              title: "7 years as a software engineer + 3 years in high-performance sales",
              desc: <>I build the systems myself. No middlemen, no agency markup. And I&apos;ve closed — <strong style={{ color: "var(--foreground-secondary)", fontWeight: 600 }}>$1M+ in contract revenue</strong> from my own sales career.</>,
            },
            {
              icon: "🚀",
              title: "Built Pipeline — my own GTM platform",
              desc: <>AI-powered outreach automation used by <strong style={{ color: "var(--foreground-secondary)", fontWeight: 600 }}>100+ companies</strong>. I use it to run every client campaign, which means you get the tool and the operator.</>,
            },
            {
              icon: "📈",
              title: "Proven track record",
              desc: <>45+ demos booked in 56 days for an AI SaaS client. <strong style={{ color: "var(--foreground-secondary)", fontWeight: 600 }}>$760K+ pipeline for RKFL in under 60 days.</strong> Closed enterprise deals with Intel, Dell, and Insider from cold outreach alone.</>,
            },
            {
              icon: "🎯",
              title: "Operator, not consultant",
              desc: "I run these exact playbooks for my own business every day. When I tell you something works, it's because I tested it on myself first.",
            },
          ].map((c, i) => (
            <div key={i} className="flex gap-4 items-start py-5" style={{ borderBottom: i < 3 ? "1px solid var(--border)" : "none" }}>
              <div className="w-9 h-9 rounded-lg flex items-center justify-center text-base flex-shrink-0 mt-0.5" style={{ background: "rgba(249,115,22,0.1)", border: "1px solid rgba(249,115,22,0.2)" }}>
                {c.icon}
              </div>
              <div>
                <h4 className="text-[15px] font-bold tracking-tight mb-1" style={{ color: "var(--foreground)" }}>{c.title}</h4>
                <p className="text-[13px] leading-relaxed" style={{ color: "var(--muted)" }}>{c.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── THREE WAYS ── */}
      <section className="mb-14">
        <SectionLabel>Three Ways to Work Together</SectionLabel>
        <div className="grid grid-cols-3 gap-2.5">
          <div className="rounded-xl p-6 relative overflow-hidden" style={{ background: "linear-gradient(135deg, rgba(249,115,22,0.08), rgba(234,88,12,0.03))", border: "1px solid rgba(249,115,22,0.35)" }}>
            <div className="absolute top-0 left-0 right-0 h-0.5" style={{ background: "linear-gradient(90deg, #fb923c, #f97316, #ea580c)" }} />
            <div className="inline-block text-[10px] font-bold uppercase tracking-[0.06em] px-2 py-0.5 rounded-full mb-3" style={{ background: "rgba(249,115,22,0.1)", border: "1px solid rgba(249,115,22,0.2)", color: "var(--primary)", fontFamily: "var(--font-mono)" }}>Most Popular</div>
            <h3 className="text-[16px] font-extrabold tracking-tight mb-2" style={{ color: "var(--foreground)" }}>Done-For-You</h3>
            <p className="text-[13px] leading-relaxed mb-3" style={{ color: "var(--muted)" }}>I build and run your entire outbound system — LinkedIn + cold email. You get meetings. You focus on closing. Guarantee: 5 booked meetings in 60 days or you don&apos;t pay.</p>
            <a href="https://pipeline.help/services" target="_blank" rel="noopener noreferrer" className="text-[12px] font-semibold transition-colors hover:opacity-80" style={{ color: "var(--primary)", textDecoration: "none" }}>Learn more →</a>
          </div>
          <div className="rounded-xl p-6 transition-colors" style={{ background: "var(--card)", border: "1px solid var(--border)" }}>
            <h3 className="text-[16px] font-extrabold tracking-tight mb-2" style={{ color: "var(--foreground)" }}>Done-With-You</h3>
            <p className="text-[13px] leading-relaxed" style={{ color: "var(--muted)" }}>I set up your prospect lists, sequences, and AI workflows, then train your team to own and operate the system going forward.</p>
          </div>
          <div className="rounded-xl p-6 transition-colors" style={{ background: "var(--card)", border: "1px solid var(--border)" }}>
            <h3 className="text-[16px] font-extrabold tracking-tight mb-2" style={{ color: "var(--foreground)" }}>Do-It-Yourself</h3>
            <p className="text-[13px] leading-relaxed" style={{ color: "var(--muted)" }}>Access to Pipeline — my platform — with onboarding, playbooks, and support so your team can run outbound in-house.</p>
          </div>
        </div>
      </section>

      {/* ── DIVIDER ── */}
      <hr style={{ border: "none", borderTop: "1px solid var(--border)", marginBottom: "56px" }} />

      {/* ── CASE STUDIES HEADER ── */}
      <section className="mb-10">
        <div className="flex items-center gap-2 mb-3 text-[11px] font-bold uppercase tracking-[0.08em]" style={{ color: "var(--primary)", fontFamily: "var(--font-mono)" }}>
          <span className="inline-block w-4 h-0.5 rounded" style={{ background: "var(--primary)" }} />
          Proof of Work
        </div>
        <h2 className="text-[clamp(28px,4vw,40px)] font-black tracking-[-0.04em] leading-none mb-4" style={{ color: "var(--foreground)" }}>
          Real campaigns.{" "}
          <span style={{ background: "linear-gradient(135deg, #fb923c, #f97316, #ea580c)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
            Real results.
          </span>
        </h2>
        <p className="text-[15px] leading-relaxed" style={{ color: "var(--muted)", maxWidth: 560 }}>
          Actual client campaigns run using my platform and playbooks. Numbers are unedited. Names are redacted for confidentiality.
        </p>
      </section>

      {/* ── PROOF SUMMARY ── */}
      <div className="grid grid-cols-4 gap-2.5 mb-12">
        {[
          { num: "$5M+", label: "Total pipeline generated" },
          { num: "45+", label: "Demos booked in 56 days" },
          { num: "5.1%", label: "Reply rate vs ~1% industry avg" },
          { num: "3", label: "Fortune 500 enterprise demos" },
        ].map((s) => (
          <div key={s.num} className="rounded-xl p-5 text-center" style={{ background: "var(--card)", border: "1px solid var(--border)" }}>
            <div className="text-[24px] font-black tracking-[-0.04em] leading-none mb-1.5" style={{ color: "var(--primary)" }}>{s.num}</div>
            <div className="text-[11px] leading-snug" style={{ color: "var(--muted)" }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* ── CASE STUDY 1 ── */}
      <CaseStudy
        client="Client 01 · AI SaaS · Jan–Mar 2025"
        title="45+ Qualified Demos Booked in 56 Days"
        badge="Cold Email Campaign"
        metrics={[
          { num: "15.9K", label: "Emails Sent" },
          { num: "5.1%", label: "Reply Rate" },
          { num: "221", label: "SQLs" },
          { num: "$440K+", label: "Pipeline" },
          { num: "45+", label: "Demos" },
        ]}
      >
        <StatsBar items={[
          { num: "15.9K", label: "Sent" },
          { num: "5.1%", label: "Reply Rate", highlight: true },
          { num: "221", label: "SQLs", green: true },
          { num: "45+", label: "Demos", highlight: true },
          { num: "$440K", label: "Pipeline", green: true },
        ]} />
        <p className="text-[14px] leading-relaxed mb-3" style={{ color: "var(--muted)" }}>
          Pre-seed AI SaaS company needed qualified demos to prove traction before their next funding round. We built a targeted cold email system with <strong style={{ color: "var(--foreground-secondary)", fontWeight: 600 }}>AI-personalized messaging</strong> based on funding signals, hiring patterns, and tech stack data.
        </p>
        <p className="text-[14px] leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          Industry average cold email reply rate is ~1%. We hit <strong style={{ color: "var(--foreground-secondary)", fontWeight: 600 }}>5.1%</strong> — more than 5x the benchmark — generating 221 SQLs and 45+ booked demos in under 2 months.
        </p>
        <ResultsList items={[
          "15.9K emails sent across multi-domain infrastructure",
          "5.1% reply rate (industry avg ~1%)",
          "221 SQLs generated",
          "45+ demos booked in 56 days",
          "$440K+ in pipeline value created",
        ]} />
        <p className="text-[11px] font-semibold uppercase tracking-[0.06em] mt-5 mb-3" style={{ color: "var(--placeholder)", fontFamily: "var(--font-mono)" }}>Sample positive replies from the campaign</p>
        <div className="grid grid-cols-2 gap-2.5">
          {[
            { date: "Feb 25, 2025", text: "Thank you for reaching out and your interest. Let me know if you would like to meet and see how we can collaborate. Let me know your availability for next week." },
            { date: "Feb 26, 2025", text: "I am including my colleague on this email. We would be interested in learning more about your platform. Warmly." },
            { date: "Mar 4, 2025", text: "Many thanks for reaching back. Indeed, having a quick call for demo and intro is a great way to start. Let me know couple of convenient slots." },
            { date: "Mar 4, 2025", text: "I'm interested in learning a bit more. When would be a good time for a call?" },
            { date: "Mar 5, 2025", text: "Would you like to jump on a zoom in the coming days to discuss what you have in mind?" },
            { date: "Mar 8, 2025", text: "I booked a call on Tuesday, March 4, 2025 10:45 AM PST. Looking forward to getting in touch." },
          ].map((r, i) => (
            <div key={i} className="rounded-lg p-3.5" style={{ background: "var(--surface-raised)", border: "1px solid var(--border-strong)" }}>
              <div className="text-[10px] mb-1.5" style={{ color: "var(--placeholder)", fontFamily: "var(--font-mono)" }}>{r.date}</div>
              <div className="text-[12px] leading-relaxed italic" style={{ color: "var(--foreground-secondary)" }}>&ldquo;{r.text}&rdquo;</div>
            </div>
          ))}
        </div>
      </CaseStudy>

      {/* ── CASE STUDY 2 ── */}
      <CaseStudy
        client="Client 02 · RKFL · E-Commerce Platform · 2024"
        title="$760K Pipeline Generated with Under 600 Leads"
        badge="Outbound Campaign"
        metrics={[
          { num: "<600", label: "Leads Contacted" },
          { num: "38", label: "Positive Replies" },
          { num: "15", label: "Demos Booked" },
          { num: "7", label: "Merchants Closed" },
          { num: "$760K+", label: "Pipeline" },
        ]}
      >
        <p className="text-[14px] leading-relaxed mb-3" style={{ color: "var(--muted)" }}>
          RKFL needed to onboard new e-commerce merchants. With a ~$20K LTV per merchant, every qualified meeting was extremely high value. We built a hyper-targeted outreach system focused on precision over volume.
        </p>
        <p className="text-[14px] leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          <strong style={{ color: "var(--foreground-secondary)", fontWeight: 600 }}>Less than 600 leads contacted. $760K+ in pipeline generated.</strong> 7 new merchants onboarded in under 60 days.
        </p>
        <ResultsList items={[
          "Under 600 leads contacted total",
          "38 positive replies",
          "15 demos booked",
          "7 new e-commerce merchants onboarded in under 60 days",
          "~$20K LTV per merchant = $760K+ in pipeline",
        ]} />
      </CaseStudy>

      {/* ── CASE STUDY 3 ── */}
      <CaseStudy
        client="Client 03 · MarTech SaaS · 2024"
        title="$30K Enterprise Deal Closed from a Single Cold Email"
        badge="Cold Email Campaign"
        metrics={[
          { num: "$30K", label: "Enterprise Deal" },
          { num: "1", label: "Demo → Close" },
        ]}
      >
        <p className="text-[14px] leading-relaxed mb-3" style={{ color: "var(--muted)" }}>
          A MarTech SaaS company was struggling with low reply rates. We rebuilt their messaging strategy around <strong style={{ color: "var(--foreground-secondary)", fontWeight: 600 }}>buying triggers instead of generic personalization</strong> — focusing on what actually makes prospects act.
        </p>
        <ResultsList items={[
          "Rebuilt messaging around buying triggers (time savings, not cost savings)",
          "Booked the demo from cold outreach",
          "Client closed a $30K Enterprise deal from that single meeting",
        ]} />
      </CaseStudy>

      {/* ── CASE STUDY 4 ── */}
      <CaseStudy
        client="Client 04 · AI Help Desk SaaS · 2024"
        title="Enterprise Demos with Intel, Dell & Insider from Cold Outreach"
        badge="Cold Email Campaign"
        metrics={[
          { num: "3", label: "Enterprise Demos" },
          { num: "F500", label: "Account Penetration" },
        ]}
      >
        <p className="text-[14px] leading-relaxed mb-3" style={{ color: "var(--muted)" }}>
          An AI Help Desk SaaS needed to break into enterprise accounts. Using precision targeting and AI-personalized outreach, we booked demos with <strong style={{ color: "var(--foreground-secondary)", fontWeight: 600 }}>Intel, Dell, and Insider</strong> from completely cold outreach.
        </p>
        <p className="text-[14px] leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          No warm intros. No paid ads. No referrals. Just a well-built outbound system hitting the right people with the right message.
        </p>
        <ResultsList items={[
          "Demo booked with Intel from cold email",
          "Demo booked with Dell from cold email",
          "Demo booked with Insider from cold email",
          "Penetrated Fortune 500 accounts with zero warm intro or prior relationship",
        ]} />
      </CaseStudy>

      {/* ── CTA ── */}
      <div className="rounded-xl p-12 text-center relative overflow-hidden mt-14" style={{ background: "var(--card)", border: "1px solid var(--border)" }}>
        <div className="absolute" style={{ top: "-60px", left: "50%", transform: "translateX(-50%)", width: "400px", height: "120px", background: "radial-gradient(ellipse, rgba(249,115,22,0.1) 0%, transparent 70%)", pointerEvents: "none" }} />
        <h2 className="text-[26px] font-black tracking-[-0.04em] mb-2 relative" style={{ color: "var(--foreground)" }}>Let&apos;s talk.</h2>
        <p className="text-[15px] leading-relaxed mb-7 relative mx-auto" style={{ color: "var(--muted)", maxWidth: 460 }}>
          If you need more pipeline and want to work with someone who builds and runs the systems themselves — I&apos;d love to connect.
        </p>
        <div className="flex items-center justify-content-center gap-4 flex-wrap justify-center relative">
          <a
            href="https://cal.com/pipeline-matt/intro-call"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block font-semibold text-[14px] tracking-wide px-6 py-3 rounded-lg text-white transition-all hover:-translate-y-px"
            style={{ background: "var(--primary)", letterSpacing: "0.02em", boxShadow: "0 0 20px var(--primary-glow)" }}
          >
            Book a 30-Min Call →
          </a>
          <a href="mailto:matt.vinall7@gmail.com" className="text-[13px] transition-colors hover:text-white" style={{ color: "var(--muted)", fontFamily: "var(--font-mono)", textDecoration: "none" }}>
            matt.vinall7@gmail.com
          </a>
        </div>
      </div>

      {/* ── FOOTER ── */}
      <footer className="flex items-center justify-between mt-12 pt-6" style={{ borderTop: "1px solid var(--border)" }}>
        <div className="flex items-center gap-2.5">
          <PipelineLogo size={22} />
          <span className="text-[13px] font-bold" style={{ color: "var(--foreground)" }}>Pipeline Labs</span>
        </div>
        <span className="text-[11px]" style={{ color: "var(--placeholder)", fontFamily: "var(--font-mono)" }}>
          pipeline.help · matt vinall · 2026
        </span>
      </footer>

    </main>
  );
}

/* ── HELPER COMPONENTS ── */

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="text-[11px] font-bold uppercase tracking-[0.08em] mb-4" style={{ color: "var(--primary)", fontFamily: "var(--font-mono)" }}>
      {children}
    </div>
  );
}

function CaseStudy({ client, title, badge, metrics, children }: {
  client: string;
  title: string;
  badge: string;
  metrics: { num: string; label: string }[];
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-xl overflow-hidden mb-5" style={{ background: "var(--card)", border: "1px solid var(--border)" }}>
      <div className="px-8 pt-7 pb-6 relative" style={{ borderBottom: "1px solid var(--border)" }}>
        <div className="absolute top-0 left-0 right-0 h-0.5" style={{ background: "linear-gradient(90deg, #fb923c, #f97316, #ea580c)" }} />
        <div className="flex items-start justify-between gap-4 mb-4">
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-[0.06em] mb-1.5" style={{ color: "var(--muted)", fontFamily: "var(--font-mono)" }}>{client}</div>
            <h3 className="text-[20px] font-extrabold tracking-tight leading-snug" style={{ color: "var(--foreground)" }}>{title}</h3>
          </div>
          <div className="flex-shrink-0 flex items-center gap-1.5 px-3 py-1 rounded-full text-[12px] font-semibold" style={{ background: "rgba(16,185,129,0.1)", border: "1px solid rgba(16,185,129,0.25)", color: "#34d399", whiteSpace: "nowrap" }}>
            ✓ {badge}
          </div>
        </div>
        <div className="flex gap-6 flex-wrap">
          {metrics.map((m) => (
            <div key={m.label} className="flex flex-col">
              <span className="text-[22px] font-black tracking-[-0.04em] leading-none" style={{ color: "var(--primary)" }}>{m.num}</span>
              <span className="text-[10px] font-semibold uppercase tracking-[0.04em] mt-1" style={{ color: "var(--muted)", fontFamily: "var(--font-mono)" }}>{m.label}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="px-8 py-6">{children}</div>
    </div>
  );
}

function StatsBar({ items }: { items: { num: string; label: string; highlight?: boolean; green?: boolean }[] }) {
  return (
    <div className="grid mb-5 overflow-hidden rounded-lg" style={{ gridTemplateColumns: `repeat(${items.length}, 1fr)`, background: "var(--surface-raised)", border: "1px solid var(--border-strong)" }}>
      {items.map((item, i) => (
        <div key={i} className="px-3 py-4 text-center" style={{ borderRight: i < items.length - 1 ? "1px solid var(--border)" : "none" }}>
          <div className="text-[20px] font-black tracking-[-0.03em] leading-none mb-1" style={{ color: item.highlight ? "var(--primary)" : item.green ? "var(--success)" : "var(--foreground)" }}>
            {item.num}
          </div>
          <div className="text-[10px] uppercase tracking-[0.04em]" style={{ color: "var(--muted)", fontFamily: "var(--font-mono)" }}>{item.label}</div>
        </div>
      ))}
    </div>
  );
}

function ResultsList({ items }: { items: string[] }) {
  return (
    <div className="flex flex-col gap-2">
      {items.map((item, i) => (
        <div key={i} className="flex items-start gap-2.5 text-[13px] leading-snug" style={{ color: "var(--muted)" }}>
          <span className="flex-shrink-0 mt-0.5 text-[12px]" style={{ color: "var(--success)", fontFamily: "var(--font-mono)" }}>✓</span>
          {item}
        </div>
      ))}
    </div>
  );
}

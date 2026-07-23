import Link from "next/link";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const features = [
  ["Capture", "Incidents + Evidence", "Create a clear record while the investigation is still moving."],
  ["Timeline", "Events in Context", "Keep discoveries and event times together in a readable sequence."],
  ["Handoff", "Reports That Travel", "Export a complete, analyst-ready package when the work changes hands."],
];

const steps = [
  ["1", "Start the Incident", "Record the title, severity, status, and the first known details in seconds."],
  ["2", "Build the Timeline", "Add indicators, notes, identities, impact, and timestamps as evidence develops."],
  ["3", "Summarize + Export", "Review an on-device summary, then export JSON, CSV, Markdown, and a Mermaid timeline."],
];

export default function Home() {
  return (
    <>
      <header className="site-header">
        <Link className="brand" href="/" aria-label="IR Tracker home">
          <img src={`${basePath}/ir-tracker-icon.png`} alt="" />
          <span>IR Tracker</span>
        </Link>
        <nav aria-label="Main navigation">
          <Link href="/">Home</Link>
          <a href="#features">Features</a>
          <Link href="/support">Support</Link>
          <Link href="/privacy">Privacy</Link>
        </nav>
      </header>

      <main>
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">Incident clarity when every minute matters</p>
            <h1>Turn scattered evidence into a clear incident story.</h1>
            <p className="lede">
              IR Tracker helps cyber defenders capture incidents, connect indicators,
              build timelines, and create handoff-ready reports—without an account or cloud workspace.
            </p>
            <div className="actions">
              <span className="button disabled">Coming soon to the App Store</span>
              <a className="button secondary" href="#workflow">See how it works</a>
            </div>
            <ul className="trust-list">
              <li>Local-first incident storage</li>
              <li>No analytics or advertising</li>
              <li>On-device summaries on supported devices</li>
            </ul>
          </div>
          <div className="incident-window" aria-label="Preview of an incident timeline">
            <div className="window-bar"><i /><i /><i /><span>Active Incident</span></div>
            <div className="incident-head">
              <div>
                <small>IR-2026-014</small>
                <h2>Suspicious OAuth activity</h2>
              </div>
              <span className="severity">High</span>
            </div>
            <div className="summary-card">
              <span className="spark">✦</span>
              <div><small>On-device summary</small><p>Identity activity and a new forwarding rule indicate a likely account compromise.</p></div>
            </div>
            <div className="timeline">
              <div><b>09:14</b><span><strong>Identity alert</strong><small>Impossible travel detected</small></span></div>
              <div><b>09:31</b><span><strong>Indicator added</strong><small>New mailbox forwarding rule</small></span></div>
              <div><b>10:02</b><span><strong>Containment</strong><small>Sessions revoked and account reset</small></span></div>
            </div>
            <div className="window-foot"><span>8 indicators</span><span>3 events</span><strong>Export handoff ↗</strong></div>
          </div>
        </section>

        <section className="feature-strip" id="features">
          {features.map(([label, title, copy]) => (
            <article key={label}><p>{label}</p><h2>{title}</h2><span>{copy}</span></article>
          ))}
        </section>

        <section className="section workflow" id="workflow">
          <p className="eyebrow">A focused workflow</p>
          <h2>From first signal to confident handoff</h2>
          <div className="steps">
            {steps.map(([number, title, copy]) => (
              <article key={number}><b>{number}</b><h3>{title}</h3><p>{copy}</p></article>
            ))}
          </div>
        </section>

        <section className="split section">
          <div>
            <p className="eyebrow">Built for the work</p>
            <h2>Evidence stays useful, not buried.</h2>
            <p>Track IPs, domains, hashes, emails, URLs, file paths, processes, identities, impact, and notes in one incident record.</p>
          </div>
          <div className="capability-grid">
            <article><span>01</span><h3>Flexible indicators</h3><p>Capture the evidence that matters without forcing every investigation into the same shape.</p></article>
            <article><span>02</span><h3>Visual timelines</h3><p>Review the sequence in list and map views with distinct discovered and event timestamps.</p></article>
            <article><span>03</span><h3>Portable exports</h3><p>Create a ZIP handoff with JSON, CSV, Markdown, and Mermaid timeline files.</p></article>
            <article><span>04</span><h3>Local intelligence</h3><p>Apple Intelligence summaries run on-device when available, with a deterministic local fallback.</p></article>
          </div>
        </section>

        <section className="proof section" aria-label="Privacy highlights">
          <article><h3>Local by default</h3><p>Incident records are stored on your device.</p></article>
          <article><h3>No account required</h3><p>Open the app and start documenting.</p></article>
          <article><h3>You control sharing</h3><p>Data leaves only when you choose to export it.</p></article>
        </section>

        <section className="cta section">
          <p className="eyebrow">Coming to iPhone and iPad</p>
          <h2>Make the next incident easier to explain.</h2>
          <p>IR Tracker 1.0 is being prepared for the App Store.</p>
          <Link className="button secondary" href="/support">Contact support</Link>
        </section>
      </main>

      <footer>
        <p>© 2026 IR Tracker. Built for incident response clarity.</p>
        <p><Link href="/support">Support</Link><span>·</span><Link href="/privacy">Privacy Policy</Link></p>
      </footer>
    </>
  );
}

import Link from "next/link";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export const metadata = { title: "Privacy Policy", description: "How IR Tracker handles incident data and privacy." };

export default function Privacy() {
  return <>
    <header className="site-header"><Link className="brand" href="/"><img src={`${basePath}/ir-tracker-icon.png`} alt="" /><span>IR Tracker</span></Link><nav aria-label="Main navigation"><Link href="/">Home</Link><Link href="/support">Support</Link><Link href="/privacy">Privacy</Link></nav></header>
    <main className="legal">
      <p className="eyebrow">Privacy Policy</p><h1>Your incident data stays under your control.</h1><p className="updated">Effective July 23, 2026</p>
      <p>IR Tracker is designed as a local-first application. The developer does not collect, transmit, sell, or use your incident data for advertising or analytics.</p>
      <h2>Data stored by the app</h2><p>Incident records—including titles, descriptions, indicators, timestamps, identities, impact, notes, and related metadata—are stored locally in the app&apos;s Application Support workspace on your device.</p>
      <h2>On-device summaries</h2><p>On supported devices, IR Tracker can use Apple&apos;s Foundation Models framework to create incident summaries on device. When the system model is unavailable, the app uses a deterministic local fallback. Incident content is not sent to the developer to provide either feature. AI-generated summaries should be reviewed against the source evidence before they are shared.</p>
      <h2>Exports and sharing</h2><p>IR Tracker creates exports only when you request them. An export may contain JSON, CSV, Markdown, and Mermaid timeline files in a ZIP package. Exported data leaves the app only when you choose a destination through the system share experience. Once exported, those files are retained and protected according to the destination you selected, not by IR Tracker.</p>
      <h2>Deleting data</h2><p>You can delete individual incidents inside the app. To remove the entire local workspace, delete all incidents from the app or remove the app and its data from your device. Files you previously exported must be deleted separately from the locations where you saved or shared them.</p>
      <h2>Accounts, tracking, and third parties</h2><p>The current release does not require an account and does not include advertising, analytics tracking, a remote database, or third-party data collection SDKs.</p>
      <h2>Changes</h2><p>This policy may be updated if IR Tracker adds networking, analytics, accounts, cloud storage, or third-party services. The effective date above will identify the current version.</p>
      <h2>Privacy questions</h2><p>For privacy questions, contact the developer through the <Link href="/support">support page</Link>.</p>
    </main>
    <footer><p>© 2026 IR Tracker.</p><p><Link href="/support">Support</Link><span>·</span><Link href="/privacy">Privacy Policy</Link></p></footer>
  </>;
}

import Link from "next/link";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export const metadata = { title: "Support", description: "Get help with IR Tracker." };

export default function Support() {
  return <>
    <header className="site-header"><Link className="brand" href="/"><img src={`${basePath}/ir-tracker-icon.png`} alt="" /><span>IR Tracker</span></Link><nav aria-label="Main navigation"><Link href="/">Home</Link><Link href="/support">Support</Link><Link href="/privacy">Privacy</Link></nav></header>
    <main className="legal">
      <p className="eyebrow">Support</p><h1>How can we help?</h1><p>For questions, bug reports, or privacy requests, email the IR Tracker developer. Please do not include live credentials, access tokens, or sensitive incident evidence in your message.</p>
      <div className="contact-card"><h2>Email support</h2><p><a href="mailto:scanlanapp@gmail.com?subject=IR%20Tracker%20Support">scanlanapp@gmail.com</a></p><p>Include your device model, operating-system version, IR Tracker version, and a short description of what happened.</p></div>
      <h2>Before you write</h2><ul><li>Confirm you are running the latest available version.</li><li>Try the action again after fully closing and reopening the app.</li><li>For export issues, confirm the destination has available storage.</li><li>Never send unredacted incident evidence unless it is essential and safe to share.</li></ul>
      <h2>Frequently asked questions</h2>
      <h2>Where is my incident data stored?</h2><p>IR Tracker stores incidents locally in its Application Support workspace on your device. No account is required.</p>
      <h2>Does the AI summary send data to a server?</h2><p>No. On supported devices the summary uses Apple&apos;s on-device Foundation Models. A local fallback is used when the system model is unavailable.</p>
      <h2>How do exports work?</h2><p>You choose when to create and share an export. The handoff ZIP can contain JSON, CSV, Markdown, and Mermaid timeline files.</p>
      <h2>How do I delete my information?</h2><p>Delete individual incidents within IR Tracker. Exported files must be removed separately from wherever you saved or shared them.</p>
    </main>
    <footer><p>© 2026 IR Tracker.</p><p><Link href="/support">Support</Link><span>·</span><Link href="/privacy">Privacy Policy</Link></p></footer>
  </>;
}

import Link from "next/link";

import { AgniBackground } from "./_components/agni-background";
import { AuthPanel } from "./_components/auth-panel";

export default function HomePage() {
  return (
    <main className="agni-shell">
      <AgniBackground />
      <div className="agni-noise" aria-hidden="true" />
      <header className="agni-header">
        <Link className="agni-brand" href="/" aria-label="Agni Promax home">
          <span className="agni-brand-mark">A</span>
          <span>
            AGNI <b>PROMAX</b>
          </span>
        </Link>
        <span className="agni-status">
          <i /> SYSTEM ONLINE
        </span>
      </header>

      <section className="agni-hero">
        <div className="agni-eyebrow">
          <span /> THE NEXT LEVEL STARTS HERE
        </div>
        <h1>
          YOUR VISION.
          <br />
          <span>YOUR CONTROL.</span>
        </h1>
        <p className="agni-description">
          Bigger dreams. Smarter tools. One powerful space to build what comes next.
        </p>

        <div className="agni-access-card">
          <div className="agni-card-top">
            <span className="agni-card-kicker">ACCESS YOUR SPACE</span>
            <span className="agni-card-line" />
          </div>
          <h2>
            Welcome to <span>Agni Promax</span>
          </h2>
          <p className="agni-card-copy">
            Sign in or create your account to continue.
          </p>
          <div className="agni-auth-action">
            <AuthPanel />
          </div>
          <div className="agni-card-foot">
            <span>
              <i /> SECURE ACCESS
            </span>
            <span>BUILT FOR WHAT&apos;S NEXT</span>
          </div>
        </div>

        <div className="agni-bottom-note">
          <span>01 / INNOVATE</span>
          <span>02 / BUILD</span>
          <span>03 / RISE</span>
        </div>
      </section>
      <footer className="agni-footer">
        <span>© {new Date().getFullYear()} AGNI PROMAX</span>
        <span>POWERED BY PURPOSE</span>
      </footer>
    </main>
  );
}

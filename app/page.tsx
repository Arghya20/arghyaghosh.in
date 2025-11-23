import "./globals.css";
import AnimatedCube from "./components/AnimatedCube";

export default function Home() {
  return (
    <main className="container">
      {/* Cinematic Background */}
      <div className="cinematic-bg">
        <div className="noise-overlay"></div>
        <div className="grid-overlay"></div>
        <div className="orb orb-1"></div>
        <div className="orb orb-2"></div>
        <div className="orb orb-3"></div>

        {/* Floating Decorative Elements */}
        <div className="floating-element elem-1"></div>
        <div className="floating-element elem-2"></div>
        <div className="floating-element elem-3"></div>
        <div className="floating-element elem-4"></div>
      </div>

      <div className="glass-card">
        <div className="hero-image-container" style={{ width: '250px', height: '250px' }}>
          <AnimatedCube />
        </div>

        <div className="header-badge">Hey, I'm Arghya 👋</div>
        <h1 className="main-title">Something Cool is Coming</h1>
        <p className="subtitle">
          Building my corner of the internet. Big things take time, and this one's worth the wait.
        </p>

        <div className="progress-container">
          <div className="progress-bar"></div>
        </div>

        <div className="social-links">
          <a href="https://instagram.com/arghyaghosh" target="_blank" rel="noopener noreferrer" className="social-icon" title="Instagram">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
          </a>
          <a href="https://github.com/arghya20" target="_blank" rel="noopener noreferrer" className="social-icon" title="GitHub">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
          </a>
          <a href="mailto:hello@arghyaghosh.com" className="social-icon" title="Email">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
          </a>
        </div>

        <p className="email-text">hello@arghyaghosh.com</p>
      </div>
    </main>
  );
}

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="ft-grid">
          <div className="ft-brand">
            <a className="brand" href="#top" style={{ color: 'var(--paper)' }}>
              <span className="brand-mark">B</span>
              <span className="brand-name" style={{ color: 'var(--paper)' }}>bugbook<span className="dot">.</span></span>
            </a>
            <p>De privacy-first bugtracker voor Europese dev-teams. Gebouwd in Antwerpen, gehost in de EU.</p>
            <div className="socials">
              <a href="https://www.linkedin.com/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM8.5 18v-8H6v8zM7.25 8.7a1.45 1.45 0 1 0 0-2.9 1.45 1.45 0 0 0 0 2.9zM18 18v-4.5c0-2.3-1.2-3.5-2.9-3.5-1.4 0-2 .8-2.4 1.4V10H10c.04.8 0 8 0 8h2.7v-4.4c0-.25.02-.5.1-.7.2-.5.65-1 1.4-1 1 0 1.4.75 1.4 1.9V18z"/>
                </svg>
              </a>
              <a href="https://x.com/" target="_blank" rel="noopener noreferrer" aria-label="X / Twitter">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2H21l-6.49 7.42L22 22h-6.59l-4.78-6.27L4.94 22H2l6.94-7.93L1.5 2h6.74l4.33 5.72zM17.1 20h1.83L7.05 4h-1.9z"/>
                </svg>
              </a>
              <a href="https://github.com/" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.09 3.29 9.4 7.86 10.94.58.1.79-.25.79-.56 0-.27-.01-1-.02-1.97-3.2.7-3.88-1.54-3.88-1.54-.52-1.32-1.27-1.67-1.27-1.67-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.69 1.25 3.34.96.1-.75.4-1.25.73-1.54-2.56-.29-5.25-1.28-5.25-5.7 0-1.26.45-2.29 1.18-3.1-.12-.29-.51-1.47.11-3.06 0 0 .97-.31 3.18 1.18.92-.26 1.91-.39 2.89-.39.98 0 1.97.13 2.89.39 2.21-1.49 3.18-1.18 3.18-1.18.62 1.59.23 2.77.11 3.06.73.81 1.18 1.84 1.18 3.1 0 4.43-2.69 5.41-5.26 5.69.41.36.77 1.06.77 2.14 0 1.55-.01 2.8-.01 3.18 0 .31.21.67.8.56 4.57-1.54 7.85-5.85 7.85-10.93C23.5 5.65 18.35.5 12 .5z"/>
                </svg>
              </a>
              <a href="https://dev.to/" target="_blank" rel="noopener noreferrer" aria-label="Dev.to">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M2.5 3.5h19a1 1 0 0 1 1 1v15a1 1 0 0 1-1 1h-19a1 1 0 0 1-1-1v-15a1 1 0 0 1 1-1zm5.43 5.6H6.6v5.8h1.33c.62 0 1.04-.4 1.04-1V10.1c0-.6-.42-1-1.04-1zm7.9 0h-2.96v5.8h2.96v-1H14V12.5h1.4v-1H14V10.1h1.83v-1zm3 0L17.8 13.4 16.74 9.1H15.4l1.7 5.8h1.4l1.7-5.8z"/>
                </svg>
              </a>
              <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <rect x="3" y="3" width="18" height="18" rx="5"/>
                  <circle cx="12" cy="12" r="4"/>
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor"/>
                </svg>
              </a>
            </div>
          </div>

          <div className="ft-col">
            <h5>Product</h5>
            <ul>
              <li><a href="#product">Functionaliteit</a></li>
              <li><a href="#uniek">Vergelijking</a></li>
              <li><a href="#prijzen">Prijzen</a></li>
              <li><a href="#contact">Roadmap</a></li>
              <li><a href="#contact">Changelog</a></li>
            </ul>
          </div>

          <div className="ft-col">
            <h5>Bedrijf</h5>
            <ul>
              <li><a href="#visie">Visie</a></li>
              <li><a href="#contact">Contact</a></li>
              <li><a href="https://dev.to/" target="_blank" rel="noopener noreferrer">Blog (Dev.to)</a></li>
              <li><a href="https://www.linkedin.com/" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
            </ul>
          </div>

          <div className="ft-col">
            <h5>Juridisch</h5>
            <ul>
              <li><a href="#">Privacybeleid</a></li>
              <li><a href="#">Algemene voorwaarden</a></li>
              <li><a href="#">Verwerkersovereenkomst</a></li>
              <li><a href="#">GDPR &amp; subprocessors</a></li>
            </ul>
          </div>
        </div>

        <div className="ft-bottom">
          <div>© 2026 Bugbook · Brend Van Den Eynde · BE 0789.456.123</div>
          <div className="legal">
            <span>🇪🇺 Gehost in EU-WEST</span>
            <span>Made in Antwerpen, België</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

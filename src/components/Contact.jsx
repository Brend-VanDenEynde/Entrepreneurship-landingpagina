import { useState } from 'react';

export default function Contact() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setSent(true);
    e.target.reset();
  }

  return (
    <section className="block" id="contact" style={{ paddingTop: 0 }}>
      <div className="wrap contact-wrap">
        <div className="contact-info">
          <div className="label">[05] Contact</div>
          <h2>Praat met ons.<br />We bouwen Bugbook samen met onze eerste klanten.</h2>
          <p>Een idee, een specifieke vraag over GDPR, of gewoon nieuwsgierig naar de roadmap?
            Vul het formulier in &mdash; je krijgt persoonlijk antwoord van Brend, binnen 24 uur.</p>

          <div className="info-list">
            <div className="item">
              <div className="ic">
                <svg className="ic-svg-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="5" width="18" height="14" rx="2"/>
                  <path d="m3 7 9 6 9-6"/>
                </svg>
              </div>
              <div>
                <div className="k">E-mail</div>
                <a className="v" href="mailto:hello@bugbook.eu">hello@bugbook.eu</a>
              </div>
            </div>
            <div className="item">
              <div className="ic">
                <svg className="ic-svg-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z"/>
                </svg>
              </div>
              <div>
                <div className="k">Telefoon</div>
                <a className="v" href="tel:+32488123456">+32 488 12 34 56</a>
              </div>
            </div>
            <div className="item">
              <div className="ic">
                <svg className="ic-svg-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
              </div>
              <div>
                <div className="k">Vestiging</div>
                <div className="v">Brend Van Den Eynde<br />Sint-Niklaasstraat 14<br />2000 Antwerpen, België</div>
              </div>
            </div>
            <div className="item">
              <div className="ic">
                <svg className="ic-svg-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                  <path d="M14 2v6h6M9 13h6M9 17h4"/>
                </svg>
              </div>
              <div>
                <div className="k">Ondernemingsnummer</div>
                <div className="v" style={{ fontFamily: 'var(--mono)' }}>BE 0789.456.123</div>
              </div>
            </div>
          </div>
        </div>

        <form className="contact" onSubmit={handleSubmit}>
          <div className="label" style={{ marginBottom: '18px' }}>Contactformulier</div>
          <div className="row2">
            <div className="field">
              <label htmlFor="naam">Naam</label>
              <input id="naam" name="naam" type="text" placeholder="Ann De Smet" required />
            </div>
            <div className="field">
              <label htmlFor="bedrijf">Bedrijf</label>
              <input id="bedrijf" name="bedrijf" type="text" placeholder="Acme Software BV" required />
            </div>
          </div>
          <div className="row2">
            <div className="field">
              <label htmlFor="email">E-mail</label>
              <input id="email" name="email" type="email" placeholder="ann@acme.be" required />
            </div>
            <div className="field">
              <label htmlFor="teamsize">Teamgrootte</label>
              <select id="teamsize" name="teamsize">
                <option>1–3 developers</option>
                <option defaultValue>4–6 developers</option>
                <option>7–10 developers</option>
                <option>10+ developers</option>
              </select>
            </div>
          </div>
          <div className="field">
            <label htmlFor="onderwerp">Onderwerp</label>
            <select id="onderwerp" name="onderwerp">
              <option>Demo aanvragen</option>
              <option>Vraag over privacy / GDPR</option>
              <option>Migratie vanuit Jira / Linear</option>
              <option>Partnership of pers</option>
              <option>Iets anders</option>
            </select>
          </div>
          <div className="field">
            <label htmlFor="bericht">Bericht</label>
            <textarea id="bericht" name="bericht" placeholder="Vertel kort wat je team nu gebruikt en wat er knelt..." required></textarea>
          </div>
          <label className="consent">
            <input type="checkbox" required />
            <span>Ik ga akkoord dat Bugbook mijn gegevens verwerkt om mijn vraag te beantwoorden. Data wordt opgeslagen op EU-servers en niet gedeeld met derden.</span>
          </label>
          <div className="submit-row">
            <button type="submit">
              Verstuur bericht
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M13 5l7 7-7 7"/>
              </svg>
            </button>
            <span className="form-note">Antwoord binnen 24u · ma–vr</span>
          </div>
          <div className={`form-success${sent ? ' on' : ''}`}>
            ✓ Bedankt! Je bericht is verzonden. Brend neemt binnen 24 uur contact met je op.
          </div>
        </form>
      </div>
    </section>
  );
}

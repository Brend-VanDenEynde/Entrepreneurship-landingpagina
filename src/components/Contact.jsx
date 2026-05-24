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

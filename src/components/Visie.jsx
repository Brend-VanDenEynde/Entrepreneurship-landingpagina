export default function Visie() {
  return (
    <section className="block" id="visie" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="visie">
          <div className="label">[02] Onze visie</div>
          <p className="manifest">
            Europese developers verdienen Europese tools. Wij geloven dat{' '}
            <span className="hl">privacy geen premium-feature is</span> &mdash; en dat{' '}
            <span className="hl">snelheid niet hoeft te wijken voor compliance.</span>{' '}
            Bugbook is de brug tussen je lokale workflow en de cloud, gebouwd op
            Europese servers, voor teams die hun data niet door de Atlantische Oceaan willen sturen.
          </p>
          <div className="visie-grid">
            <div className="item">
              <div className="n">01</div>
              <h4>Privacy-first by default</h4>
              <p>Geen tracking-cookies, geen Amerikaanse subprocessors, geen data-export buiten de EER. Wat in Bugbook gaat, blijft in Bugbook.</p>
            </div>
            <div className="item">
              <div className="n">02</div>
              <h4>Eerlijke, voorspelbare prijs</h4>
              <p>Eén tarief van €50 per maand voor het hele team. Geen seat-licenties die ontploffen als je opschaalt van 5 naar 10 developers.</p>
            </div>
            <div className="item">
              <div className="n">03</div>
              <h4>Bouwen in het openbaar</h4>
              <p>Een Europese alternative speler maken doe je niet stiekem. Onze roadmap, changelog en architectuur staan publiek op Dev.to.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

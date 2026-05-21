const rows = [
  {
    feat: 'Prijsmodel',
    them: '€8–€10 per gebruiker · €80–€100 voor 10 devs',
    bb: 'Flat €50/maand · hele team, ongeacht grootte',
  },
  {
    feat: 'Data & juridisch kader',
    them: 'Amerikaans · valt onder CLOUD Act',
    bb: '100% EU-servers · GDPR by design',
  },
  {
    feat: 'Interface',
    them: 'Logge projectmanagementlagen',
    bb: 'Minimale UI · pure snelheid voor devs',
  },
  {
    feat: 'AI-integratie',
    them: 'Amerikaanse modellen of geen AI',
    bb: 'Europese AI-modellen op EU-servers',
  },
  {
    feat: 'Migratie',
    them: 'Vendor lock-in · weken aan werk',
    bb: '1-click import — klaar in 2 minuten',
  },
];

export default function Compare() {
  return (
    <section className="block" id="uniek" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="sec-head">
          <div>
            <div className="label">[03] Waarom Bugbook</div>
            <h2>De Amerikaanse reuzen<br />bieden niet wat jij nodig hebt.</h2>
          </div>
          <p>Jira, Linear en GitHub Issues domineren de markt &mdash; maar geen van hen is gebouwd met de
            Europese KMO als uitgangspunt. Bugbook wel.</p>
        </div>

        <div className="compare">
          <div className="compare-row h">
            <div>Vergelijking</div>
            <div>Jira / Linear / GitHub Issues</div>
            <div className="col-bb">Bugbook</div>
          </div>
          {rows.map((row) => (
            <div className="compare-row" key={row.feat}>
              <div className="col-feat">{row.feat}</div>
              <div className="col-them"><span className="x">−</span> {row.them}</div>
              <div className="col-bb"><span className="v">✓</span> {row.bb}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

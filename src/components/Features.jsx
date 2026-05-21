export default function Features() {
  return (
    <section className="block" id="product">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <div className="label">[01] Wat we doen</div>
            <h2>Eén centrale bug-kennisbank<br />die meedenkt met je team.</h2>
          </div>
          <p>Bugbook is gebouwd voor KMO's met in-house dev-teams tot 10 mensen. Drie kernfuncties &mdash; geen opgeblazen projectmanagement.</p>
        </div>

        <div className="features">
          <div className="card">
            <div className="f-icon">
              <svg className="ic-svg-lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M8 2v3M16 2v3M9 16l2 2 4-4"/>
                <rect x="3" y="6" width="18" height="16" rx="3"/>
              </svg>
            </div>
            <div className="f-num">FEATURE / 01</div>
            <h3>Centrale bug-sync</h3>
            <p>Stop met versnipperde bug-documentatie tussen lokale notities, Slack-threads en GitHub Issues.
              Bugbook synchroniseert bugs én hun oplossingen in één doorzoekbare kennisbank.</p>
            <ul>
              <li>Auto-sync vanuit VS Code, JetBrains</li>
              <li>Volledige zoekgeschiedenis &amp; tags</li>
              <li>Linkable naar commits &amp; PR's</li>
            </ul>
          </div>

          <div className="card">
            <div className="f-icon">
              <svg className="ic-svg-lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="7" width="18" height="13" rx="3"/>
                <path d="M9 7V5a3 3 0 0 1 6 0v2M9 13h.01M15 13h.01M8 17h8"/>
              </svg>
            </div>
            <div className="f-num">FEATURE / 02</div>
            <h3>Europese AI-agent</h3>
            <p>Een AI-coding agent op Europese servers, getraind om patronen in jouw team's eigen bug-historie te herkennen.
              Stelt fixes voor &mdash; je code en data blijven in de EU.</p>
            <ul>
              <li>Modellen gehost in EU-WEST</li>
              <li>Leert van je eigen codebase</li>
              <li>Vrij van CLOUD Act-risico</li>
            </ul>
          </div>

          <div className="card">
            <div className="f-icon">
              <svg className="ic-svg-lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 7h16M4 12h16M4 17h16"/>
                <circle cx="8" cy="7" r="1.6" fill="currentColor" stroke="none"/>
                <circle cx="15" cy="12" r="1.6" fill="currentColor" stroke="none"/>
                <circle cx="10" cy="17" r="1.6" fill="currentColor" stroke="none"/>
              </svg>
            </div>
            <div className="f-num">FEATURE / 03</div>
            <h3>1-click migratie</h3>
            <p>Switching costs verlagen we tot nul. Importeer je bestaande Jira- of GitHub Issues in letterlijk
              twee minuten &mdash; tags, statussen en geschiedenis blijven behouden.</p>
            <ul>
              <li>Import vanuit Jira, Linear, GitHub</li>
              <li>Behoudt assignees &amp; labels</li>
              <li>Geen migratiekosten</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Pricing() {
  return (
    <section className="block" id="prijzen" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="sec-head">
          <div>
            <div className="label">[04] Prijzen</div>
            <h2>Eén plan. Eén prijs.<br />Geen seat-rekenmachine.</h2>
          </div>
          <p>Of je nu met z'n drieën of met tien werkt &mdash; de prijs blijft hetzelfde.
            Reken zelf na hoeveel je per jaar overhoudt.</p>
        </div>

        <div className="pricing-wrap">
          <div className="price-card">
            <div className="ribbon">EARLY BIRD</div>
            <div className="price-name">Bugbook · Team</div>
            <div className="price-tag">
              <span className="e">€50</span>
              <span className="per">/maand · excl. BTW · hele team</span>
            </div>
            <div className="price-sub">Voor KMO's met in-house dev-teams tot 10 medewerkers.</div>
            <ul>
              <li><span className="ck">✓</span> Onbeperkt aantal bugs &amp; projecten</li>
              <li><span className="ck">✓</span> Europese AI-coding agent inbegrepen</li>
              <li><span className="ck">✓</span> 100% EU-hosting · GDPR-compliant</li>
              <li><span className="ck">✓</span> 1-click import vanuit Jira, Linear, GitHub</li>
              <li><span className="ck">✓</span> Integraties met VS Code, JetBrains, Slack</li>
              <li><span className="ck">✓</span> Maandelijks opzegbaar · geen contract</li>
            </ul>
            <div className="price-foot">
              <a className="btn btn-accent" href="#contact">Start 14 dagen gratis <span className="arr">→</span></a>
              <a className="btn btn-ghost" href="#contact">Vraag offerte</a>
            </div>
          </div>

          <div className="vs-card">
            <h3>Reken het uit</h3>
            <p>Voor een team van 10 developers, per maand.</p>
            <div className="calc">
              <div className="line"><span>Jira / Linear · 10 × €9</span><span className="v">€ 90,00</span></div>
              <div className="line"><span>GitHub Enterprise · 10 × €19</span><span className="v">€ 190,00</span></div>
              <div className="line win"><span>Bugbook · flat rate</span><span className="v">€ 50,00</span></div>
            </div>
            <div className="savings">
              <div>
                <div className="lbl">Besparing tegenover Jira</div>
                <div style={{ fontFamily: 'var(--mono)', fontSize: '12px', color: 'oklch(0.7 0.01 270)', marginTop: '4px' }}>10 devs · jaarbasis</div>
              </div>
              <div className="amt">€ 480/jr</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

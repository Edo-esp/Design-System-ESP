// Marketing site components — single file, all components, all assigned to window.
// Loads after React in index.html.

const Header = () => (
  <header className="site-header">
    <div className="container">
      <div className="row">
        <a href="#home" className="logo" style={{borderBottom:'none'}}>
          <img src="../../assets/logos/logo-esp-blue-to-green-transparent.png" alt="ESP Renewables" />
        </a>
        <nav>
          <a href="#about" className="active">About</a>
          <a href="#services">Services</a>
          <a href="#consultants">Consultants</a>
          <a href="#insights">Insights</a>
          <a href="#contact">Contact</a>
        </nav>
        <a href="#join" className="btn btn-primary">Join the network <span aria-hidden="true">→</span></a>
      </div>
    </div>
  </header>
);

const Hero = () => (
  <section className="hero" data-screen-label="Hero">
    <div className="photo" aria-hidden="true"></div>
    <div className="circle" aria-hidden="true"></div>
    <div className="container">
      <p className="eyebrow" style={{color:'var(--esp-green)'}}>STRENGTH BY KNOWLEDGE</p>
      <h1 className="h-display">Adding value to the<br/>renewable energy<br/>transition.</h1>
      <p className="lede">Building a trusting network of consultants with experience across substations, offshore &amp; onshore wind, grid operations, energy storage, hydrogen and solar — on the journey to net-zero.</p>
      <div className="ctas">
        <a href="#services" className="btn btn-accent">Explore our services</a>
        <a href="#about" className="btn btn-on-blue" style={{background:'transparent', color:'white', border:'1px solid rgba(255,255,255,0.4)'}}>Meet the team</a>
      </div>
    </div>
    <div className="we-are-here">'WE ARE HERE'</div>
  </section>
);

const SectorIcon = ({name}) => {
  const common = {viewBox:"0 0 24 24", fill:"none", stroke:"currentColor", strokeWidth:"1.5", strokeLinecap:"round", strokeLinejoin:"round"};
  if (name === 'offshore') return (<svg {...common}><path d="M2 20h20"/><path d="M12 20V8"/><path d="m12 8 4-3"/><path d="m12 8-4-3"/><path d="m12 8 0-5"/><path d="M3 16c1-1 2-1 3 0s2 1 3 0 2-1 3 0 2 1 3 0 2-1 3 0 2 1 3 0"/></svg>);
  if (name === 'onshore') return (<svg {...common}><path d="M12 22V10"/><path d="m12 10 5-4"/><path d="m12 10-5-4"/><path d="m12 10 0-7"/><path d="M5 22h14"/></svg>);
  if (name === 'solar') return (<svg {...common}><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>);
  if (name === 'substation') return (<svg {...common}><rect x="3" y="9" width="18" height="12" rx="1"/><path d="M7 9V5M17 9V5M7 5h10"/><path d="m12 12-2 3h4l-2 3"/></svg>);
  if (name === 'storage') return (<svg {...common}><rect x="3" y="8" width="16" height="10" rx="2"/><path d="M21 11v4"/><path d="m10 10-2 3h3l-2 3"/></svg>);
  if (name === 'grid') return (<svg {...common}><circle cx="12" cy="5" r="2"/><circle cx="5" cy="19" r="2"/><circle cx="19" cy="19" r="2"/><path d="M12 7v3m0 0-5 7m5-7 5 7"/></svg>);
  if (name === 'hydrogen') return (<svg {...common}><path d="m13 2-3 7h4l-3 7"/><path d="M5 22V11"/><path d="M19 22V11"/><path d="M5 11h14"/></svg>);
  return null;
};

const ServiceTiles = () => (
  <section className="section" id="services" data-screen-label="Services">
    <div className="container">
      <p className="eyebrow">What we do</p>
      <h2 className="h-section">Seven focus areas, one network.</h2>
      <p className="lede">Our consultants are embedded with developers, owners and operators across the renewables landscape. Wherever you need us — we are here.</p>
      <div className="tiles">
        {[
          {k:'substation', t:'(Offshore) AC & DC substations', d:'Owners engineering, electrical AC/DC and HSE for offshore and onshore high-voltage substations.'},
          {k:'offshore', t:'Offshore wind', d:'Pre-FID development through commissioning, embedded with project teams across the North Sea, Baltic and beyond.'},
          {k:'onshore', t:'Onshore wind', d:'Engineering and QHSE expertise on greenfield builds, repowering and grid-connection programmes.'},
          {k:'grid', t:'Grid operations', d:'Support for system operators across connection, commissioning and operational phases.'},
          {k:'storage', t:'Energy storage (BESS)', d:'Battery energy storage feasibility, process & fire safety, and project execution support.'},
          {k:'hydrogen', t:'Hydrogen', d:'Green-hydrogen production and storage projects — feasibility, permits and technical reviews.'},
          {k:'solar', t:'Solar', d:'Utility-scale PV due diligence, EPC owner support and technical advisory on hybrid sites.'},
        ].map(s => (
          <article key={s.k} className="tile">
            <div className="ic"><SectorIcon name={s.k}/></div>
            <h3>{s.t}</h3>
            <p>{s.d}</p>
            <span className="more">Learn more →</span>
          </article>
        ))}
      </div>
    </div>
  </section>
);

const MissionStatement = () => (
  <section className="section section-soft" id="about" data-screen-label="Mission">
    <div className="container mission">
      <p className="eyebrow">Our mission</p>
      <h2 className="motto">Strength <em>by</em> Knowledge</h2>
      <p className="lede" style={{margin:'24px auto 0'}}>We came together with a common goal — to share the knowledge and expertise our network has built across the renewable energy industry. Reliable, honest partnerships, with the long-term view to deliver future value.</p>
    </div>
  </section>
);

const InsightGrid = () => (
  <section className="section" id="insights" data-screen-label="Insights">
    <div className="container">
      <div style={{display:'flex', alignItems:'flex-end', justifyContent:'space-between', flexWrap:'wrap', gap:24}}>
        <div>
          <p className="eyebrow">Insights &amp; projects</p>
          <h2 className="h-section">From the field.</h2>
        </div>
        <a href="#all" className="btn btn-ghost">All insights →</a>
      </div>
      <div className="grid-3">
        <article className="insight">
          <div className="img" style={{backgroundImage:'url(../../assets/imagery/turbine-fog.png)'}}></div>
          <div className="body-pad">
            <span className="tag">Insight · Offshore wind</span>
            <h4>Why inter-array cable monitoring is the next big QHSE story</h4>
            <p>A short read on what we're seeing across the North Sea fleet — and what owners can do before warranties expire.</p>
            <span className="meta">4 min · March 2026</span>
          </div>
        </article>
        <article className="insight">
          <div className="img" style={{backgroundImage:'url(../../assets/imagery/offshore-worker.png)'}}></div>
          <div className="body-pad">
            <span className="tag">Project</span>
            <h4>Hornsea Three — pre-construction QHSE support</h4>
            <p>Embedded with the developer for 18 months, across permits, procurement and HSE-by-design reviews.</p>
            <span className="meta">Case study</span>
          </div>
        </article>
        <article className="insight">
          <div className="img" style={{background:'var(--esp-blue)', display:'flex', alignItems:'center', justifyContent:'center', color:'var(--esp-green)', fontFamily:'var(--font-heading)', fontWeight:500, fontStyle:'italic', letterSpacing:'0.12em', fontSize:18}}>'WE ARE HERE'</div>
          <div className="body-pad">
            <span className="tag">Network</span>
            <h4>Meet our team — the experts behind ESP Renewables</h4>
            <p>A growing network of consultants across wind, solar, substations, storage and hydrogen. Here's who we are.</p>
            <span className="meta">News · Apr 2026</span>
          </div>
        </article>
      </div>
    </div>
  </section>
);

const JoinCta = () => (
  <section className="section section-blue join" id="join" data-screen-label="Join">
    <div className="shape" aria-hidden="true"></div>
    <div className="shape2" aria-hidden="true"></div>
    <div className="container">
      <div>
        <p className="we">'WE ARE HERE'</p>
        <h2 className="h-section">Become part of the network.</h2>
        <p className="lede">We're always looking for consultants with experience across renewables. Reliable, honest partnerships, on the journey to net-zero.</p>
        <div style={{display:'flex', gap:14, marginTop:28, flexWrap:'wrap'}}>
          <a href="#apply" className="btn btn-accent">Apply to join</a>
          <a href="#talk" className="btn" style={{background:'transparent', color:'white', border:'1px solid rgba(255,255,255,0.5)'}}>Talk to us first</a>
        </div>
      </div>
      <div className="stats">
        <div className="stat"><span className="n">15+</span><span className="l">Years' experience</span></div>
        <div className="stat"><span className="n">7</span><span className="l">Focus areas</span></div>
      </div>
    </div>
  </section>
);

const ContactStrip = () => (
  <section className="contact" id="contact" data-screen-label="Contact">
    <div className="container">
      <div>
        <h5>Office</h5>
        <p className="lead">Rotterdam<br/>The Netherlands</p>
      </div>
      <div>
        <h5>Get in touch</h5>
        <p className="lead"><a href="mailto:hello@esprenewables.com">hello@esprenewables.com</a></p>
        <p className="body" style={{margin:'8px 0 0'}}>For project work and partnership enquiries.</p>
      </div>
      <div>
        <h5>Follow</h5>
        <p className="lead"><a href="https://www.linkedin.com/company/esp-renewables/">LinkedIn →</a></p>
        <p className="body" style={{margin:'8px 0 0'}}>Up-to-date news, project updates and openings.</p>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="site-footer">
    <div className="container">
      <div className="row">
        <img src="../../assets/logos/logo-esp-green-transparent.png" alt="ESP Renewables" />
        <div className="links">
          <a href="#privacy">Privacy</a>
          <a href="#cookies">Cookies</a>
          <a href="#terms">Terms</a>
          <a href="https://www.linkedin.com/company/esp-renewables/">LinkedIn</a>
        </div>
        <span className="small">© ESP Renewables · Strength by Knowledge</span>
      </div>
    </div>
  </footer>
);

Object.assign(window, { Header, Hero, ServiceTiles, MissionStatement, InsightGrid, JoinCta, ContactStrip, Footer });

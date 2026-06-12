/* @ds-bundle: {"format":3,"namespace":"ESPRenewablesDesignSystem_5e5d1a","components":[],"sourceHashes":{"ui_kits/marketing-site/components.jsx":"b8f5ecfcea24"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.ESPRenewablesDesignSystem_5e5d1a = window.ESPRenewablesDesignSystem_5e5d1a || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// ui_kits/marketing-site/components.jsx
try { (() => {
// Marketing site components — single file, all components, all assigned to window.
// Loads after React in index.html.

const Header = () => /*#__PURE__*/React.createElement("header", {
  className: "site-header"
}, /*#__PURE__*/React.createElement("div", {
  className: "container"
}, /*#__PURE__*/React.createElement("div", {
  className: "row"
}, /*#__PURE__*/React.createElement("a", {
  href: "#home",
  className: "logo",
  style: {
    borderBottom: 'none'
  }
}, /*#__PURE__*/React.createElement("img", {
  src: "../../assets/logos/logo-esp-blue-to-green-transparent.png",
  alt: "ESP Renewables"
})), /*#__PURE__*/React.createElement("nav", null, /*#__PURE__*/React.createElement("a", {
  href: "#about",
  className: "active"
}, "About"), /*#__PURE__*/React.createElement("a", {
  href: "#services"
}, "Services"), /*#__PURE__*/React.createElement("a", {
  href: "#consultants"
}, "Consultants"), /*#__PURE__*/React.createElement("a", {
  href: "#insights"
}, "Insights"), /*#__PURE__*/React.createElement("a", {
  href: "#contact"
}, "Contact")), /*#__PURE__*/React.createElement("a", {
  href: "#join",
  className: "btn btn-primary"
}, "Join the network ", /*#__PURE__*/React.createElement("span", {
  "aria-hidden": "true"
}, "\u2192")))));
const Hero = () => /*#__PURE__*/React.createElement("section", {
  className: "hero",
  "data-screen-label": "Hero"
}, /*#__PURE__*/React.createElement("div", {
  className: "photo",
  "aria-hidden": "true"
}), /*#__PURE__*/React.createElement("div", {
  className: "circle",
  "aria-hidden": "true"
}), /*#__PURE__*/React.createElement("div", {
  className: "container"
}, /*#__PURE__*/React.createElement("p", {
  className: "eyebrow",
  style: {
    color: 'var(--esp-green)'
  }
}, "STRENGTH BY KNOWLEDGE"), /*#__PURE__*/React.createElement("h1", {
  className: "h-display"
}, "Adding value to the", /*#__PURE__*/React.createElement("br", null), "renewable energy", /*#__PURE__*/React.createElement("br", null), "transition."), /*#__PURE__*/React.createElement("p", {
  className: "lede"
}, "Building a trusting network of consultants with experience across substations, offshore & onshore wind, grid operations, energy storage, hydrogen and solar \u2014 on the journey to net-zero."), /*#__PURE__*/React.createElement("div", {
  className: "ctas"
}, /*#__PURE__*/React.createElement("a", {
  href: "#services",
  className: "btn btn-accent"
}, "Explore our services"), /*#__PURE__*/React.createElement("a", {
  href: "#about",
  className: "btn btn-on-blue",
  style: {
    background: 'transparent',
    color: 'white',
    border: '1px solid rgba(255,255,255,0.4)'
  }
}, "Meet the team"))), /*#__PURE__*/React.createElement("div", {
  className: "we-are-here"
}, "'WE ARE HERE'"));
const SectorIcon = ({
  name
}) => {
  const common = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  };
  if (name === 'offshore') return /*#__PURE__*/React.createElement("svg", common, /*#__PURE__*/React.createElement("path", {
    d: "M2 20h20"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12 20V8"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m12 8 4-3"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m12 8-4-3"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m12 8 0-5"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M3 16c1-1 2-1 3 0s2 1 3 0 2-1 3 0 2 1 3 0 2-1 3 0 2 1 3 0"
  }));
  if (name === 'onshore') return /*#__PURE__*/React.createElement("svg", common, /*#__PURE__*/React.createElement("path", {
    d: "M12 22V10"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m12 10 5-4"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m12 10-5-4"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m12 10 0-7"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M5 22h14"
  }));
  if (name === 'solar') return /*#__PURE__*/React.createElement("svg", common, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "4"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"
  }));
  if (name === 'substation') return /*#__PURE__*/React.createElement("svg", common, /*#__PURE__*/React.createElement("rect", {
    x: "3",
    y: "9",
    width: "18",
    height: "12",
    rx: "1"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M7 9V5M17 9V5M7 5h10"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m12 12-2 3h4l-2 3"
  }));
  if (name === 'storage') return /*#__PURE__*/React.createElement("svg", common, /*#__PURE__*/React.createElement("rect", {
    x: "3",
    y: "8",
    width: "16",
    height: "10",
    rx: "2"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M21 11v4"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m10 10-2 3h3l-2 3"
  }));
  if (name === 'grid') return /*#__PURE__*/React.createElement("svg", common, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "5",
    r: "2"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "5",
    cy: "19",
    r: "2"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "19",
    cy: "19",
    r: "2"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12 7v3m0 0-5 7m5-7 5 7"
  }));
  if (name === 'hydrogen') return /*#__PURE__*/React.createElement("svg", common, /*#__PURE__*/React.createElement("path", {
    d: "m13 2-3 7h4l-3 7"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M5 22V11"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M19 22V11"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M5 11h14"
  }));
  return null;
};
const ServiceTiles = () => /*#__PURE__*/React.createElement("section", {
  className: "section",
  id: "services",
  "data-screen-label": "Services"
}, /*#__PURE__*/React.createElement("div", {
  className: "container"
}, /*#__PURE__*/React.createElement("p", {
  className: "eyebrow"
}, "What we do"), /*#__PURE__*/React.createElement("h2", {
  className: "h-section"
}, "Seven focus areas, one network."), /*#__PURE__*/React.createElement("p", {
  className: "lede"
}, "Our consultants are embedded with developers, owners and operators across the renewables landscape. Wherever you need us \u2014 we are here."), /*#__PURE__*/React.createElement("div", {
  className: "tiles"
}, [{
  k: 'substation',
  t: '(Offshore) AC & DC substations',
  d: 'Owners engineering, electrical AC/DC and HSE for offshore and onshore high-voltage substations.'
}, {
  k: 'offshore',
  t: 'Offshore wind',
  d: 'Pre-FID development through commissioning, embedded with project teams across the North Sea, Baltic and beyond.'
}, {
  k: 'onshore',
  t: 'Onshore wind',
  d: 'Engineering and QHSE expertise on greenfield builds, repowering and grid-connection programmes.'
}, {
  k: 'grid',
  t: 'Grid operations',
  d: 'Support for system operators across connection, commissioning and operational phases.'
}, {
  k: 'storage',
  t: 'Energy storage (BESS)',
  d: 'Battery energy storage feasibility, process & fire safety, and project execution support.'
}, {
  k: 'hydrogen',
  t: 'Hydrogen',
  d: 'Green-hydrogen production and storage projects — feasibility, permits and technical reviews.'
}, {
  k: 'solar',
  t: 'Solar',
  d: 'Utility-scale PV due diligence, EPC owner support and technical advisory on hybrid sites.'
}].map(s => /*#__PURE__*/React.createElement("article", {
  key: s.k,
  className: "tile"
}, /*#__PURE__*/React.createElement("div", {
  className: "ic"
}, /*#__PURE__*/React.createElement(SectorIcon, {
  name: s.k
})), /*#__PURE__*/React.createElement("h3", null, s.t), /*#__PURE__*/React.createElement("p", null, s.d), /*#__PURE__*/React.createElement("span", {
  className: "more"
}, "Learn more \u2192"))))));
const MissionStatement = () => /*#__PURE__*/React.createElement("section", {
  className: "section section-soft",
  id: "about",
  "data-screen-label": "Mission"
}, /*#__PURE__*/React.createElement("div", {
  className: "container mission"
}, /*#__PURE__*/React.createElement("p", {
  className: "eyebrow"
}, "Our mission"), /*#__PURE__*/React.createElement("h2", {
  className: "motto"
}, "Strength ", /*#__PURE__*/React.createElement("em", null, "by"), " Knowledge"), /*#__PURE__*/React.createElement("p", {
  className: "lede",
  style: {
    margin: '24px auto 0'
  }
}, "We came together with a common goal \u2014 to share the knowledge and expertise our network has built across the renewable energy industry. Reliable, honest partnerships, with the long-term view to deliver future value.")));
const InsightGrid = () => /*#__PURE__*/React.createElement("section", {
  className: "section",
  id: "insights",
  "data-screen-label": "Insights"
}, /*#__PURE__*/React.createElement("div", {
  className: "container"
}, /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'flex',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 24
  }
}, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("p", {
  className: "eyebrow"
}, "Insights & projects"), /*#__PURE__*/React.createElement("h2", {
  className: "h-section"
}, "From the field.")), /*#__PURE__*/React.createElement("a", {
  href: "#all",
  className: "btn btn-ghost"
}, "All insights \u2192")), /*#__PURE__*/React.createElement("div", {
  className: "grid-3"
}, /*#__PURE__*/React.createElement("article", {
  className: "insight"
}, /*#__PURE__*/React.createElement("div", {
  className: "img",
  style: {
    backgroundImage: 'url(../../assets/imagery/turbine-fog.png)'
  }
}), /*#__PURE__*/React.createElement("div", {
  className: "body-pad"
}, /*#__PURE__*/React.createElement("span", {
  className: "tag"
}, "Insight \xB7 Offshore wind"), /*#__PURE__*/React.createElement("h4", null, "Why inter-array cable monitoring is the next big QHSE story"), /*#__PURE__*/React.createElement("p", null, "A short read on what we're seeing across the North Sea fleet \u2014 and what owners can do before warranties expire."), /*#__PURE__*/React.createElement("span", {
  className: "meta"
}, "4 min \xB7 March 2026"))), /*#__PURE__*/React.createElement("article", {
  className: "insight"
}, /*#__PURE__*/React.createElement("div", {
  className: "img",
  style: {
    backgroundImage: 'url(../../assets/imagery/offshore-worker.png)'
  }
}), /*#__PURE__*/React.createElement("div", {
  className: "body-pad"
}, /*#__PURE__*/React.createElement("span", {
  className: "tag"
}, "Project"), /*#__PURE__*/React.createElement("h4", null, "Hornsea Three \u2014 pre-construction QHSE support"), /*#__PURE__*/React.createElement("p", null, "Embedded with the developer for 18 months, across permits, procurement and HSE-by-design reviews."), /*#__PURE__*/React.createElement("span", {
  className: "meta"
}, "Case study"))), /*#__PURE__*/React.createElement("article", {
  className: "insight"
}, /*#__PURE__*/React.createElement("div", {
  className: "img",
  style: {
    background: 'var(--esp-blue)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'var(--esp-green)',
    fontFamily: 'var(--font-heading)',
    fontWeight: 500,
    fontStyle: 'italic',
    letterSpacing: '0.12em',
    fontSize: 18
  }
}, "'WE ARE HERE'"), /*#__PURE__*/React.createElement("div", {
  className: "body-pad"
}, /*#__PURE__*/React.createElement("span", {
  className: "tag"
}, "Network"), /*#__PURE__*/React.createElement("h4", null, "Meet our team \u2014 the experts behind ESP Renewables"), /*#__PURE__*/React.createElement("p", null, "A growing network of consultants across wind, solar, substations, storage and hydrogen. Here's who we are."), /*#__PURE__*/React.createElement("span", {
  className: "meta"
}, "News \xB7 Apr 2026"))))));
const JoinCta = () => /*#__PURE__*/React.createElement("section", {
  className: "section section-blue join",
  id: "join",
  "data-screen-label": "Join"
}, /*#__PURE__*/React.createElement("div", {
  className: "shape",
  "aria-hidden": "true"
}), /*#__PURE__*/React.createElement("div", {
  className: "shape2",
  "aria-hidden": "true"
}), /*#__PURE__*/React.createElement("div", {
  className: "container"
}, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("p", {
  className: "we"
}, "'WE ARE HERE'"), /*#__PURE__*/React.createElement("h2", {
  className: "h-section"
}, "Become part of the network."), /*#__PURE__*/React.createElement("p", {
  className: "lede"
}, "We're always looking for consultants with experience across renewables. Reliable, honest partnerships, on the journey to net-zero."), /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'flex',
    gap: 14,
    marginTop: 28,
    flexWrap: 'wrap'
  }
}, /*#__PURE__*/React.createElement("a", {
  href: "#apply",
  className: "btn btn-accent"
}, "Apply to join"), /*#__PURE__*/React.createElement("a", {
  href: "#talk",
  className: "btn",
  style: {
    background: 'transparent',
    color: 'white',
    border: '1px solid rgba(255,255,255,0.5)'
  }
}, "Talk to us first"))), /*#__PURE__*/React.createElement("div", {
  className: "stats"
}, /*#__PURE__*/React.createElement("div", {
  className: "stat"
}, /*#__PURE__*/React.createElement("span", {
  className: "n"
}, "15+"), /*#__PURE__*/React.createElement("span", {
  className: "l"
}, "Years' experience")), /*#__PURE__*/React.createElement("div", {
  className: "stat"
}, /*#__PURE__*/React.createElement("span", {
  className: "n"
}, "7"), /*#__PURE__*/React.createElement("span", {
  className: "l"
}, "Focus areas")))));
const ContactStrip = () => /*#__PURE__*/React.createElement("section", {
  className: "contact",
  id: "contact",
  "data-screen-label": "Contact"
}, /*#__PURE__*/React.createElement("div", {
  className: "container"
}, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h5", null, "Office"), /*#__PURE__*/React.createElement("p", {
  className: "lead"
}, "Rotterdam", /*#__PURE__*/React.createElement("br", null), "The Netherlands")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h5", null, "Get in touch"), /*#__PURE__*/React.createElement("p", {
  className: "lead"
}, /*#__PURE__*/React.createElement("a", {
  href: "mailto:hello@esprenewables.com"
}, "hello@esprenewables.com")), /*#__PURE__*/React.createElement("p", {
  className: "body",
  style: {
    margin: '8px 0 0'
  }
}, "For project work and partnership enquiries.")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h5", null, "Follow"), /*#__PURE__*/React.createElement("p", {
  className: "lead"
}, /*#__PURE__*/React.createElement("a", {
  href: "https://www.linkedin.com/company/esp-renewables/"
}, "LinkedIn \u2192")), /*#__PURE__*/React.createElement("p", {
  className: "body",
  style: {
    margin: '8px 0 0'
  }
}, "Up-to-date news, project updates and openings."))));
const Footer = () => /*#__PURE__*/React.createElement("footer", {
  className: "site-footer"
}, /*#__PURE__*/React.createElement("div", {
  className: "container"
}, /*#__PURE__*/React.createElement("div", {
  className: "row"
}, /*#__PURE__*/React.createElement("img", {
  src: "../../assets/logos/logo-esp-green-transparent.png",
  alt: "ESP Renewables"
}), /*#__PURE__*/React.createElement("div", {
  className: "links"
}, /*#__PURE__*/React.createElement("a", {
  href: "#privacy"
}, "Privacy"), /*#__PURE__*/React.createElement("a", {
  href: "#cookies"
}, "Cookies"), /*#__PURE__*/React.createElement("a", {
  href: "#terms"
}, "Terms"), /*#__PURE__*/React.createElement("a", {
  href: "https://www.linkedin.com/company/esp-renewables/"
}, "LinkedIn")), /*#__PURE__*/React.createElement("span", {
  className: "small"
}, "\xA9 ESP Renewables \xB7 Strength by Knowledge"))));
Object.assign(window, {
  Header,
  Hero,
  ServiceTiles,
  MissionStatement,
  InsightGrid,
  JoinCta,
  ContactStrip,
  Footer
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing-site/components.jsx", error: String((e && e.message) || e) }); }

})();

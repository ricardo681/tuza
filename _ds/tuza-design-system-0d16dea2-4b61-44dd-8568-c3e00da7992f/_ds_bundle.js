/* @ds-bundle: {"format":3,"namespace":"TUZADesignSystem_0d16de","components":[{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Card","sourcePath":"components/core/Card.jsx"},{"name":"Input","sourcePath":"components/core/Input.jsx"},{"name":"Logo","sourcePath":"components/core/Logo.jsx"},{"name":"PillButton","sourcePath":"components/core/PillButton.jsx"},{"name":"SectionTitle","sourcePath":"components/core/SectionTitle.jsx"},{"name":"TList","sourcePath":"components/core/TList.jsx"},{"name":"TuzaMark","sourcePath":"components/core/TuzaMark.jsx"}],"sourceHashes":{"components/core/Button.jsx":"733ec219aec7","components/core/Card.jsx":"f65df2fcdd59","components/core/Input.jsx":"740ef0f3078c","components/core/Logo.jsx":"df5f8a3e63e8","components/core/PillButton.jsx":"4dd7c6885b99","components/core/SectionTitle.jsx":"32056002f72a","components/core/TList.jsx":"88ae25a5b65c","components/core/TuzaMark.jsx":"67774d001adc","ui_kits/website/chrome.jsx":"768c2664e8b5","ui_kits/website/sections-brand.jsx":"78e9eae037c5","ui_kits/website/sections-shop.jsx":"0015e96a4e04"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.TUZADesignSystem_0d16de = window.TUZADesignSystem_0d16de || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * TUZA solid button. Primary = purple fill + yellow display-type label
 * (the site's "COMPRE AGORA"). Light = white fill + black body-type label
 * (form submits, utility actions).
 */
function Button({
  variant = "primary",
  size = "md",
  children,
  style,
  ...rest
}) {
  const sizes = {
    sm: {
      padding: "8px 18px",
      fontSize: 14
    },
    md: {
      padding: "12px 28px",
      fontSize: 17
    },
    lg: {
      padding: "16px 40px",
      fontSize: 20
    }
  };
  const isPrimary = variant === "primary";
  const base = {
    display: "inline-block",
    border: "none",
    cursor: "pointer",
    borderRadius: "var(--radius-sm)",
    fontFamily: isPrimary ? "var(--font-display)" : "var(--font-body)",
    fontWeight: isPrimary ? 700 : 500,
    textTransform: isPrimary ? "uppercase" : "none",
    letterSpacing: isPrimary ? "0.04em" : "0",
    background: isPrimary ? "var(--action-primary-bg)" : "var(--tuza-white)",
    color: isPrimary ? "var(--action-primary-fg)" : "var(--tuza-black)",
    transition: "filter var(--duration-fast) var(--ease-out)",
    ...sizes[size],
    ...style
  };
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    style: base,
    onMouseEnter: e => {
      e.currentTarget.style.filter = "brightness(1.18)";
    },
    onMouseLeave: e => {
      e.currentTarget.style.filter = "none";
    },
    onMouseDown: e => {
      e.currentTarget.style.filter = "brightness(0.9)";
    },
    onMouseUp: e => {
      e.currentTarget.style.filter = "brightness(1.18)";
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const SURFACES = {
  outline: {
    background: "transparent",
    border: "1px solid var(--tuza-black)",
    color: "var(--tuza-black)"
  },
  offwhite: {
    background: "var(--tuza-offwhite)",
    border: "none",
    color: "var(--tuza-black)"
  },
  nude: {
    background: "var(--tuza-nude)",
    border: "none",
    color: "var(--tuza-black)"
  },
  dark: {
    background: "var(--tuza-black)",
    border: "none",
    color: "var(--tuza-nude)"
  },
  purple: {
    background: "var(--tuza-purple)",
    border: "none",
    color: "var(--tuza-white)"
  }
};

/**
 * TUZA card surface. Rounded 12–20px, flat — never any drop shadow.
 * outline = 1px black outline on nude sections (valores chips);
 * offwhite = filled card on nude; nude = filled card on white;
 * dark = black strip/panel; purple = accent panel (blog).
 */
function Card({
  variant = "offwhite",
  radius = "lg",
  padding = "var(--space-6)",
  children,
  style,
  ...rest
}) {
  const radii = {
    md: "var(--radius-md)",
    lg: "var(--radius-lg)"
  };
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      borderRadius: radii[radius] || radius,
      padding,
      boxSizing: "border-box",
      ...SURFACES[variant],
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Card.jsx", error: String((e && e.message) || e) }); }

// components/core/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * TUZA form field for dark panels — near-black fill, 1px slate border,
 * light placeholder. Set multiline for a textarea.
 */
function Input({
  multiline = false,
  style,
  ...rest
}) {
  const base = {
    width: "100%",
    boxSizing: "border-box",
    background: "var(--tuza-input-bg)",
    border: "1px solid var(--tuza-input-border)",
    borderRadius: "var(--radius-sm)",
    color: "var(--tuza-offwhite)",
    fontFamily: "var(--font-body)",
    fontSize: 15,
    padding: "14px 16px",
    outline: "none",
    transition: "border-color var(--duration-fast) var(--ease-out)",
    resize: "vertical",
    ...style
  };
  const focus = e => {
    e.currentTarget.style.borderColor = "var(--tuza-nude)";
  };
  const blur = e => {
    e.currentTarget.style.borderColor = "var(--tuza-input-border)";
  };
  return multiline ? /*#__PURE__*/React.createElement("textarea", _extends({
    style: {
      ...base,
      minHeight: 120
    },
    onFocus: focus,
    onBlur: blur
  }, rest)) : /*#__PURE__*/React.createElement("input", _extends({
    style: base,
    onFocus: focus,
    onBlur: blur
  }, rest));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Input.jsx", error: String((e && e.message) || e) }); }

// components/core/Logo.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * TUZA wordmark image. Renders the official "tuza." PNG in one of the six
 * brand colors. `base` is the relative path from the consuming page to the
 * design-system root (where assets/ lives).
 */
function Logo({
  color = "nude",
  height = 28,
  base = "../..",
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("img", _extends({
    src: `${base}/assets/logos/tuza-wordmark-${color}.png`,
    alt: "tuza.",
    style: {
      height,
      width: "auto",
      display: "block",
      ...style
    }
  }, rest));
}
Object.assign(__ds_scope, { Logo });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Logo.jsx", error: String((e && e.message) || e) }); }

// components/core/PillButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const PILL_COLORS = {
  yellow: "var(--tuza-yellow)",
  red: "var(--tuza-red)",
  green: "var(--tuza-green)",
  black: "var(--tuza-black)",
  nude: "var(--tuza-nude)",
  purple: "var(--tuza-purple)"
};

/**
 * TUZA outline pill button — 1px colored border + same-color label,
 * transparent fill. The site's PRODUTOS / QUEM SOMOS / ONDE COMPRAR row.
 * Hover fills with the color and flips the label dark/light.
 */
function PillButton({
  color = "yellow",
  size = "md",
  children,
  style,
  ...rest
}) {
  const c = PILL_COLORS[color] || color;
  const flipTo = color === "yellow" || color === "nude" ? "var(--tuza-black)" : "var(--tuza-nude)";
  const sizes = {
    sm: {
      padding: "7px 18px",
      fontSize: 13
    },
    md: {
      padding: "10px 30px",
      fontSize: 15
    },
    lg: {
      padding: "13px 40px",
      fontSize: 18
    }
  };
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    style: {
      display: "inline-block",
      background: "transparent",
      border: `1px solid ${c}`,
      color: c,
      borderRadius: "var(--radius-sm)",
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      textTransform: "uppercase",
      letterSpacing: "0.05em",
      cursor: "pointer",
      transition: "background var(--duration-base) var(--ease-out), color var(--duration-base) var(--ease-out)",
      ...sizes[size],
      ...style
    },
    onMouseEnter: e => {
      e.currentTarget.style.background = c;
      e.currentTarget.style.color = flipTo;
    },
    onMouseLeave: e => {
      e.currentTarget.style.background = "transparent";
      e.currentTarget.style.color = c;
    }
  }, rest), children);
}
Object.assign(__ds_scope, { PillButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/PillButton.jsx", error: String((e && e.message) || e) }); }

// components/core/SectionTitle.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * TUZA section heading — optional colored eyebrow (small display caps)
 * over a big stacked display title. Headlines always end with a period
 * (the author is responsible for the copy; this component won't add one).
 */
function SectionTitle({
  eyebrow,
  eyebrowColor = "var(--tuza-purple)",
  children,
  size = "var(--text-h1)",
  color = "inherit",
  align = "left",
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("header", _extends({
    style: {
      textAlign: align,
      ...style
    }
  }, rest), eyebrow ? /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      textTransform: "uppercase",
      letterSpacing: "0.05em",
      fontSize: "var(--text-label)",
      color: eyebrowColor,
      marginBottom: 4
    }
  }, eyebrow) : null, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: "var(--display-weight)",
      textTransform: "uppercase",
      lineHeight: "var(--display-leading)",
      letterSpacing: "var(--display-tracking)",
      fontSize: size,
      color,
      margin: 0
    }
  }, children));
}
Object.assign(__ds_scope, { SectionTitle });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/SectionTitle.jsx", error: String((e && e.message) || e) }); }

// components/core/TuzaMark.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * TUZA "t." reduced mark, inline SVG (path from official asset),
 * colored via CSS `color` / the color prop.
 */
function TuzaMark({
  size = 32,
  color = "currentColor",
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("svg", _extends({
    viewBox: "0 0 260.57 241.8",
    width: size,
    height: size * (241.8 / 260.57),
    style: {
      display: "inline-block",
      verticalAlign: "middle",
      color,
      ...style
    },
    "aria-label": "tuza t. mark"
  }, rest), /*#__PURE__*/React.createElement("path", {
    fill: "currentColor",
    d: "M157.15 234.44C146.85 237.02 125.87 240.33 97.53 240.33 38.28 240.33 21.71 206.84 21.71 147.58L21.71 111.14 4.05 111.14C1.84 111.14 0.37 109.67 0.37 107.46L0 42.32C0 40.11 1.47 38.64 3.68 38.64L19.87 38.64 19.87 3.68C19.87 1.47 21.34 0 23.55 0L123.29 0C125.5 0 126.97 1.47 126.97 3.68L126.97 38.64 156.04 38.64C158.25 38.64 159.72 40.11 159.72 42.32L159.72 107.46C159.72 109.67 158.25 111.14 156.04 111.14L126.23 111.14 126.23 147.58C126.23 165.61 136.53 164.88 138.01 164.88L156.04 164.88C158.25 164.88 159.72 166.35 159.72 168.56L159.72 231.13C159.72 232.6 158.62 234.07 157.14 234.44Z"
  }), /*#__PURE__*/React.createElement("path", {
    fill: "currentColor",
    d: "M175.19 197.27C175.19 161.57 185.86 152.74 216.04 152.74 249.53 152.74 260.57 161.57 260.57 197.27 260.57 235.55 249.53 241.8 216.04 241.8 185.86 241.8 175.19 234.44 175.19 197.27Z"
  }));
}
Object.assign(__ds_scope, { TuzaMark });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/TuzaMark.jsx", error: String((e && e.message) || e) }); }

// components/core/TList.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * TUZA bullet list — each item led by the "t." mark, as in the site's
 * "Como comprar" card. Items can be strings or {title, text}.
 */
function TList({
  items = [],
  color = "var(--tuza-black)",
  gap = 14,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: "flex",
      flexDirection: "column",
      gap,
      ...style
    }
  }, rest), items.map((item, i) => {
    const obj = typeof item === "string" ? {
      text: item
    } : item;
    return /*#__PURE__*/React.createElement("div", {
      key: i,
      style: {
        display: "flex",
        gap: 12,
        alignItems: "baseline"
      }
    }, /*#__PURE__*/React.createElement(__ds_scope.TuzaMark, {
      size: 14,
      color: color,
      style: {
        flex: "none",
        transform: "translateY(1px)"
      }
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: "var(--font-body)",
        fontSize: 15,
        lineHeight: 1.5
      }
    }, obj.title ? /*#__PURE__*/React.createElement("b", null, obj.title, " ") : null, obj.text));
  }));
}
Object.assign(__ds_scope, { TList });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/TList.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/chrome.jsx
try { (() => {
// TUZA website kit — Header, Hero, Footer
// (components are read from the DS namespace lazily, inside each render)

function LineIcon({
  name,
  size = 18
}) {
  // Lucide outline icons via inline path (search / cart / menu / socials)
  const paths = {
    search: /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("circle", {
      cx: "11",
      cy: "11",
      r: "8"
    }), /*#__PURE__*/React.createElement("path", {
      d: "m21 21-4.3-4.3"
    })),
    cart: /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("circle", {
      cx: "8",
      cy: "21",
      r: "1"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "19",
      cy: "21",
      r: "1"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"
    })),
    menu: /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("line", {
      x1: "4",
      x2: "20",
      y1: "6",
      y2: "6"
    }), /*#__PURE__*/React.createElement("line", {
      x1: "4",
      x2: "20",
      y1: "12",
      y2: "12"
    }), /*#__PURE__*/React.createElement("line", {
      x1: "4",
      x2: "14",
      y1: "18",
      y2: "18"
    })),
    facebook: /*#__PURE__*/React.createElement("path", {
      d: "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"
    }),
    twitter: /*#__PURE__*/React.createElement("path", {
      d: "M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"
    }),
    instagram: /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("rect", {
      width: "20",
      height: "20",
      x: "2",
      y: "2",
      rx: "5",
      ry: "5"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"
    }), /*#__PURE__*/React.createElement("line", {
      x1: "17.5",
      x2: "17.51",
      y1: "6.5",
      y2: "6.5"
    }))
  };
  return /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    style: {
      display: "block"
    }
  }, paths[name]);
}
function Header() {
  const {
    Logo
  } = window.TUZADesignSystem_0d16de;
  const links = ["QUEM SOMOS", "MANIFESTO", "LOJA", "BLOG", "QUERO VENDER PRODUTOS"];
  const targets = {
    "QUEM SOMOS": "#quem-somos",
    "MANIFESTO": "#manifesto",
    "LOJA": "#loja",
    "BLOG": "#blog",
    "QUERO VENDER PRODUTOS": "#quero-vender"
  };
  return /*#__PURE__*/React.createElement("header", {
    style: {
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      zIndex: 5,
      display: "flex",
      alignItems: "center",
      gap: 28,
      padding: "26px 56px",
      color: "var(--tuza-nude)"
    }
  }, /*#__PURE__*/React.createElement(Logo, {
    color: "nude",
    height: 24,
    base: "../.."
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 22,
      alignItems: "center",
      opacity: 0.9
    }
  }, /*#__PURE__*/React.createElement(LineIcon, {
    name: "search"
  }), /*#__PURE__*/React.createElement(LineIcon, {
    name: "cart"
  }), /*#__PURE__*/React.createElement(LineIcon, {
    name: "menu"
  })), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: "flex",
      gap: 24
    }
  }, links.map(l => /*#__PURE__*/React.createElement("a", {
    key: l,
    href: targets[l],
    style: {
      color: "var(--tuza-nude)",
      textDecoration: "none",
      fontFamily: "var(--font-body)",
      fontSize: 12,
      fontWeight: 600,
      letterSpacing: "0.04em"
    },
    onMouseEnter: e => {
      e.currentTarget.style.color = "var(--tuza-yellow)";
    },
    onMouseLeave: e => {
      e.currentTarget.style.color = "var(--tuza-nude)";
    }
  }, l))));
}
const HERO_SLIDES = [{
  title: /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--tuza-nude)"
    }
  }, "Enrola"), " que ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--tuza-red)"
    }
  }, "Desenrola.")),
  sub: "Liberdade, autenticidade e comunidade em cada experiência."
}, {
  title: /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--tuza-nude)"
    }
  }, "TUZA"), " \xE9 um jeito de ser."),
  sub: "Liberdade, autenticidade e comunidade em cada experiência."
}];
function Hero() {
  const {
    PillButton
  } = window.TUZADesignSystem_0d16de;
  const [slide, setSlide] = React.useState(0);
  const s = HERO_SLIDES[slide];
  return /*#__PURE__*/React.createElement("section", {
    style: {
      position: "relative",
      height: 680,
      background: "radial-gradient(120% 90% at 50% 10%, #3a2c20 0%, #17110c 55%, #000 100%)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      display: "flex",
      alignItems: "flex-end",
      justifyContent: "flex-end",
      padding: 18,
      color: "rgba(224,208,198,0.28)",
      fontSize: 11,
      fontFamily: "var(--font-body)"
    }
  }, "foto: comunidade ao entardecer \u2014 substituir por imagem real"), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      textAlign: "center",
      padding: "0 24px"
    }
  }, /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: "var(--font-accent)",
      fontWeight: 600,
      fontSize: 72,
      margin: 0,
      lineHeight: 1.05,
      color: "var(--tuza-nude)"
    }
  }, s.title), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-accent)",
      fontWeight: 400,
      fontSize: 24,
      color: "rgba(224,208,198,0.85)",
      margin: "10px 0 28px"
    }
  }, s.sub), /*#__PURE__*/React.createElement(PillButton, {
    color: "nude",
    size: "sm"
  }, "Quero vender")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      bottom: 26,
      left: 0,
      right: 0,
      display: "flex",
      justifyContent: "center",
      gap: 10
    }
  }, HERO_SLIDES.map((_, i) => /*#__PURE__*/React.createElement("button", {
    key: i,
    onClick: () => setSlide(i),
    "aria-label": "slide " + (i + 1),
    style: {
      width: 9,
      height: 9,
      borderRadius: "50%",
      border: "none",
      cursor: "pointer",
      padding: 0,
      background: i === slide ? "var(--tuza-nude)" : "rgba(224,208,198,0.35)"
    }
  }))));
}
function Footer() {
  const {
    Logo
  } = window.TUZADesignSystem_0d16de;
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      background: "var(--tuza-black)",
      color: "var(--tuza-nude)",
      padding: "64px 56px 48px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between"
    }
  }, /*#__PURE__*/React.createElement(Logo, {
    color: "yellow",
    height: 44,
    base: "../.."
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 20,
      opacity: 0.85
    }
  }, /*#__PURE__*/React.createElement(LineIcon, {
    name: "facebook"
  }), /*#__PURE__*/React.createElement(LineIcon, {
    name: "twitter"
  }), /*#__PURE__*/React.createElement(LineIcon, {
    name: "instagram"
  }))), /*#__PURE__*/React.createElement("hr", {
    style: {
      border: "none",
      borderTop: "1px solid var(--border-hairline-dark)",
      margin: "36px 0"
    }
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      textAlign: "center",
      fontSize: 13,
      opacity: 0.8,
      margin: 0
    }
  }, "Copyright \xA9 2026"));
}
Object.assign(window, {
  TuzaHeader: Header,
  TuzaHero: Hero,
  TuzaFooter: Footer,
  TuzaLineIcon: LineIcon
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/chrome.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/sections-brand.jsx
try { (() => {
// TUZA website kit — Manifesto, Pill row, Quem Somos, Valores
// (components are read from the DS namespace lazily, inside each render)

const MANIFESTO_P1 = "Desafie o óbvio, acenda a faísca do inexplicável e celebre a beleza das diferenças. Faça de cada momento uma oportunidade para ser livre, de lutar pelo que se acredita e de se conectar com quem realmente importa.";
const MANIFESTO_P2 = "Nossos produtos são o ponto de partida para uma jornada de descobertas, de encontros e de novas ideias. Junte-se à nossa tribo e descubra como desenrolar uma nova história.";
function Manifesto() {
  return /*#__PURE__*/React.createElement("section", {
    id: "manifesto",
    style: {
      background: "var(--tuza-black)",
      color: "var(--tuza-nude)",
      padding: "110px 56px 70px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1.1fr 1fr",
      gap: 64,
      alignItems: "center",
      maxWidth: 1180,
      margin: "0 auto"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative"
    }
  }, /*#__PURE__*/React.createElement("h2", {
    className: "tuza-display",
    style: {
      fontSize: 72,
      margin: 0
    }
  }, "Acenda", /*#__PURE__*/React.createElement("br", null), "uma nova", /*#__PURE__*/React.createElement("br", null), "ideia", /*#__PURE__*/React.createElement("span", {
    style: {
      visibility: "hidden"
    }
  }, ".")), /*#__PURE__*/React.createElement("img", {
    src: "../../assets/stickers/sticker-oval-yellow.svg",
    alt: "tuza.",
    style: {
      position: "absolute",
      width: 210,
      left: 200,
      bottom: -46,
      transform: "rotate(-6deg)"
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 15,
      lineHeight: 1.7,
      opacity: 0.92,
      textAlign: "justify"
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      marginTop: 0
    }
  }, MANIFESTO_P1), /*#__PURE__*/React.createElement("p", {
    style: {
      marginBottom: 0
    }
  }, MANIFESTO_P2))));
}
function PillRow() {
  const {
    PillButton: TPillButton
  } = window.TUZADesignSystem_0d16de;
  const go = id => () => {
    const el = document.querySelector(id);
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 20;
      window.scrollTo({
        top: y,
        behavior: "smooth"
      });
    }
  };
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: "var(--tuza-black)",
      padding: "40px 56px",
      display: "flex",
      gap: 28,
      justifyContent: "center"
    }
  }, /*#__PURE__*/React.createElement(TPillButton, {
    color: "yellow",
    style: {
      minWidth: 240
    },
    onClick: go("#loja")
  }, "Produtos"), /*#__PURE__*/React.createElement(TPillButton, {
    color: "red",
    style: {
      minWidth: 240
    },
    onClick: go("#quem-somos")
  }, "Quem somos"), /*#__PURE__*/React.createElement(TPillButton, {
    color: "green",
    style: {
      minWidth: 240
    },
    onClick: go("#quero-vender")
  }, "Onde comprar"));
}
function QuemSomos() {
  return /*#__PURE__*/React.createElement("section", {
    id: "quem-somos",
    style: {
      background: "var(--tuza-black)",
      color: "var(--tuza-nude)",
      padding: "80px 56px 110px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1.3fr",
      gap: 64,
      alignItems: "center",
      maxWidth: 1180,
      margin: "0 auto"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: "fit-content"
    }
  }, /*#__PURE__*/React.createElement("h2", {
    className: "tuza-display",
    style: {
      fontSize: 72,
      margin: 0
    }
  }, "Quem", /*#__PURE__*/React.createElement("br", null), "somos"), /*#__PURE__*/React.createElement("img", {
    src: "../../assets/stickers/sticker-starburst-purple-tz.svg",
    alt: "tz.",
    style: {
      position: "absolute",
      width: 120,
      right: -70,
      top: -52,
      transform: "rotate(8deg)"
    }
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h3", {
    className: "tuza-display",
    style: {
      fontSize: 30,
      color: "var(--tuza-red)",
      margin: "0 0 18px"
    }
  }, "TUZA: mais que uma marca, um movimento."), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 15,
      lineHeight: 1.7,
      opacity: 0.92,
      textAlign: "justify"
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      marginTop: 0
    }
  }, MANIFESTO_P1), /*#__PURE__*/React.createElement("p", {
    style: {
      marginBottom: 0
    }
  }, MANIFESTO_P2)))));
}
function Valores() {
  const {
    Card: TCard
  } = window.TUZADesignSystem_0d16de;
  const valores = ["Liberdade", "Autenticidade", "Comunidade", "Qualidade", "Rebeldia Consciente"];
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: "var(--tuza-nude)",
      color: "var(--tuza-black)",
      padding: "90px 56px"
    }
  }, /*#__PURE__*/React.createElement("h2", {
    className: "tuza-display",
    style: {
      fontSize: 64,
      textAlign: "center",
      margin: "0 0 56px"
    }
  }, "Valores", /*#__PURE__*/React.createElement("br", null), "da marca"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(5, 1fr)",
      gap: 18,
      maxWidth: 1180,
      margin: "0 auto"
    }
  }, valores.map(v => /*#__PURE__*/React.createElement(TCard, {
    key: v,
    variant: "outline",
    radius: "md",
    padding: "0",
    style: {
      height: 120,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      textAlign: "center"
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "tuza-display",
    style: {
      color: "var(--tuza-purple)",
      fontSize: 19,
      padding: "0 12px"
    }
  }, v)))));
}
Object.assign(window, {
  TuzaManifesto: Manifesto,
  TuzaPillRow: PillRow,
  TuzaQuemSomos: QuemSomos,
  TuzaValores: Valores
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/sections-brand.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/sections-shop.jsx
try { (() => {
// TUZA website kit — Loja, Blog, Quero Vender
// (components are read from the DS namespace lazily, inside each render)
function dsShop() {
  return window.TUZADesignSystem_0d16de;
}
function AviseMe() {
  const [done, setDone] = React.useState(false);
  return /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setDone(true),
    style: {
      background: done ? "var(--tuza-black)" : "var(--tuza-white)",
      color: done ? "var(--tuza-nude)" : "var(--tuza-black)",
      border: "1px solid var(--tuza-black)",
      borderRadius: "var(--radius-pill)",
      fontFamily: "var(--font-body)",
      fontSize: 14,
      padding: "10px 22px",
      cursor: "pointer",
      transition: "background var(--duration-base) var(--ease-out)"
    }
  }, done ? "Você será avisado ✓" : "Avise-me quando disponível");
}
function ProductCard({
  title,
  text,
  img,
  alt
}) {
  const {
    Card: ShopCard
  } = dsShop();
  return /*#__PURE__*/React.createElement(ShopCard, {
    variant: "nude",
    radius: "lg",
    padding: "28px",
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("h4", {
    className: "tuza-display",
    style: {
      fontSize: 21,
      margin: 0
    }
  }, title), text ? /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 13.5,
      lineHeight: 1.6,
      margin: 0,
      textAlign: "justify"
    }
  }, text) : null, /*#__PURE__*/React.createElement("img", {
    src: img,
    alt: alt,
    style: {
      width: "100%",
      borderRadius: "var(--radius-md)",
      aspectRatio: "1 / 0.92",
      objectFit: "cover"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: "auto",
      textAlign: "center"
    }
  }, /*#__PURE__*/React.createElement(AviseMe, null)));
}
function Loja() {
  const {
    SectionTitle: ShopSectionTitle,
    Card: ShopCard,
    Button: ShopButton,
    TList: ShopTList
  } = dsShop();
  return /*#__PURE__*/React.createElement("section", {
    id: "loja",
    style: {
      background: "var(--tuza-white)",
      padding: "100px 56px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1180,
      margin: "0 auto"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1.2fr",
      gap: 56,
      alignItems: "start",
      marginBottom: 64
    }
  }, /*#__PURE__*/React.createElement(ShopSectionTitle, {
    eyebrow: "Loja",
    eyebrowColor: "var(--tuza-purple)",
    size: "58px"
  }, "Desenrole", /*#__PURE__*/React.createElement("br", null), "sua tuza", /*#__PURE__*/React.createElement("br", null), "agora."), /*#__PURE__*/React.createElement(ShopCard, {
    variant: "offwhite",
    radius: "lg",
    padding: "32px 36px"
  }, /*#__PURE__*/React.createElement("h3", {
    className: "tuza-display",
    style: {
      color: "var(--tuza-red)",
      fontSize: 30,
      margin: "0 0 20px"
    }
  }, "Como comprar:"), /*#__PURE__*/React.createElement(ShopTList, {
    items: [{
      title: "Explore:",
      text: "Navegue pelas categorias e encontre o que você procura."
    }, {
      title: "Adicione ao Carrinho:",
      text: "Selecione os itens e coloque tudo no carrinho."
    }, {
      title: "Finalize a Compra:",
      text: "Preencha os dados e escolha a forma de pagamento."
    }, {
      title: "Receba em Casa:",
      text: "Não esquenta. Agora é só esperar chegar!"
    }]
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(3, 1fr)",
      gap: 22,
      marginBottom: 28
    }
  }, /*#__PURE__*/React.createElement(ProductCard, {
    title: "Seda branca tuza:",
    text: "A escolha cl\xE1ssica para quem busca uma queima suave e uniforme, sem interfer\xEAncias no sabor. Produzida com papel de alta qualidade, garante uma experi\xEAncia limpa e agrad\xE1vel.",
    img: "../../assets/photos/pack-nude.jpg",
    alt: "Seda branca TUZA"
  }), /*#__PURE__*/React.createElement(ProductCard, {
    title: "Cadeira de praia",
    img: "../../assets/photos/cadeiras.jpg",
    alt: "Cadeira de praia TUZA"
  }), /*#__PURE__*/React.createElement(ProductCard, {
    title: "Camiseta oversize",
    img: "../../assets/photos/camiseta-01.jpg",
    alt: "Camiseta oversize TUZA"
  })), /*#__PURE__*/React.createElement(ShopCard, {
    variant: "dark",
    radius: "lg",
    padding: "36px 40px",
    style: {
      display: "grid",
      gridTemplateColumns: "auto 1fr 1fr 1fr",
      gap: 32,
      alignItems: "start",
      marginBottom: 48
    }
  }, /*#__PURE__*/React.createElement("h3", {
    className: "tuza-display",
    style: {
      fontSize: 30,
      margin: 0,
      alignSelf: "center"
    }
  }, "O fino", /*#__PURE__*/React.createElement("br", null), "do fino:"), [{
    t: "Gramatura Ideal:",
    x: "queima lenta e homogênea, garantindo que você aproveite cada momento sem pressa. Menos desperdício e mais tempo para desfrutar."
  }, {
    t: "Queima Suave e Consistente:",
    x: "nada de cinzas, zero sabor e aroma, pra você sentir só o que curte."
  }, {
    t: "Tamanhos Variados:",
    x: "a diversidade começa na escolha, tudo para você ter a opção ideal para cada ocasião e para o seu estilo de enrolar."
  }].map((c, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      borderLeft: i > 0 ? "1px solid var(--tuza-red)" : "none",
      paddingLeft: i > 0 ? 28 : 0
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 13.5,
      lineHeight: 1.6,
      margin: 0
    }
  }, /*#__PURE__*/React.createElement("b", null, c.t), /*#__PURE__*/React.createElement("br", null), c.x)))), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "center"
    }
  }, /*#__PURE__*/React.createElement(ShopButton, {
    size: "lg"
  }, "Compre agora"))));
}
function Blog() {
  return /*#__PURE__*/React.createElement("section", {
    id: "blog",
    style: {
      background: "var(--tuza-black)",
      color: "var(--tuza-nude)",
      padding: "90px 56px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "center",
      marginBottom: 44
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: "var(--font-accent)",
      fontWeight: 700,
      fontSize: 40,
      margin: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--tuza-yellow)"
    }
  }, "Blog"), " ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--tuza-red)"
    }
  }, "TUZA")), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 14,
      opacity: 0.85,
      margin: "6px 0 0"
    }
  }, "conte\xFAdo que inspira, informa e conecta a nossa tribo.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      maxWidth: 1110,
      margin: "0 auto"
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/photos/totebag-01.jpg",
    alt: "merch TUZA",
    style: {
      width: "100%",
      height: 450,
      objectFit: "cover",
      display: "block"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      background: "var(--tuza-purple)",
      color: "var(--tuza-white)",
      padding: "56px 48px",
      display: "flex",
      flexDirection: "column"
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: "var(--font-accent)",
      fontWeight: 600,
      fontSize: 26,
      margin: "0 0 22px"
    }
  }, "Aqui a gente vai falar sobre:"), /*#__PURE__*/React.createElement("ul", {
    style: {
      margin: 0,
      paddingLeft: 18,
      fontFamily: "var(--font-accent)",
      fontSize: 16,
      lineHeight: 1.9
    }
  }, /*#__PURE__*/React.createElement("li", null, "Cultura e estilo de vida"), /*#__PURE__*/React.createElement("li", null, "Arte e Express\xE3o"), /*#__PURE__*/React.createElement("li", null, "Comunidade e Conex\xE3o."), /*#__PURE__*/React.createElement("li", null, "Dicas e Curiosidades")), /*#__PURE__*/React.createElement("a", {
    href: "#blog",
    style: {
      marginTop: "auto",
      color: "var(--tuza-yellow)",
      fontFamily: "var(--font-accent)",
      fontWeight: 600,
      fontSize: 24,
      textDecoration: "none"
    }
  }, "Vem com a gente>>"))));
}
function QueroVender() {
  const {
    Card: ShopCard,
    Button: ShopButton,
    Input: ShopInput
  } = dsShop();
  const beneficios = [{
    t: "Mercado em crescimento exponencial:",
    x: "Invista em um segmento com alto potencial de lucratividade, impulsionado por um comportamento de consumo cada vez mais consciente e engajado."
  }, {
    t: "Produto com diferencial",
    x: "Ofereça aos seus clientes produtos da mais alta qualidade e com um design de embalagem que vende sozinho. A qualidade TUZA é percebida e valorizada."
  }, {
    t: "Marca com alma e dentidade",
    x: "A TUZA não é só um produto, é um manifesto. Nossos clientes são fãs da cultura que representamos e buscam marcas que compartilhem seus valores."
  }, {
    t: "Margem de lucro atrativa",
    x: "Trabalhamos com condições comerciais que garantem uma excelente margem para o varejista, tornando a parceria com a TUZA altamente rentável."
  }];
  return /*#__PURE__*/React.createElement("section", {
    id: "quero-vender",
    style: {
      background: "var(--tuza-nude)",
      padding: "100px 56px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1180,
      margin: "0 auto"
    }
  }, /*#__PURE__*/React.createElement("h2", {
    className: "tuza-display",
    style: {
      color: "var(--tuza-purple)",
      fontSize: 58,
      margin: "0 0 18px"
    }
  }, "Quero vender"), /*#__PURE__*/React.createElement("p", {
    style: {
      maxWidth: 420,
      fontSize: 14,
      lineHeight: 1.65,
      textAlign: "justify",
      margin: "0 0 56px"
    }
  }, "A TUZA surge como a resposta para a demanda de um p\xFAblico que sabe o que quer, oferecendo n\xE3o apenas produtos de alta qualidade, mas um movimento, uma comunidade e uma identidade que ressoa com o p\xFAblico."), /*#__PURE__*/React.createElement("h3", {
    className: "tuza-display",
    style: {
      color: "var(--tuza-red)",
      fontSize: 40,
      textAlign: "center",
      margin: "0 0 44px"
    }
  }, "Por que a TUZA \xE9 a parceria ideal para o seu neg\xF3cio?"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(4, 1fr)",
      gap: 20,
      marginBottom: 36
    }
  }, beneficios.map(b => /*#__PURE__*/React.createElement(ShopCard, {
    key: b.t,
    variant: "offwhite",
    radius: "md",
    padding: "28px 22px",
    style: {
      textAlign: "center"
    }
  }, /*#__PURE__*/React.createElement("h4", {
    className: "tuza-display",
    style: {
      fontSize: 19,
      margin: "0 0 14px"
    }
  }, b.t), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 13,
      lineHeight: 1.6,
      margin: 0
    }
  }, b.x)))), /*#__PURE__*/React.createElement(ShopCard, {
    variant: "dark",
    radius: "lg",
    padding: "36px 44px",
    style: {
      display: "grid",
      gridTemplateColumns: "auto 1fr 1fr",
      gap: 36,
      alignItems: "center",
      marginBottom: 72
    }
  }, /*#__PURE__*/React.createElement("h3", {
    className: "tuza-display",
    style: {
      fontSize: 28,
      margin: 0,
      lineHeight: 1.05
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--tuza-yellow)"
    }
  }, "Nosso apoio"), /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--tuza-nude)"
    }
  }, "ao "), /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--tuza-green)"
    }
  }, "ponto", /*#__PURE__*/React.createElement("br", null), "de venda:")), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 13.5,
      lineHeight: 1.65,
      margin: 0,
      textAlign: "justify"
    }
  }, "Entendemos que o sucesso da nossa parceria depende do seu sucesso. Por isso, oferecemos um suporte completo para impulsionar suas vendas:"), /*#__PURE__*/React.createElement("ul", {
    style: {
      margin: 0,
      paddingLeft: 18,
      color: "var(--tuza-yellow)",
      fontWeight: 700,
      fontSize: 15,
      lineHeight: 2
    }
  }, /*#__PURE__*/React.createElement("li", null, "Material de Divulga\xE7\xE3o Completo"), /*#__PURE__*/React.createElement("li", null, "Imagens para Redes Sociais"), /*#__PURE__*/React.createElement("li", null, "Participa\xE7\xE3o em Campanhas"))), /*#__PURE__*/React.createElement(ShopCard, {
    variant: "dark",
    radius: "md",
    padding: "64px 72px",
    style: {
      maxWidth: 740,
      margin: "0 auto"
    }
  }, /*#__PURE__*/React.createElement("h3", {
    className: "tuza-display",
    style: {
      color: "var(--tuza-yellow)",
      fontSize: 27,
      textAlign: "center",
      margin: "0 0 36px"
    }
  }, "Preencha o formul\xE1rio abaixo", /*#__PURE__*/React.createElement("br", null), "para agilizar o atendimento:"), /*#__PURE__*/React.createElement("form", {
    onSubmit: e => e.preventDefault(),
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(ShopInput, {
    placeholder: "Name"
  }), /*#__PURE__*/React.createElement(ShopInput, {
    placeholder: "Email Address"
  }), /*#__PURE__*/React.createElement(ShopInput, {
    placeholder: "Phone"
  }), /*#__PURE__*/React.createElement(ShopInput, {
    placeholder: "Subject"
  }), /*#__PURE__*/React.createElement(ShopInput, {
    multiline: true,
    placeholder: "Message",
    style: {
      gridColumn: "1 / -1"
    }
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(ShopButton, {
    variant: "light",
    size: "sm"
  }, "Action"))))));
}
Object.assign(window, {
  TuzaLoja: Loja,
  TuzaBlog: Blog,
  TuzaQueroVender: QueroVender
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/sections-shop.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Logo = __ds_scope.Logo;

__ds_ns.PillButton = __ds_scope.PillButton;

__ds_ns.SectionTitle = __ds_scope.SectionTitle;

__ds_ns.TList = __ds_scope.TList;

__ds_ns.TuzaMark = __ds_scope.TuzaMark;

})();

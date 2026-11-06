# Sentinel Journal - Security Learnings

## 2026-11-06 - Input Boundary & DoS Protection Across Generator Tools
**Vulnerability:** Newly created interactive generator tools (`birthday-card-generator.html` / `birthday-card.js`) accepted date inputs without length bounds (`isoStr.length > 20`) or calendar range validation (1900-2100), leaving regular expressions exposed to oversized input strings and allowing out-of-bounds dates to corrupt client-side turning age calculations. Furthermore, recipient names consisting purely of punctuation/symbols collapsed into consecutive dashes during PNG file export without falling back to a clean default name.
**Learning:** Hardening measures implemented on the core calculator (`script.js`) and poster generator (`age-poster.js`) were omitted in newer generator modules developed independently. Feature expansion often introduces inconsistencies where defensive validation patterns are not replicated across new endpoints.
**Prevention:** Establish a standard input validation contract for all date-parsing utilities across tools, ensuring strict length limits (`<= 20`), calendar year boundaries (`1900-2100`), input element `min`/`max` attributes, and sanitized export filename fallbacks are uniformly enforced.

## 2026-11-06 - Standardizing CSP connect-src for Google Analytics 4 Telemetry
**Vulnerability:** Google Analytics 4 (GA4) transmits diagnostic pings and telemetry beacons to `https://*.doubleclick.net`. When CSP `connect-src` meta tags allow `https://*.google-analytics.com` but omit `https://*.doubleclick.net`, modern browsers block GA4 beacon requests with CSP violation errors, degrading telemetry reporting and generating security policy warnings.
**Learning:** Adding new subpages with complete CSP directives can create drift where older pages omit secondary analytics endpoints. Inconsistent CSP directives across static pages result in disparate security postures and fragmented telemetry delivery.
**Prevention:** Maintain a uniform Content Security Policy template across all static HTML documents and enforce automated audits to verify all third-party telemetry endpoints are consistently declared in `connect-src`.

## 2026-11-05 - Consistent Framing and Clickjacking Security Headers Across New Generator Pages
**Vulnerability:** Adding new interactive web tools or landing pages without carrying over standard security defense headers (such as `X-Frame-Options: DENY`) leaves specific entry points vulnerable to inconsistent browser security policies and clickjacking risks compared to the rest of the application.
**Learning:** During feature additions and template rollouts, security meta tags present on the primary application pages (`index.html`, blog posts, legal pages) were inadvertently omitted from new generator sub-pages (`age-poster-generator.html` and `birthday-card-generator.html`).
**Prevention:** Maintain an automated or checklist-driven audit verifying that all static HTML entry points include the complete standard security header suite (`Content-Security-Policy`, `referrer`, `X-Content-Type-Options`, `X-Frame-Options`) whenever new pages are created.

## 2026-11-04 - Restricting Unused CSP frame-src Directives to 'none'
**Vulnerability:** Allowing arbitrary external domains (such as `https://www.google.com`) or `'self'` in the Content Security Policy `frame-src` directive when the application does not load or embed any `<iframe>` elements widens the attack surface for frame injection, malicious embeds, or inadvertent resource loading.
**Learning:** CSP policies carried over from generic templates often retain framing permissions intended for embeds (like Google Maps or Recaptcha) even when the site uses zero frames. Adhering to the principle of least privilege requires explicitly restricting unused resource types.
**Prevention:** Audit all markup for `<iframe>` tags and third-party widgets; if the application does not embed external frames, set `frame-src 'none'` to enforce strict defense-in-depth boundaries.

## 2026-11-03 - Eliminating 'unsafe-eval' from Client-Side CSP Directives
**Vulnerability:** Permitting `'unsafe-eval'` in the Content Security Policy `script-src` directive creates an avoidable vector for DOM XSS and string-to-code execution primitives (`eval()`, `new Function()`, `setTimeout(string)`).
**Learning:** Legacy boilerplate CSP headers often include `'unsafe-eval'` by default despite vanilla client-side applications never requiring dynamic code evaluation or template compilation.
**Prevention:** Audit all script dependencies to verify zero reliance on `eval()` or dynamic string execution, and strictly omit `'unsafe-eval'` from CSP headers to maintain strong defense-in-depth against code injection.

## 2026-11-01 - URL Parameter Palette Whitelisting Before DOM Class Interpolation
**Vulnerability:** URL query parameters (e.g. `?theme=...`) read into application state and subsequently concatenated into element `className` attributes without allowlist validation against available template palettes create DOM attribute pollution and UI state inconsistency.
**Learning:** Even when using `className` or CSS custom properties instead of `innerHTML`, unvalidated URL parameters can inject unwanted class names into DOM nodes or leave UI selectors in desynchronized states.
**Prevention:** Always validate URL parameter values against strict template schema allowlists (`currentTemplateConfig.palettes.some(p => p.id === param)`) and fallback to a known safe default palette before updating state or DOM classes.

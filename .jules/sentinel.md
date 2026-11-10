# Sentinel Journal - Security Learnings

## 2026-11-20 - Uniform Date Parser Input Length Caps and Calendar Range Bounds Across Client Tools
**Vulnerability:** Interactive generator tools parsing user date strings (`parseISODate`) without pre-regex length bounds (`isoStr.length > 20`) or numeric year restrictions (`1900-2100`) introduce ReDoS/CPU exhaustion risks from arbitrarily long strings and accept invalid or out-of-range dates, leading to UI desynchronization and potential buffer or rendering bugs.
**Learning:** When developing multiple interactive generators (`script.js`, `age-poster.js`, `birthday-card.js`), validation routines can easily drift if defensive boundaries applied to one tool are not standardized across all parallel parsers and HTML inputs (`min="1900-01-01"` / `max="2100-12-31"`).
**Prevention:** Always enforce a uniform defense-in-depth date parsing template across all interactive scripts: reject inputs exceeding 20 characters before running regular expressions, enforce year constraints (`year >= 1900 && year <= 2100`), and mirror those bounds on corresponding `<input type="date">` attributes.

## 2026-11-15 - Enforcing HTTPS and Preventing Downgrade Attacks with HSTS in Hosting Configurations
**Vulnerability:** Without an explicit HTTP `Strict-Transport-Security` (HSTS) response header, initial user requests or external link transitions over unencrypted HTTP (or insecure networks) are vulnerable to man-in-the-middle (MITM) attacks and SSL-stripping before any application-level redirect takes place. Furthermore, HTML `<meta http-equiv="Strict-Transport-Security">` tags are explicitly ignored by modern browsers as an invalid delivery mechanism for HSTS.
**Learning:** Static hosting environments must configure transport security at the edge/server response header level. Setting `Strict-Transport-Security` with a robust `max-age` (e.g. 2 years / `63072000`), `includeSubDomains`, and `preload` guarantees that modern browsers strictly enforce HTTPS connections prior to sending any network traffic.
**Prevention:** Always declare `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload` in hosting headers configuration (`vercel.json`) alongside other baseline security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, and `Permissions-Policy`).

## 2026-11-08 - Delivering Clickjacking and Framing Controls via HTTP Response Headers
**Vulnerability:** Modern web browsers completely ignore `<meta http-equiv="X-Frame-Options">` tags and Content Security Policy `frame-ancestors` directives declared in HTML document `<meta>` tags. Without HTTP-level headers, the site remained vulnerable to clickjacking and frame embedding attacks despite meta tag presence.
**Learning:** Static site hosting platforms like Vercel serve raw files unless custom headers are declared in deployment configurations like `vercel.json`. HTML `<meta>` tags provide defense-in-depth for certain policies (like basic CSP and referrer), but critical protections like `X-Frame-Options` and `Permissions-Policy` require true HTTP response headers.
**Prevention:** Always declare global HTTP security response headers (`X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, and `Permissions-Policy`) in hosting configuration files (`vercel.json`) alongside HTML `<head>` meta tags.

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

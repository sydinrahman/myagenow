# Sentinel Journal - Security Learnings

## 2026-11-01 - URL Parameter Palette Whitelisting Before DOM Class Interpolation
**Vulnerability:** URL query parameters (e.g. `?theme=...`) read into application state and subsequently concatenated into element `className` attributes without allowlist validation against available template palettes create DOM attribute pollution and UI state inconsistency.
**Learning:** Even when using `className` or CSS custom properties instead of `innerHTML`, unvalidated URL parameters can inject unwanted class names into DOM nodes or leave UI selectors in desynchronized states.
**Prevention:** Always validate URL parameter values against strict template schema allowlists (`currentTemplateConfig.palettes.some(p => p.id === param)`) and fallback to a known safe default palette before updating state or DOM classes.

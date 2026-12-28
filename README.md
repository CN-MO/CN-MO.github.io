# CN-MO — Resume Site

Single-page resume for **CN-MO · Full-Stack Engineer (4 years of experience)**, built as a static site and published with GitHub Pages.

**Live:** https://cn-mo.github.io/

## Features

- Bilingual (English / 中文) with a one-click language toggle and `localStorage` persistence
- Responsive layout (desktop / tablet / mobile)
- Print-friendly stylesheet — use **Download PDF** (or `Ctrl/Cmd + P`) for a clean A4 resume
- Zero dependencies, zero build step — plain HTML, CSS and JavaScript
- Content grounded in real project metrics from the 183-project private monorepo

## Structure

```
index.html    Page content (data-en / data-zh attributes for i18n)
styles.css    Dark theme, responsive layout, print styles
script.js     Language toggle, print button, reveal-on-scroll
```

## Local preview

```bash
python -m http.server 8080
# open http://127.0.0.1:8080/
```

## Related

- GitHub profile: https://github.com/CN-MO
- Profile README: https://github.com/CN-MO/CN-MO
- RE-CC releases: https://github.com/CN-MO/recc-releases

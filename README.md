# Atelier

> Small on purpose. Senior by design.

A concept design-studio site — part of the
[Nathan AI Solutions](https://github.com/Nayphilim) portfolio.

**Stack:** Nuxt 4 (Vue 3) + GSAP ScrollTrigger, prerendered to static HTML.

## About

A studio portfolio built around motion. The home page is five full-viewport sticky panels that
stack on scroll, each a bespoke animated composition (fragrance packaging, a count-up fintech
dashboard, restaurant identity, an architecture line-drawing, a music equaliser). GSAP
ScrollTrigger drives the staggered reveals. Also: a filterable work grid, per-project case
studies, a studio page, and a contact form — with animated page transitions between them.

## Develop

```bash
npm install
make dev      # Nuxt dev server (http://localhost:3000)
make lint     # nuxt typecheck + prettier
make test     # vitest
make build    # prerendered static build → .output/public/
```

## Notes

- Brand and copy are fictional concept work for portfolio purposes.
- Photography is from Unsplash (optimised into `public/img/`); see `CREDITS.md`.

## License

Code is released under the [MIT License](LICENSE).

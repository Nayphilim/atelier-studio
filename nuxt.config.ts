// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: false },
  css: [
    "@fontsource/instrument-sans/400.css",
    "@fontsource/instrument-sans/500.css",
    "@fontsource/instrument-sans/600.css",
    "@fontsource/newsreader/400.css",
    "@fontsource/newsreader/500.css",
    "@fontsource/newsreader/400-italic.css",
    "@fontsource/newsreader/500-italic.css",
    "@fontsource/space-grotesk/400.css",
    "@fontsource/space-grotesk/500.css",
    "@fontsource/space-grotesk/700.css",
    "~/assets/css/main.css",
  ],
  app: {
    pageTransition: { name: "page", mode: "out-in" },
    head: {
      title: "Atelier — a design studio for products and brands",
      meta: [
        { charset: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        {
          name: "description",
          content:
            "Atelier is a concept design-studio site — part of the Nathan AI Solutions portfolio.",
        },
      ],
      link: [
        {
          rel: "icon",
          href: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' fill='%23131417'/%3E%3Ccircle cx='16' cy='16' r='6' fill='oklch(0.5 0.19 262)'/%3E%3C/svg%3E",
        },
      ],
    },
  },
});

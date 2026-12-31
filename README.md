# Ampora EV Charging Website

A single-page marketing site for a fictional EV charging company, built with Vue 3 (Composition API), Tailwind CSS 4, Vite and Lucide icons.

## Getting started

```bash
npm install
npm run dev      # local development server
npm run build    # production build in dist/
npm run preview  # preview the production build
```

## Project structure

```
src/
  assets/        Theme tokens, global styles and images
  components/
    ui/          Reusable primitives (button, heading, accordion, counter, form field)
    layout/      Navbar, footer and newsletter form
    sections/    One component per homepage section
    cards/       Card components used inside sections
    network/     Station locator map, list item and details
    contact/     Enquiry form
  composables/   Shared state and behaviour
  data/          Mock content, brand details and stations
  directives/    v-reveal scroll animation
  pages/         Page-level composition
  services/      Mock API layer for enquiries and subscriptions
```

## Extending

- Edit copy and sample data in `src/data/`.
- Change colours, fonts and shadows in the `@theme` block of `src/assets/main.css`.
- Connect a backend by replacing the mock calls in `src/services/enquiryService.js`.
- To add pages, install Vue Router and replace `<HomePage />` in `src/App.vue` with `<RouterView />`.

Photography is from Pexels and Unsplash and is stored locally in `src/assets/images/`.

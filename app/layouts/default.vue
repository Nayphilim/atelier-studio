<script setup lang="ts">
const route = useRoute();
const onWork = computed(() => route.path.startsWith("/work"));
const onStudio = computed(() => route.path === "/studio");
const onContact = computed(() => route.path === "/contact");

function navStyle(active: boolean) {
  return {
    cursor: "pointer",
    textDecoration: "none",
    color: active ? "#131417" : "#71747c",
    paddingBottom: "3px",
    borderBottom: `1px solid ${active ? "#131417" : "transparent"}`,
    transition: "border-color 0.25s ease, color 0.25s ease",
  };
}
</script>

<template>
  <div
    style="
      font-family: var(--sans);
      color: var(--ink);
      background: var(--paper);
      min-height: 100vh;
      display: flex;
      flex-direction: column;
    "
  >
    <nav
      style="
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 22px 48px;
        position: sticky;
        top: 0;
        z-index: 40;
        background: rgba(250, 250, 248, 0.88);
        backdrop-filter: blur(12px);
      "
    >
      <NuxtLink
        to="/"
        style="
          font-size: 15px;
          font-weight: 600;
          letter-spacing: 0.16em;
          text-decoration: none;
          color: inherit;
        "
        >STUDIO</NuxtLink
      >
      <div class="nav-a-group" style="display: flex; gap: 34px; font-size: 13.5px">
        <NuxtLink to="/work" class="nav-a" :style="navStyle(onWork)">Work</NuxtLink>
        <NuxtLink to="/studio" class="nav-a" :style="navStyle(onStudio)">Studio</NuxtLink>
        <NuxtLink to="/contact" class="nav-a" :style="navStyle(onContact)">Contact</NuxtLink>
      </div>
      <NuxtLink
        to="/contact"
        class="nav-available"
        style="
          font-size: 13px;
          color: var(--blue);
          font-weight: 500;
          text-decoration: none;
          display: flex;
          gap: 8px;
          align-items: center;
        "
        ><span
          style="width: 6px; height: 6px; border-radius: 50%; background: var(--blue)"
        />Available Q3</NuxtLink
      >
    </nav>

    <div style="flex: 1">
      <slot />
    </div>

    <footer
      style="
        border-top: 1px solid var(--line);
        padding: 28px 48px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        font-size: 12.5px;
        color: var(--muted);
        flex-wrap: wrap;
        gap: 12px;
      "
    >
      <span style="font-weight: 600; letter-spacing: 0.16em; color: var(--ink)">STUDIO</span>
      <span
        style="font-family: ui-monospace, Menlo, monospace; font-size: 10.5px; color: var(--faint)"
        >CONCEPT MOCKUP — PLACEHOLDER BRAND FOR PORTFOLIO DEMONSTRATION</span
      >
      <div style="display: flex; gap: 24px">
        <NuxtLink to="/work" class="foot-a">Work</NuxtLink>
        <NuxtLink to="/studio" class="foot-a">Studio</NuxtLink>
      </div>
    </footer>
  </div>
</template>

<style scoped>
.nav-a:hover,
.foot-a:hover {
  color: var(--ink) !important;
}
.foot-a {
  color: var(--muted);
  text-decoration: none;
  transition: color 0.25s ease;
}
.foot-a:hover {
  color: var(--blue) !important;
}
</style>

<script setup lang="ts">
import { projects, projectImg } from "~/data/projects";

const filters = ["All", "Brand", "Product", "Web", "Identity", "Motion"];
const filter = ref("All");
const filtered = computed(() =>
  projects.filter(
    (p) => filter.value === "All" || p.type.toLowerCase().includes(filter.value.toLowerCase()),
  ),
);

const chip = (active: boolean) =>
  `font-family:inherit;font-size:13px;padding:9px 18px;border-radius:999px;cursor:pointer;transition:all 0.25s ease;border:1px solid ${active ? "#131417" : "#e4e3de"};background:${active ? "#131417" : "transparent"};color:${active ? "#fafaf8" : "#71747c"}`;

useReveal();
</script>

<template>
  <main>
    <div
      style="
        padding: 72px 48px 40px;
        display: flex;
        justify-content: space-between;
        align-items: flex-end;
        gap: 24px;
        flex-wrap: wrap;
      "
    >
      <h1
        style="
          margin: 0;
          font-size: 52px;
          font-weight: 500;
          letter-spacing: -0.035em;
          animation: riseIn 0.7s cubic-bezier(0.16, 1, 0.3, 1) both;
        "
      >
        All work
      </h1>
      <div style="display: flex; gap: 6px; flex-wrap: wrap; animation: fadeIn 0.6s ease 0.25s both">
        <button v-for="f in filters" :key="f" :style="chip(filter === f)" @click="filter = f">
          {{ f }}
        </button>
      </div>
    </div>
    <div
      class="work-grid"
      style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; padding: 0 48px 80px"
    >
      <NuxtLink
        v-for="(p, i) in filtered"
        :key="p.id"
        :to="`/work/${p.id}`"
        data-io
        :style="`display:flex;flex-direction:column;gap:14px;cursor:pointer;text-decoration:none;color:inherit;margin-top:${i % 2 === 1 ? '96px' : '0px'};opacity:0;transform:translateY(34px);transition:opacity 0.8s cubic-bezier(0.16,1,0.3,1) ${(i % 2) * 0.12}s,transform 0.8s cubic-bezier(0.16,1,0.3,1) ${(i % 2) * 0.12}s`"
      >
        <div :style="`aspect-ratio:${p.ratio};border-radius:6px;overflow:hidden;position:relative`">
          <div
            class="work-img"
            style="
              position: absolute;
              inset: 0;
              background: #efeeea;
              overflow: hidden;
              transition: transform 0.9s cubic-bezier(0.16, 1, 0.3, 1);
            "
          >
            <img
              :src="projectImg(p.id)"
              :alt="p.name"
              loading="lazy"
              style="width: 100%; height: 100%; object-fit: cover; display: block"
            />
          </div>
        </div>
        <div style="display: flex; justify-content: space-between; font-size: 13.5px">
          <span style="font-weight: 600">{{ p.name }}</span>
          <span style="color: var(--faint)"
            >{{ String(projects.indexOf(p) + 1).padStart(2, "0") }} — {{ p.type }}</span
          >
        </div>
      </NuxtLink>
    </div>
  </main>
</template>

<style scoped>
.work-grid a:hover .work-img {
  transform: scale(1.045);
}
</style>

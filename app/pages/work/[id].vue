<script setup lang="ts">
import { projects, projectImg, projectNo } from "~/data/projects";

const route = useRoute();
const project = computed(() => projects.find((p) => p.id === route.params.id) ?? projects[0]!);
const idx = computed(() => projects.findIndex((p) => p.id === project.value.id));
const next = computed(() => projects[(idx.value + 1) % projects.length]!);

useReveal();
</script>

<template>
  <main>
    <div style="padding: 64px 48px 44px; display: flex; flex-direction: column; gap: 20px">
      <div style="font-size: 12.5px; color: var(--faint); animation: fadeIn 0.5s ease both">
        <NuxtLink to="/work" style="color: var(--blue); text-decoration: none">Work</NuxtLink> —
        {{ projectNo(project.id) }} of 08
      </div>
      <div style="overflow: hidden">
        <h1
          style="
            margin: 0;
            font-size: 58px;
            line-height: 1.04;
            font-weight: 500;
            letter-spacing: -0.035em;
            animation: riseIn 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.05s both;
          "
        >
          {{ project.name }}
        </h1>
      </div>
      <div
        style="
          display: flex;
          gap: 36px;
          font-size: 13px;
          color: var(--muted);
          animation: fadeIn 0.6s ease 0.35s both;
          flex-wrap: wrap;
        "
      >
        <span
          ><span style="color: var(--faint)">Discipline</span>&nbsp;&nbsp;{{ project.type }}</span
        >
        <span><span style="color: var(--faint)">Year</span>&nbsp;&nbsp;{{ project.year }}</span>
        <span><span style="color: var(--faint)">Sector</span>&nbsp;&nbsp;{{ project.sector }}</span>
        <span
          ><span style="color: var(--faint)">Duration</span>&nbsp;&nbsp;{{ project.duration }}</span
        >
      </div>
    </div>
    <div style="padding: 0 48px; animation: riseIn 0.9s cubic-bezier(0.16, 1, 0.3, 1) 0.2s both">
      <div style="aspect-ratio: 16/8; border-radius: 8px; background: #efeeea; overflow: hidden">
        <img
          :src="projectImg(project.id)"
          :alt="project.name"
          style="width: 100%; height: 100%; object-fit: cover; display: block"
        />
      </div>
    </div>
    <div
      data-io
      class="case-cols"
      style="
        display: grid;
        grid-template-columns: 1fr 2fr;
        gap: 32px;
        padding: 64px 48px;
        max-width: 1000px;
        opacity: 0;
        transform: translateY(30px);
        transition:
          opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1),
          transform 0.8s cubic-bezier(0.16, 1, 0.3, 1);
      "
    >
      <span style="font-size: 13px; color: var(--blue); font-weight: 500">The brief</span>
      <p style="margin: 0; font-size: 17px; line-height: 1.7; color: #43454c">
        {{ project.brief }}
      </p>
    </div>
    <div
      class="case-pair"
      style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; padding: 0 48px"
    >
      <div
        data-io
        style="
          aspect-ratio: 4/3;
          border-radius: 6px;
          overflow: hidden;
          background: #efeeea;
          opacity: 0;
          transform: translateY(30px);
          transition:
            opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1),
            transform 0.8s cubic-bezier(0.16, 1, 0.3, 1);
        "
      >
        <img
          :src="projectImg(project.id)"
          alt=""
          style="width: 100%; height: 100%; object-fit: cover; display: block"
        />
      </div>
      <div
        data-io
        style="
          aspect-ratio: 4/3;
          border-radius: 6px;
          overflow: hidden;
          background: #efeeea;
          opacity: 0;
          transform: translateY(30px);
          transition:
            opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.12s,
            transform 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.12s;
        "
      >
        <img
          :src="projectImg(next.id)"
          alt=""
          style="width: 100%; height: 100%; object-fit: cover; display: block"
        />
      </div>
    </div>
    <div
      data-io
      class="case-cols"
      style="
        display: grid;
        grid-template-columns: 1fr 2fr;
        gap: 32px;
        padding: 64px 48px;
        max-width: 1000px;
        opacity: 0;
        transform: translateY(30px);
        transition:
          opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1),
          transform 0.8s cubic-bezier(0.16, 1, 0.3, 1);
      "
    >
      <span style="font-size: 13px; color: var(--blue); font-weight: 500">The outcome</span>
      <div style="display: flex; flex-direction: column; gap: 26px">
        <p style="margin: 0; font-size: 17px; line-height: 1.7; color: #43454c">
          {{ project.outcome }}
        </p>
        <div style="display: flex; gap: 56px; border-top: 1px solid var(--line); padding-top: 26px">
          <div style="display: flex; flex-direction: column; gap: 4px">
            <span
              style="font-size: 34px; font-weight: 500; letter-spacing: -0.02em; color: var(--blue)"
              >{{ project.stat1 }}</span
            ><span style="font-size: 12.5px; color: var(--muted)">{{ project.stat1Label }}</span>
          </div>
          <div style="display: flex; flex-direction: column; gap: 4px">
            <span
              style="font-size: 34px; font-weight: 500; letter-spacing: -0.02em; color: var(--blue)"
              >{{ project.stat2 }}</span
            ><span style="font-size: 12.5px; color: var(--muted)">{{ project.stat2Label }}</span>
          </div>
        </div>
      </div>
    </div>
    <NuxtLink
      :to="`/work/${next.id}`"
      class="next-case"
      style="
        border-top: 1px solid var(--line);
        margin: 0 48px;
        padding: 44px 0;
        display: flex;
        justify-content: space-between;
        align-items: center;
        cursor: pointer;
        text-decoration: none;
        color: inherit;
      "
    >
      <span style="font-size: 12.5px; color: var(--faint)">Next project</span>
      <span
        class="next-name"
        style="
          font-size: 28px;
          font-weight: 500;
          letter-spacing: -0.02em;
          display: flex;
          gap: 14px;
          align-items: center;
          transition: color 0.25s ease;
        "
        >{{ next.name }} <span style="color: var(--blue)">→</span></span
      >
    </NuxtLink>
  </main>
</template>

<style scoped>
.next-case:hover .next-name {
  color: var(--blue);
}
</style>

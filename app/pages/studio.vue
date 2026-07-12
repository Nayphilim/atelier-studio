<script setup lang="ts">
const services = [
  {
    no: "01",
    name: "Brand & identity",
    body: "Strategy, naming, identity systems, guidelines.",
    delay: "0s",
  },
  {
    no: "02",
    name: "Product design",
    body: "UX, UI, design systems, prototyping.",
    delay: "0.08s",
  },
  {
    no: "03",
    name: "Web design & build",
    body: "Marketing sites, e-commerce, CMS handover.",
    delay: "0.16s",
  },
  {
    no: "04",
    name: "Motion",
    body: "Brand motion language, title design, social kits.",
    delay: "0.24s",
  },
];
useReveal();
</script>

<template>
  <main>
    <div style="padding: 72px 48px 56px; max-width: 940px">
      <div style="overflow: hidden">
        <h1
          style="
            margin: 0;
            font-size: 56px;
            line-height: 1.08;
            font-weight: 500;
            letter-spacing: -0.035em;
            animation: riseIn 0.8s cubic-bezier(0.16, 1, 0.3, 1) both;
          "
        >
          Small on purpose. Senior by design.
        </h1>
      </div>
    </div>
    <div
      class="studio-intro"
      style="
        display: grid;
        grid-template-columns: 1.2fr 1fr;
        gap: 48px;
        padding: 0 48px 64px;
        align-items: center;
      "
    >
      <div
        data-io
        style="
          aspect-ratio: 4/3;
          border-radius: 8px;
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
          src="/img/studio.webp"
          alt="Studio"
          style="width: 100%; height: 100%; object-fit: cover; display: block"
        />
      </div>
      <div
        data-io
        style="
          display: flex;
          flex-direction: column;
          gap: 18px;
          opacity: 0;
          transform: translateY(30px);
          transition:
            opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.12s,
            transform 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.12s;
        "
      >
        <span style="font-size: 13px; color: var(--blue); font-weight: 500">Who we are</span>
        <p style="margin: 0; font-size: 16px; line-height: 1.7; color: #43454c">
          Placeholder studio story. Four people, no account layer — the person you meet on the first
          call is the person doing the work.
        </p>
        <p style="margin: 0; font-size: 16px; line-height: 1.7; color: #43454c">
          We take on eight projects a year. That number is the whole business model.
        </p>
      </div>
    </div>
    <div
      class="services-grid"
      style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; padding: 0 48px 56px"
    >
      <div
        v-for="sv in services"
        :key="sv.no"
        data-io
        class="svc-card"
        :style="`border:1px solid var(--line);border-radius:8px;padding:24px;display:flex;flex-direction:column;gap:10px;opacity:0;transform:translateY(28px);transition:opacity 0.7s cubic-bezier(0.16,1,0.3,1) ${sv.delay},transform 0.7s cubic-bezier(0.16,1,0.3,1) ${sv.delay},border-color 0.25s ease`"
      >
        <span style="font-size: 12px; color: var(--blue); font-weight: 500">{{ sv.no }}</span>
        <span style="font-size: 15px; font-weight: 600">{{ sv.name }}</span>
        <span style="font-size: 13px; line-height: 1.6; color: var(--muted)">{{ sv.body }}</span>
      </div>
    </div>
    <div
      data-io
      style="
        display: flex;
        gap: 64px;
        padding: 36px 48px 72px;
        border-top: 1px solid var(--line);
        margin: 0 48px;
        padding-left: 0;
        padding-right: 0;
        opacity: 0;
        transform: translateY(24px);
        transition:
          opacity 0.7s ease,
          transform 0.7s ease;
        flex-wrap: wrap;
      "
    >
      <div style="display: flex; flex-direction: column; gap: 4px">
        <span style="font-size: 30px; font-weight: 500; letter-spacing: -0.02em">31</span
        ><span style="font-size: 12.5px; color: var(--muted)">Projects shipped</span>
      </div>
      <div style="display: flex; flex-direction: column; gap: 4px">
        <span style="font-size: 30px; font-weight: 500; letter-spacing: -0.02em">6</span
        ><span style="font-size: 12.5px; color: var(--muted)">Design awards</span>
      </div>
      <div style="display: flex; flex-direction: column; gap: 4px">
        <span style="font-size: 30px; font-weight: 500; letter-spacing: -0.02em">4</span
        ><span style="font-size: 12.5px; color: var(--muted)">People, no suits</span>
      </div>
      <div style="display: flex; flex-direction: column; gap: 4px">
        <span style="font-size: 30px; font-weight: 500; letter-spacing: -0.02em; color: var(--blue)"
          >2</span
        ><span style="font-size: 12.5px; color: var(--muted)">Slots open Q3</span>
      </div>
    </div>
  </main>
</template>

<style scoped>
.svc-card:hover {
  border-color: var(--blue) !important;
}
</style>

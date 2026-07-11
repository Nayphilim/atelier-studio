<script setup lang="ts">
const budgets = ["£24–40K", "£40–80K", "£80K+", "Not sure"];
const budget = ref<string | null>(null);
const sent = ref(false);

const chip = (active: boolean) =>
  `font-family:inherit;font-size:13px;padding:9px 18px;border-radius:999px;cursor:pointer;transition:all 0.25s ease;border:1px solid ${active ? "#131417" : "#e4e3de"};background:${active ? "#131417" : "transparent"};color:${active ? "#fafaf8" : "#71747c"}`;
</script>

<template>
  <main>
    <div
      class="contact-grid"
      style="
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 48px;
        padding: 72px 48px 80px;
        min-height: 60vh;
      "
    >
      <div style="display: flex; flex-direction: column; justify-content: space-between; gap: 40px">
        <div style="overflow: hidden">
          <h1
            style="
              margin: 0;
              font-size: 52px;
              line-height: 1.08;
              font-weight: 500;
              letter-spacing: -0.035em;
              animation: riseIn 0.8s cubic-bezier(0.16, 1, 0.3, 1) both;
            "
          >
            Tell us what you're <span style="color: var(--blue)">making</span>.
          </h1>
        </div>
        <div
          style="
            font-size: 14px;
            line-height: 2.1;
            color: var(--muted);
            animation: fadeIn 0.6s ease 0.3s both;
          "
        >
          hello@studio.tld<br />+44 20 0000 0000<br />London / Remote
        </div>
      </div>
      <div
        v-if="!sent"
        style="
          display: flex;
          flex-direction: column;
          gap: 18px;
          animation: fadeIn 0.6s ease 0.2s both;
        "
      >
        <input placeholder="Your name" class="field" />
        <input placeholder="Email" class="field" />
        <textarea
          placeholder="What are you making, and when does it need to exist?"
          rows="4"
          class="field"
          style="resize: vertical"
        />
        <div style="display: flex; gap: 8px; flex-wrap: wrap; margin-top: 6px">
          <button v-for="b in budgets" :key="b" :style="chip(budget === b)" @click="budget = b">
            {{ b }}
          </button>
        </div>
        <button
          class="send"
          style="
            margin-top: 14px;
            background: var(--ink);
            color: #fafaf8;
            font-family: inherit;
            font-size: 14px;
            font-weight: 500;
            padding: 15px 32px;
            border: none;
            border-radius: 999px;
            cursor: pointer;
            width: fit-content;
            transition:
              background 0.25s ease,
              transform 0.25s ease;
          "
          @click="sent = true"
        >
          Send enquiry →
        </button>
      </div>
      <div
        v-else
        style="
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: 16px;
          animation: riseIn 0.5s cubic-bezier(0.16, 1, 0.3, 1) both;
        "
      >
        <span style="font-size: 13px; color: var(--blue); font-weight: 500">Received ✓</span>
        <h2 style="margin: 0; font-size: 34px; font-weight: 500; letter-spacing: -0.03em">
          We'll reply within two working days.
        </h2>
        <p style="margin: 0; font-size: 14px; line-height: 1.6; color: var(--muted)">
          Usually faster. If it's urgent, call the number on the left.
        </p>
      </div>
    </div>
  </main>
</template>

<style scoped>
.field {
  font-family: inherit;
  font-size: 15px;
  padding: 16px 0;
  border: none;
  border-bottom: 1px solid var(--line);
  background: none;
  outline: none;
  color: var(--ink);
  transition: border-color 0.25s ease;
}
.field:focus {
  border-color: var(--blue);
}
.send:hover {
  background: var(--blue);
  transform: translateY(-2px);
}
</style>

<script setup lang="ts">
const ledgerA = ref("£0.00M");
const ledgerB = ref("0");
const ledgerC = ref("−0%");
let ledgerStarted = false;

function startLedger() {
  if (ledgerStarted) return;
  ledgerStarted = true;
  const t0 = performance.now();
  const dur = 1400;
  const tick = (now: number) => {
    const t = Math.min(1, (now - t0) / dur);
    const ease = 1 - Math.pow(1 - t, 3);
    ledgerA.value = "£" + (2.41 * ease).toFixed(2) + "M";
    ledgerB.value = String(Math.round(38 * ease));
    ledgerC.value = "−" + Math.round(41 * ease) + "%";
    if (t < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

useReveal({ onTrigger: (name) => name === "ledger" && startLedger() });

const ledgerBars = [
  { h: "34%", c: "#262d40", d: 0.7 },
  { h: "52%", c: "#262d40", d: 0.8 },
  { h: "44%", c: "#262d40", d: 0.9 },
  { h: "70%", c: "oklch(0.55 0.17 262)", d: 1 },
  { h: "58%", c: "#262d40", d: 1.1 },
  { h: "88%", c: "oklch(0.65 0.17 262)", d: 1.2 },
  { h: "64%", c: "#262d40", d: 1.3 },
];
const barStyle = (bar: { h: string; c: string; d: number }) =>
  `flex:1;height:${bar.h};background:${bar.c};border-radius:4px 4px 0 0;transform-origin:bottom;opacity:0;transform:scaleY(0);transition:opacity 0.4s ease ${bar.d}s,transform 0.8s cubic-bezier(0.16,1,0.3,1) ${bar.d}s`;

const eqBars = [
  { c: "oklch(0.68 0.19 305)", dur: 1.1, delay: 0 },
  { c: "oklch(0.62 0.17 305)", dur: 0.9, delay: 0.12 },
  { c: "rgba(238,232,246,0.4)", dur: 1.3, delay: 0.24 },
  { c: "oklch(0.68 0.19 305)", dur: 0.8, delay: 0.06 },
  { c: "rgba(238,232,246,0.4)", dur: 1.15, delay: 0.3 },
  { c: "oklch(0.62 0.17 305)", dur: 0.95, delay: 0.18 },
  { c: "oklch(0.68 0.19 305)", dur: 1.25, delay: 0.36 },
];
const eqStyle = (eqBar: { c: string; dur: number; delay: number }) =>
  `width:9px;height:100%;background:${eqBar.c};border-radius:999px;animation:eq ${eqBar.dur}s ease-in-out ${eqBar.delay}s infinite`;
</script>

<template>
  <main>
    <div
      style="
        padding: 92px 48px 68px;
        display: flex;
        flex-direction: column;
        gap: 30px;
        max-width: 940px;
      "
    >
      <div style="overflow: hidden">
        <h1
          style="
            margin: 0;
            font-size: 64px;
            line-height: 1.08;
            font-weight: 500;
            letter-spacing: -0.035em;
            text-wrap: balance;
            animation: riseIn 0.85s cubic-bezier(0.16, 1, 0.3, 1) 0.05s both;
          "
        >
          A design studio for products and brands that reward a
          <span style="color: var(--blue)">closer look</span>.
        </h1>
      </div>
      <div
        style="
          display: flex;
          gap: 40px;
          font-size: 13.5px;
          color: var(--muted);
          align-items: center;
          animation: fadeIn 0.7s ease 0.5s both;
          flex-wrap: wrap;
        "
      >
        <span>Brand · Product · Web</span>
        <span style="width: 52px; height: 1px; background: #d9d8d3" />
        <span>London / Remote · Est. 2021</span>
      </div>
    </div>

    <div style="position: relative">
      <!-- PANEL 01 — fragrance brand -->
      <section
        @click="navigateTo('/work/w1')"
        style="
          position: sticky;
          top: 0;
          height: 100vh;
          overflow: hidden;
          cursor: pointer;
          background: #201c17;
        "
      >
        <div
          data-io
          style="
            position: absolute;
            inset: 0;
            opacity: 0;
            transform: scale(1.07);
            transition:
              opacity 1.1s cubic-bezier(0.16, 1, 0.3, 1),
              transform 1.4s cubic-bezier(0.16, 1, 0.3, 1);
          "
        >
          <div
            style="
              position: absolute;
              top: 50%;
              left: 50%;
              font-family: var(--serif);
              font-style: italic;
              font-size: 15vw;
              color: rgba(244, 238, 226, 0.07);
              white-space: nowrap;
              pointer-events: none;
              animation: ghostDrift 14s ease-in-out infinite alternate;
            "
          >
            Meridian
          </div>
          <div
            style="
              position: absolute;
              left: 0;
              right: 0;
              top: 48px;
              bottom: 185px;
              display: flex;
              align-items: center;
              justify-content: center;
            "
          >
            <div
              style="
                transform: scale(var(--comp-scale));
                display: flex;
                gap: 28px;
                align-items: center;
              "
            >
              <div
                style="
                  width: 250px;
                  background: #f4eee2;
                  border-radius: 14px;
                  padding: 18px;
                  display: flex;
                  flex-direction: column;
                  gap: 12px;
                  box-shadow: 0 40px 80px rgba(0, 0, 0, 0.45);
                  animation: floatY 7s ease-in-out infinite;
                "
              >
                <div
                  style="
                    aspect-ratio: 1;
                    border-radius: 8px;
                    background: linear-gradient(160deg, #c9a26b, #8a6438);
                    display: flex;
                    align-items: flex-end;
                    padding: 12px;
                    box-sizing: border-box;
                  "
                >
                  <span
                    style="
                      font-family: var(--serif);
                      font-style: italic;
                      font-size: 15px;
                      color: #f4eee2;
                    "
                    >No. 04</span
                  >
                </div>
                <div
                  style="
                    display: flex;
                    justify-content: space-between;
                    align-items: baseline;
                    color: #201c17;
                  "
                >
                  <span style="font-size: 13px; font-weight: 600">Candle No. 04 — Fig</span
                  ><span style="font-size: 12.5px">£38</span>
                </div>
                <div
                  style="
                    background: #201c17;
                    color: #f4eee2;
                    text-align: center;
                    font-size: 12px;
                    font-weight: 500;
                    padding: 10px;
                    border-radius: 999px;
                  "
                >
                  Add to bag
                </div>
              </div>
              <div
                style="
                  display: flex;
                  flex-direction: column;
                  gap: 14px;
                  animation: floatY2 8s ease-in-out infinite;
                "
              >
                <div style="display: flex; gap: 8px">
                  <div
                    data-io
                    data-final="scale(1)"
                    style="
                      width: 34px;
                      height: 34px;
                      border-radius: 50%;
                      background: #c9a26b;
                      opacity: 0;
                      transform: scale(0);
                      transition:
                        opacity 0.5s ease 0.5s,
                        transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) 0.5s;
                    "
                  />
                  <div
                    data-io
                    data-final="scale(1)"
                    style="
                      width: 34px;
                      height: 34px;
                      border-radius: 50%;
                      background: #8a6438;
                      opacity: 0;
                      transform: scale(0);
                      transition:
                        opacity 0.5s ease 0.62s,
                        transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) 0.62s;
                    "
                  />
                  <div
                    data-io
                    data-final="scale(1)"
                    style="
                      width: 34px;
                      height: 34px;
                      border-radius: 50%;
                      background: #f4eee2;
                      opacity: 0;
                      transform: scale(0);
                      transition:
                        opacity 0.5s ease 0.74s,
                        transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) 0.74s;
                    "
                  />
                  <div
                    data-io
                    data-final="scale(1)"
                    style="
                      width: 34px;
                      height: 34px;
                      border-radius: 50%;
                      background: #5a4a35;
                      opacity: 0;
                      transform: scale(0);
                      transition:
                        opacity 0.5s ease 0.86s,
                        transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) 0.86s;
                    "
                  />
                </div>
                <div
                  data-io
                  data-final="translateX(0)"
                  style="
                    background: rgba(244, 238, 226, 0.08);
                    border: 1px solid rgba(244, 238, 226, 0.15);
                    border-radius: 10px;
                    padding: 14px 18px;
                    color: #f4eee2;
                    opacity: 0;
                    transform: translateX(-28px);
                    transition:
                      opacity 0.7s ease 1s,
                      transform 0.8s cubic-bezier(0.16, 1, 0.3, 1) 1s;
                  "
                >
                  <div style="font-family: var(--serif); font-style: italic; font-size: 22px">
                    Meridian
                  </div>
                  <div
                    style="font-size: 10px; letter-spacing: 0.22em; opacity: 0.6; margin-top: 2px"
                  >
                    HOME FRAGRANCE — EST. 2026
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div
            style="
              position: absolute;
              inset: 0;
              background: linear-gradient(
                to top,
                rgba(16, 14, 11, 0.8) 0%,
                rgba(16, 14, 11, 0.1) 45%,
                transparent 70%
              );
            "
          />
        </div>
        <div
          style="
            position: absolute;
            top: 84px;
            right: 48px;
            font-size: 13px;
            color: rgba(255, 255, 255, 0.85);
            font-family: ui-monospace, Menlo, monospace;
          "
        >
          01 / 05
        </div>
        <div
          style="
            position: absolute;
            left: 48px;
            right: 48px;
            bottom: 56px;
            display: flex;
            justify-content: space-between;
            align-items: flex-end;
            gap: 24px;
            color: #fafaf8;
          "
        >
          <div
            data-io
            style="
              display: flex;
              flex-direction: column;
              gap: 12px;
              opacity: 0;
              transform: translateY(30px);
              transition:
                opacity 0.9s cubic-bezier(0.16, 1, 0.3, 1) 0.2s,
                transform 0.9s cubic-bezier(0.16, 1, 0.3, 1) 0.2s;
            "
          >
            <span style="font-size: 13px; color: rgba(255, 255, 255, 0.75)"
              >Brand &amp; web · Consumer goods · 2026</span
            >
            <h2
              style="
                margin: 0;
                font-size: 54px;
                line-height: 1.02;
                font-weight: 500;
                letter-spacing: -0.035em;
              "
            >
              A fragrance brand, lit from scratch
            </h2>
          </div>
          <span
            data-io
            style="
              background: #f4eee2;
              color: #201c17;
              font-family: var(--serif);
              font-style: italic;
              font-size: 17px;
              padding: 15px 30px;
              border-radius: 999px;
              white-space: nowrap;
              box-shadow: 0 12px 32px rgba(0, 0, 0, 0.35);
              opacity: 0;
              transform: translateY(30px);
              transition:
                opacity 0.9s cubic-bezier(0.16, 1, 0.3, 1) 0.35s,
                transform 0.9s cubic-bezier(0.16, 1, 0.3, 1) 0.35s;
            "
            >Read the Meridian story →</span
          >
        </div>
      </section>

      <!-- PANEL 02 — fintech dashboard -->
      <section
        @click="navigateTo('/work/w2')"
        style="
          position: sticky;
          top: 0;
          height: 100vh;
          overflow: hidden;
          cursor: pointer;
          background: #10141f;
        "
      >
        <div
          data-io
          style="
            position: absolute;
            inset: 0;
            opacity: 0;
            transform: scale(1.07);
            transition:
              opacity 1.1s cubic-bezier(0.16, 1, 0.3, 1),
              transform 1.4s cubic-bezier(0.16, 1, 0.3, 1);
          "
        >
          <div
            style="
              position: absolute;
              left: 0;
              right: 0;
              top: 48px;
              bottom: 185px;
              display: flex;
              align-items: center;
              justify-content: center;
            "
          >
            <div
              style="
                transform: scale(var(--comp-scale)) perspective(1200px) rotateX(6deg) rotateY(-6deg);
                width: 760px;
                background: #171c2a;
                border: 1px solid #262d40;
                border-radius: 14px;
                box-shadow: 0 50px 100px rgba(0, 0, 0, 0.5);
                overflow: hidden;
              "
            >
              <div
                style="
                  display: flex;
                  justify-content: space-between;
                  align-items: center;
                  padding: 14px 20px;
                  border-bottom: 1px solid #262d40;
                  color: #8f96ad;
                  font-size: 12px;
                "
              >
                <span style="font-weight: 600; color: #e8ebf4">Ledger — Operations</span>
                <div style="display: flex; gap: 14px">
                  <span>Overview</span
                  ><span
                    style="
                      color: #e8ebf4;
                      border-bottom: 1px solid oklch(0.65 0.17 262);
                      padding-bottom: 2px;
                    "
                    >Flows</span
                  ><span>Reports</span>
                </div>
              </div>
              <div
                style="
                  display: grid;
                  grid-template-columns: 1fr 1fr 1fr;
                  gap: 14px;
                  padding: 18px 20px 0;
                "
              >
                <div
                  data-io
                  data-trigger="ledger"
                  data-final="translateY(0)"
                  style="
                    background: #1c2233;
                    border-radius: 10px;
                    padding: 14px;
                    display: flex;
                    flex-direction: column;
                    gap: 4px;
                    opacity: 0;
                    transform: translateY(16px);
                    transition:
                      opacity 0.6s ease 0.35s,
                      transform 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.35s;
                  "
                >
                  <span style="font-size: 11px; color: #8f96ad">Cleared today</span
                  ><span
                    style="
                      font-family: var(--grotesk);
                      font-size: 22px;
                      color: #e8ebf4;
                      font-weight: 500;
                    "
                    >{{ ledgerA }}</span
                  ><span style="font-size: 11px; color: oklch(0.72 0.14 155)">▲ 12.4%</span>
                </div>
                <div
                  data-io
                  data-final="translateY(0)"
                  style="
                    background: #1c2233;
                    border-radius: 10px;
                    padding: 14px;
                    display: flex;
                    flex-direction: column;
                    gap: 4px;
                    opacity: 0;
                    transform: translateY(16px);
                    transition:
                      opacity 0.6s ease 0.5s,
                      transform 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.5s;
                  "
                >
                  <span style="font-size: 11px; color: #8f96ad">Pending review</span
                  ><span
                    style="
                      font-family: var(--grotesk);
                      font-size: 22px;
                      color: #e8ebf4;
                      font-weight: 500;
                    "
                    >{{ ledgerB }}</span
                  ><span style="font-size: 11px; color: #8f96ad">— steady</span>
                </div>
                <div
                  data-io
                  data-final="translateY(0)"
                  style="
                    background: #1c2233;
                    border-radius: 10px;
                    padding: 14px;
                    display: flex;
                    flex-direction: column;
                    gap: 4px;
                    opacity: 0;
                    transform: translateY(16px);
                    transition:
                      opacity 0.6s ease 0.65s,
                      transform 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.65s;
                  "
                >
                  <span style="font-size: 11px; color: #8f96ad">Time on task</span
                  ><span
                    style="
                      font-family: var(--grotesk);
                      font-size: 22px;
                      color: oklch(0.65 0.17 262);
                      font-weight: 500;
                    "
                    >{{ ledgerC }}</span
                  ><span style="font-size: 11px; color: #8f96ad">vs. legacy</span>
                </div>
              </div>
              <div
                style="
                  display: flex;
                  align-items: flex-end;
                  gap: 10px;
                  height: 120px;
                  padding: 20px 20px 18px;
                "
              >
                <div
                  v-for="(bar, i) in ledgerBars"
                  :key="i"
                  data-io
                  data-final="scaleY(1)"
                  :style="barStyle(bar)"
                />
              </div>
            </div>
          </div>
          <div
            style="
              position: absolute;
              inset: 0;
              background: linear-gradient(
                to top,
                rgba(10, 12, 19, 0.82) 0%,
                rgba(10, 12, 19, 0.1) 45%,
                transparent 70%
              );
            "
          />
        </div>
        <div
          style="
            position: absolute;
            top: 84px;
            right: 48px;
            font-size: 13px;
            color: rgba(255, 255, 255, 0.85);
            font-family: ui-monospace, Menlo, monospace;
          "
        >
          02 / 05
        </div>
        <div
          style="
            position: absolute;
            left: 48px;
            right: 48px;
            bottom: 56px;
            display: flex;
            justify-content: space-between;
            align-items: flex-end;
            gap: 24px;
            color: #fafaf8;
          "
        >
          <div
            data-io
            style="
              display: flex;
              flex-direction: column;
              gap: 12px;
              opacity: 0;
              transform: translateY(30px);
              transition:
                opacity 0.9s cubic-bezier(0.16, 1, 0.3, 1) 0.2s,
                transform 0.9s cubic-bezier(0.16, 1, 0.3, 1) 0.2s;
            "
          >
            <span style="font-size: 13px; color: rgba(255, 255, 255, 0.75)"
              >Product · Fintech · 2025</span
            >
            <h2
              style="
                margin: 0;
                font-size: 54px;
                line-height: 1.02;
                font-weight: 500;
                letter-spacing: -0.035em;
              "
            >
              An ops dashboard that got out of the way
            </h2>
          </div>
          <span
            data-io
            style="
              display: flex;
              gap: 10px;
              align-items: center;
              background: #171c2a;
              border: 1px solid #262d40;
              color: #e8ebf4;
              font-family: var(--grotesk);
              font-size: 13px;
              font-weight: 500;
              padding: 14px 24px;
              border-radius: 10px;
              white-space: nowrap;
              opacity: 0;
              transform: translateY(30px);
              transition:
                opacity 0.9s cubic-bezier(0.16, 1, 0.3, 1) 0.35s,
                transform 0.9s cubic-bezier(0.16, 1, 0.3, 1) 0.35s;
            "
          >
            <span
              style="width: 7px; height: 7px; border-radius: 50%; background: oklch(0.72 0.14 155)"
            />Open the case file <span style="color: oklch(0.72 0.14 262)">↗</span>
          </span>
        </div>
      </section>

      <!-- PANEL 03 — hospitality identity -->
      <section
        @click="navigateTo('/work/w3')"
        style="
          position: sticky;
          top: 0;
          height: 100vh;
          overflow: hidden;
          cursor: pointer;
          background: #14201b;
        "
      >
        <div
          data-io
          style="
            position: absolute;
            inset: 0;
            opacity: 0;
            transform: scale(1.07);
            transition:
              opacity 1.1s cubic-bezier(0.16, 1, 0.3, 1),
              transform 1.4s cubic-bezier(0.16, 1, 0.3, 1);
          "
        >
          <div
            style="
              position: absolute;
              left: 0;
              right: 0;
              top: 48px;
              bottom: 185px;
              display: flex;
              align-items: center;
              justify-content: center;
            "
          >
            <div
              style="
                transform: scale(var(--comp-scale));
                display: flex;
                align-items: center;
                gap: 56px;
              "
            >
              <div
                style="
                  display: flex;
                  flex-direction: column;
                  gap: 8px;
                  color: #ede8da;
                  text-align: right;
                "
              >
                <span
                  data-io
                  data-final="translateY(0)"
                  style="
                    font-family: var(--serif);
                    font-size: 64px;
                    line-height: 1;
                    opacity: 0;
                    transform: translateY(26px);
                    transition:
                      opacity 0.7s ease 0.35s,
                      transform 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.35s;
                  "
                  >Fern &amp; Co.</span
                >
                <span
                  data-io
                  data-final="translateY(0)"
                  style="
                    font-family: var(--serif);
                    font-style: italic;
                    font-size: 64px;
                    line-height: 1;
                    color: oklch(0.75 0.1 150);
                    opacity: 0;
                    transform: translateY(26px);
                    transition:
                      opacity 0.7s ease 0.55s,
                      transform 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.55s;
                  "
                  >Fern &amp; Co.</span
                >
                <span
                  data-io
                  data-final="translateY(0)"
                  style="
                    font-family: var(--grotesk);
                    font-size: 52px;
                    line-height: 1.2;
                    letter-spacing: 0.14em;
                    font-weight: 500;
                    opacity: 0;
                    transform: translateY(26px);
                    transition:
                      opacity 0.7s ease 0.75s,
                      transform 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.75s;
                  "
                  >FERN &amp; CO.</span
                >
              </div>
              <div
                data-io
                data-final="scaleY(1)"
                style="
                  width: 1px;
                  height: 280px;
                  background: rgba(237, 232, 218, 0.2);
                  transform-origin: top;
                  opacity: 0;
                  transform: scaleY(0);
                  transition:
                    opacity 0.5s ease 0.9s,
                    transform 0.9s cubic-bezier(0.16, 1, 0.3, 1) 0.9s;
                "
              />
              <div
                data-io
                data-final="perspective(900px) rotateY(0deg) rotate(2deg)"
                style="
                  width: 230px;
                  background: #ede8da;
                  color: #14201b;
                  border-radius: 6px;
                  padding: 26px 22px;
                  display: flex;
                  flex-direction: column;
                  gap: 14px;
                  box-shadow: 0 40px 80px rgba(0, 0, 0, 0.4);
                  opacity: 0;
                  transform: perspective(900px) rotateY(65deg) rotate(2deg);
                  transition:
                    opacity 0.7s ease 1.05s,
                    transform 1s cubic-bezier(0.16, 1, 0.3, 1) 1.05s;
                "
              >
                <div
                  style="
                    font-family: var(--serif);
                    font-style: italic;
                    font-size: 20px;
                    text-align: center;
                  "
                >
                  Fern &amp; Co.
                </div>
                <div style="width: 32px; height: 1px; background: #14201b; margin: 0 auto" />
                <div style="display: flex; flex-direction: column; gap: 9px; font-size: 11.5px">
                  <div style="display: flex; justify-content: space-between">
                    <span>Cured trout, rye</span><span>12</span>
                  </div>
                  <div style="display: flex; justify-content: space-between">
                    <span>Hen of the woods</span><span>14</span>
                  </div>
                  <div style="display: flex; justify-content: space-between">
                    <span>Aged beef, allium</span><span>28</span>
                  </div>
                </div>
                <div
                  style="font-size: 9px; letter-spacing: 0.2em; text-align: center; opacity: 0.55"
                >
                  MENU No. 12 — JULY
                </div>
              </div>
            </div>
          </div>
          <div
            style="
              position: absolute;
              inset: 0;
              background: linear-gradient(
                to top,
                rgba(11, 18, 15, 0.82) 0%,
                rgba(11, 18, 15, 0.1) 45%,
                transparent 70%
              );
            "
          />
        </div>
        <div
          style="
            position: absolute;
            top: 84px;
            right: 48px;
            font-size: 13px;
            color: rgba(255, 255, 255, 0.85);
            font-family: ui-monospace, Menlo, monospace;
          "
        >
          03 / 05
        </div>
        <div
          style="
            position: absolute;
            left: 48px;
            right: 48px;
            bottom: 56px;
            display: flex;
            justify-content: space-between;
            align-items: flex-end;
            gap: 24px;
            color: #fafaf8;
          "
        >
          <div
            data-io
            style="
              display: flex;
              flex-direction: column;
              gap: 12px;
              opacity: 0;
              transform: translateY(30px);
              transition:
                opacity 0.9s cubic-bezier(0.16, 1, 0.3, 1) 0.2s,
                transform 0.9s cubic-bezier(0.16, 1, 0.3, 1) 0.2s;
            "
          >
            <span style="font-size: 13px; color: rgba(255, 255, 255, 0.75)"
              >Identity · Hospitality · 2025</span
            >
            <h2
              style="
                margin: 0;
                font-size: 54px;
                line-height: 1.02;
                font-weight: 500;
                letter-spacing: -0.035em;
              "
            >
              One identity, five dining rooms
            </h2>
          </div>
          <span
            data-io
            style="
              display: flex;
              align-items: baseline;
              gap: 12px;
              color: #ede8da;
              font-family: var(--serif);
              font-size: 18px;
              white-space: nowrap;
              border-bottom: 1px dotted rgba(237, 232, 218, 0.6);
              padding-bottom: 6px;
              opacity: 0;
              transform: translateY(30px);
              transition:
                opacity 0.9s cubic-bezier(0.16, 1, 0.3, 1) 0.35s,
                transform 0.9s cubic-bezier(0.16, 1, 0.3, 1) 0.35s;
            "
          >
            <em>The full tasting</em
            ><span style="font-size: 13px; letter-spacing: 0.1em">— CASE No. 03 →</span>
          </span>
        </div>
      </section>

      <!-- PANEL 04 — architecture web -->
      <section
        @click="navigateTo('/work/w4')"
        style="
          position: sticky;
          top: 0;
          height: 100vh;
          overflow: hidden;
          cursor: pointer;
          background: #1b1c1e;
        "
      >
        <div
          data-io
          style="
            position: absolute;
            inset: 0;
            opacity: 0;
            transform: scale(1.07);
            transition:
              opacity 1.1s cubic-bezier(0.16, 1, 0.3, 1),
              transform 1.4s cubic-bezier(0.16, 1, 0.3, 1);
          "
        >
          <div
            style="
              position: absolute;
              inset: 0;
              background-image:
                linear-gradient(rgba(235, 235, 232, 0.05) 1px, transparent 1px),
                linear-gradient(90deg, rgba(235, 235, 232, 0.05) 1px, transparent 1px);
              background-size: 64px 64px;
            "
          />
          <div
            style="
              position: absolute;
              left: 0;
              right: 0;
              top: 48px;
              bottom: 185px;
              display: flex;
              align-items: center;
              justify-content: center;
            "
          >
            <div
              style="
                transform: scale(var(--comp-scale));
                display: flex;
                align-items: flex-end;
                gap: 18px;
              "
            >
              <div
                data-io
                data-final="scaleY(1)"
                style="
                  width: 80px;
                  height: 230px;
                  border: 1px solid rgba(235, 235, 232, 0.4);
                  border-bottom: none;
                  transform-origin: bottom;
                  opacity: 0;
                  transform: scaleY(0);
                  transition:
                    opacity 0.5s ease 0.35s,
                    transform 1s cubic-bezier(0.16, 1, 0.3, 1) 0.35s;
                "
              />
              <div
                data-io
                data-final="scaleY(1)"
                style="
                  width: 120px;
                  height: 300px;
                  border: 1px solid rgba(235, 235, 232, 0.7);
                  border-bottom: none;
                  position: relative;
                  background: rgba(235, 235, 232, 0.03);
                  transform-origin: bottom;
                  opacity: 0;
                  transform: scaleY(0);
                  transition:
                    opacity 0.5s ease 0.55s,
                    transform 1.1s cubic-bezier(0.16, 1, 0.3, 1) 0.55s;
                "
              >
                <div
                  style="
                    position: absolute;
                    top: 18px;
                    left: 14px;
                    right: 14px;
                    height: 1px;
                    background: rgba(235, 235, 232, 0.3);
                  "
                />
                <div
                  style="
                    position: absolute;
                    top: 56px;
                    left: 14px;
                    right: 14px;
                    height: 1px;
                    background: rgba(235, 235, 232, 0.3);
                  "
                />
                <div
                  style="
                    position: absolute;
                    top: 94px;
                    left: 14px;
                    right: 14px;
                    height: 1px;
                    background: rgba(235, 235, 232, 0.3);
                  "
                />
                <div
                  data-io
                  data-final="scaleX(1)"
                  style="
                    position: absolute;
                    bottom: -1px;
                    left: -8px;
                    right: -8px;
                    height: 1px;
                    background: oklch(0.65 0.17 262);
                    transform-origin: left;
                    transform: scaleX(0);
                    transition: transform 0.9s cubic-bezier(0.16, 1, 0.3, 1) 1.5s;
                    opacity: 1;
                  "
                />
              </div>
              <div
                data-io
                data-final="scaleY(1)"
                style="
                  width: 96px;
                  height: 180px;
                  border: 1px solid rgba(235, 235, 232, 0.4);
                  border-bottom: none;
                  transform-origin: bottom;
                  opacity: 0;
                  transform: scaleY(0);
                  transition:
                    opacity 0.5s ease 0.75s,
                    transform 0.9s cubic-bezier(0.16, 1, 0.3, 1) 0.75s;
                "
              />
              <div
                data-io
                data-final="translateY(0)"
                style="
                  display: flex;
                  flex-direction: column;
                  gap: 10px;
                  margin-left: 36px;
                  color: #ebebe8;
                  align-self: center;
                  opacity: 0;
                  transform: translateY(24px);
                  transition:
                    opacity 0.8s ease 1.1s,
                    transform 0.9s cubic-bezier(0.16, 1, 0.3, 1) 1.1s;
                "
              >
                <span
                  style="
                    font-family: var(--grotesk);
                    font-size: 12px;
                    letter-spacing: 0.24em;
                    color: rgba(235, 235, 232, 0.55);
                  "
                  >HALVORSEN ARKITEKTUR</span
                >
                <span
                  style="
                    font-size: 38px;
                    font-weight: 500;
                    letter-spacing: -0.02em;
                    line-height: 1.15;
                    max-width: 11ch;
                  "
                  >Buildings that hold their silence</span
                >
                <span
                  style="
                    font-size: 12px;
                    color: oklch(0.72 0.14 262);
                    border-bottom: 1px solid oklch(0.72 0.14 262);
                    padding-bottom: 3px;
                    width: fit-content;
                  "
                  >View practice →</span
                >
              </div>
            </div>
          </div>
          <div
            style="
              position: absolute;
              inset: 0;
              background: linear-gradient(
                to top,
                rgba(14, 15, 16, 0.82) 0%,
                rgba(14, 15, 16, 0.1) 45%,
                transparent 70%
              );
            "
          />
        </div>
        <div
          style="
            position: absolute;
            top: 84px;
            right: 48px;
            font-size: 13px;
            color: rgba(255, 255, 255, 0.85);
            font-family: ui-monospace, Menlo, monospace;
          "
        >
          04 / 05
        </div>
        <div
          style="
            position: absolute;
            left: 48px;
            right: 48px;
            bottom: 56px;
            display: flex;
            justify-content: space-between;
            align-items: flex-end;
            gap: 24px;
            color: #fafaf8;
          "
        >
          <div
            data-io
            style="
              display: flex;
              flex-direction: column;
              gap: 12px;
              opacity: 0;
              transform: translateY(30px);
              transition:
                opacity 0.9s cubic-bezier(0.16, 1, 0.3, 1) 0.2s,
                transform 0.9s cubic-bezier(0.16, 1, 0.3, 1) 0.2s;
            "
          >
            <span style="font-size: 13px; color: rgba(255, 255, 255, 0.75)"
              >Web · Architecture · 2025</span
            >
            <h2
              style="
                margin: 0;
                font-size: 54px;
                line-height: 1.02;
                font-weight: 500;
                letter-spacing: -0.035em;
              "
            >
              A site where the work does the talking
            </h2>
          </div>
          <span
            data-io
            style="
              font-family: var(--grotesk);
              font-size: 12px;
              letter-spacing: 0.22em;
              color: #ebebe8;
              border: 1px solid rgba(235, 235, 232, 0.5);
              padding: 15px 26px;
              white-space: nowrap;
              opacity: 0;
              transform: translateY(30px);
              transition:
                opacity 0.9s cubic-bezier(0.16, 1, 0.3, 1) 0.35s,
                transform 0.9s cubic-bezier(0.16, 1, 0.3, 1) 0.35s;
            "
            >DRAWING No. 04 — VIEW CASE</span
          >
        </div>
      </section>

      <!-- PANEL 05 — music motion -->
      <section
        @click="navigateTo('/work/w5')"
        style="
          position: sticky;
          top: 0;
          height: 100vh;
          overflow: hidden;
          cursor: pointer;
          background: #191323;
        "
      >
        <div
          data-io
          style="
            position: absolute;
            inset: 0;
            opacity: 0;
            transform: scale(1.07);
            transition:
              opacity 1.1s cubic-bezier(0.16, 1, 0.3, 1),
              transform 1.4s cubic-bezier(0.16, 1, 0.3, 1);
          "
        >
          <div
            style="
              position: absolute;
              top: 30%;
              left: 0;
              right: 0;
              overflow: hidden;
              pointer-events: none;
            "
          >
            <div
              style="
                display: flex;
                gap: 64px;
                white-space: nowrap;
                width: max-content;
                animation: drift 18s linear infinite;
                font-family: var(--grotesk);
                font-size: 110px;
                font-weight: 700;
                letter-spacing: -0.03em;
                color: rgba(238, 232, 246, 0.08);
              "
            >
              <span>NIGHT FREQUENCIES</span><span>NIGHT FREQUENCIES</span
              ><span>NIGHT FREQUENCIES</span>
            </div>
          </div>
          <div
            style="
              position: absolute;
              left: 0;
              right: 0;
              top: 48px;
              bottom: 185px;
              display: flex;
              align-items: center;
              justify-content: center;
            "
          >
            <div
              style="
                transform: scale(var(--comp-scale));
                display: flex;
                align-items: center;
                gap: 44px;
              "
            >
              <div style="position: relative; width: 64px; height: 64px">
                <div
                  style="
                    position: absolute;
                    inset: 0;
                    border-radius: 50%;
                    border: 1px solid oklch(0.68 0.19 305);
                    animation: ripple 2.4s ease-out infinite;
                  "
                />
                <div
                  style="
                    position: absolute;
                    inset: 0;
                    border-radius: 50%;
                    border: 1px solid oklch(0.68 0.19 305);
                    animation: ripple 2.4s ease-out 1.2s infinite;
                  "
                />
                <div
                  data-io
                  data-final="scale(1)"
                  style="
                    position: absolute;
                    inset: 0;
                    border-radius: 50%;
                    background: oklch(0.68 0.19 305);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: #191323;
                    font-size: 20px;
                    box-shadow: 0 0 60px oklch(0.6 0.2 305 / 0.5);
                    opacity: 0;
                    transform: scale(0);
                    transition:
                      opacity 0.4s ease 0.4s,
                      transform 0.7s cubic-bezier(0.34, 1.56, 0.64, 1) 0.4s;
                  "
                >
                  ▶
                </div>
              </div>
              <div style="display: flex; align-items: center; gap: 7px; height: 130px">
                <div v-for="(eqBar, i) in eqBars" :key="i" :style="eqStyle(eqBar)" />
              </div>
              <div style="display: flex; flex-direction: column; gap: 6px; color: #eee8f6">
                <span
                  data-io
                  data-final="translateX(0) skewX(0deg)"
                  style="
                    font-family: var(--grotesk);
                    font-size: 26px;
                    font-weight: 700;
                    letter-spacing: -0.01em;
                    opacity: 0;
                    transform: translateX(40px) skewX(-12deg);
                    transition:
                      opacity 0.6s ease 0.55s,
                      transform 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.55s;
                  "
                  >NIGHT FREQUENCIES</span
                >
                <span
                  data-io
                  data-final="translateX(0)"
                  style="
                    font-size: 12.5px;
                    color: rgba(238, 232, 246, 0.55);
                    opacity: 0;
                    transform: translateX(24px);
                    transition:
                      opacity 0.6s ease 0.75s,
                      transform 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.75s;
                  "
                  >Release ident · 00:12 loop · placeholder label</span
                >
              </div>
            </div>
          </div>
          <div
            style="
              position: absolute;
              inset: 0;
              background: linear-gradient(
                to top,
                rgba(15, 11, 20, 0.82) 0%,
                rgba(15, 11, 20, 0.1) 45%,
                transparent 70%
              );
            "
          />
        </div>
        <div
          style="
            position: absolute;
            top: 84px;
            right: 48px;
            font-size: 13px;
            color: rgba(255, 255, 255, 0.85);
            font-family: ui-monospace, Menlo, monospace;
          "
        >
          05 / 05
        </div>
        <div
          style="
            position: absolute;
            left: 48px;
            right: 48px;
            bottom: 56px;
            display: flex;
            justify-content: space-between;
            align-items: flex-end;
            gap: 24px;
            color: #fafaf8;
          "
        >
          <div
            data-io
            style="
              display: flex;
              flex-direction: column;
              gap: 12px;
              opacity: 0;
              transform: translateY(30px);
              transition:
                opacity 0.9s cubic-bezier(0.16, 1, 0.3, 1) 0.2s,
                transform 0.9s cubic-bezier(0.16, 1, 0.3, 1) 0.2s;
            "
          >
            <span style="font-size: 13px; color: rgba(255, 255, 255, 0.75)"
              >Motion · Music · 2024</span
            >
            <h2
              style="
                margin: 0;
                font-size: 54px;
                line-height: 1.02;
                font-weight: 500;
                letter-spacing: -0.035em;
              "
            >
              A motion language for an independent label
            </h2>
          </div>
          <span
            data-io
            style="
              display: flex;
              gap: 12px;
              align-items: center;
              background: oklch(0.68 0.19 305);
              color: #191323;
              font-family: var(--grotesk);
              font-size: 13px;
              font-weight: 700;
              letter-spacing: 0.08em;
              padding: 15px 28px;
              border-radius: 999px;
              white-space: nowrap;
              box-shadow: 0 0 40px oklch(0.6 0.2 305 / 0.4);
              opacity: 0;
              transform: translateY(30px);
              transition:
                opacity 0.9s cubic-bezier(0.16, 1, 0.3, 1) 0.35s,
                transform 0.9s cubic-bezier(0.16, 1, 0.3, 1) 0.35s;
            "
            >▶ PLAY THE CASE STUDY</span
          >
        </div>
      </section>
    </div>

    <div
      style="
        background: var(--paper);
        position: relative;
        display: flex;
        justify-content: center;
        padding: 56px 48px;
      "
    >
      <NuxtLink
        to="/work"
        style="
          font-size: 14px;
          font-weight: 500;
          text-decoration: none;
          color: inherit;
          border-bottom: 1px solid var(--ink);
          padding-bottom: 3px;
        "
        >View all eight projects →</NuxtLink
      >
    </div>

    <div
      data-io
      style="
        border-top: 1px solid var(--line);
        padding: 76px 48px;
        display: flex;
        flex-direction: column;
        gap: 22px;
        align-items: center;
        text-align: center;
        opacity: 0;
        transform: translateY(30px);
        transition:
          opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1),
          transform 0.8s cubic-bezier(0.16, 1, 0.3, 1);
      "
    >
      <span style="font-size: 13px; color: var(--blue); font-weight: 500"
        >Two slots open for Q3</span
      >
      <h2
        style="
          margin: 0;
          font-size: 40px;
          font-weight: 500;
          letter-spacing: -0.03em;
          max-width: 22ch;
          text-wrap: balance;
        "
      >
        The next thing we make could be yours.
      </h2>
      <NuxtLink
        to="/contact"
        style="
          margin-top: 6px;
          background: var(--ink);
          color: #fafaf8;
          font-size: 14px;
          font-weight: 500;
          padding: 15px 32px;
          border-radius: 999px;
          text-decoration: none;
        "
        >Start a project</NuxtLink
      >
    </div>
  </main>
</template>

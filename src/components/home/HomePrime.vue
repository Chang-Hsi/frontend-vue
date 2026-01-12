<!-- src/components/home/HomeAchievements.vue -->
<template>
  <section
    id="home-achievements"
    class="relative w-full overflow-hidden bg-[#f3f3f3] py-16 sm:py-20"
    role="region"
    :aria-label="t('homeAchievements.aria')"
    ref="rootEl"
  >
    <div
      class="absolute inset-0 bg-center bg-no-repeat"
      :style="bgStyle"
      aria-hidden="true"
    ></div>

    <div class="absolute inset-0 bg-white/70" aria-hidden="true"></div>

    <div class="relative mx-auto flex w-full max-w-[1200px] flex-col px-6">
      <h2
        class="text-center text-[30px] font-extrabold tracking-[0.14em] text-[#2b2b2b] sm:text-[34px]"
      >
        {{ t("homeAchievements.title") }}
      </h2>

      <div
        class="mt-12 flex w-full flex-col items-center justify-center gap-10 sm:mt-14 sm:flex-row sm:gap-10"
      >
        <div
          v-for="item in stats"
          :key="item.key"
          class="flex w-full max-w-[360px] flex-col items-center justify-center rounded-2xl bg-white/0 px-4 py-6 text-center"
        >
          <div class="flex items-end gap-2">
            <div
              class="text-[56px] font-extrabold leading-none text-[#0c4aa6] sm:text-[64px]"
            >
              {{ display[item.key] }}
            </div>

            <div
              class="pb-2 text-[20px] font-bold leading-none text-[#0c4aa6] sm:text-[22px]"
            >
              {{ t(item.unitKey) }}
            </div>
          </div>

          <div
            class="mt-4 text-[22px] font-bold tracking-[0.12em] text-[#2b2b2b] sm:text-[24px]"
          >
            {{ t(item.labelKey) }}
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, reactive, ref } from "vue";
import { useI18n } from "vue-i18n";

const { t } = useI18n();

const rootEl = ref(null);

const bgStyle = computed(() => ({
  backgroundImage:
    "url(https://i.pinimg.com/736x/3c/fc/01/3cfc01d6e3ac61e87e1cbc18214eac5c.jpg)",
  backgroundSize: "cover",
}));

const stats = computed(() => [
  {
    key: "patents",
    value: 12,
    unitKey: "homeAchievements.unit.item",
    labelKey: "homeAchievements.patents",
  },
  {
    key: "years",
    value: 20,
    unitKey: "homeAchievements.unit.yearsPlus",
    labelKey: "homeAchievements.team",
  },
  {
    key: "integrations",
    value: 555,
    unitKey: "homeAchievements.unit.item",
    labelKey: "homeAchievements.integration",
  },
]);

const display = reactive({
  patents: 0,
  years: 0,
  integrations: 0,
});

let hasPlayed = false;
let io = null;
let rafIds = [];

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

function stopAll() {
  rafIds.forEach((id) => window.cancelAnimationFrame(id));
  rafIds = [];
}

function formatInt(n) {
  return Math.max(0, Math.round(Number(n) || 0));
}

function animateCount(key, from, to, durationMs) {
  const startAt = performance.now();
  const diff = to - from;

  const tick = (now) => {
    const t01 = Math.min(1, (now - startAt) / durationMs);
    const eased = 1 - Math.pow(1 - t01, 3);
    const current = from + diff * eased;
    display[key] = formatInt(current);

    if (t01 < 1) {
      const id = window.requestAnimationFrame(tick);
      rafIds.push(id);
    } else {
      display[key] = formatInt(to);
    }
  };

  const id = window.requestAnimationFrame(tick);
  rafIds.push(id);
}

function playOnce() {
  if (hasPlayed) return;
  hasPlayed = true;

  stopAll();

  if (prefersReducedMotion()) {
    stats.value.forEach((s) => {
      display[s.key] = formatInt(s.value);
    });
    return;
  }

  stats.value.forEach((s) => {
    display[s.key] = 0;
  });

  stats.value.forEach((s) => {
    const to = formatInt(s.value);
    const duration = to >= 200 ? 900 : 750;
    animateCount(s.key, 0, to, duration);
  });
}

onMounted(() => {
  io = new IntersectionObserver(
    (entries) => {
      const entry = entries[0];
      if (entry && entry.isIntersecting) playOnce();
    },
    { threshold: 0.35 }
  );

  if (rootEl.value) io.observe(rootEl.value);
});

onBeforeUnmount(() => {
  stopAll();
  if (io && rootEl.value) io.unobserve(rootEl.value);
  if (io) io.disconnect();
  io = null;
});
</script>

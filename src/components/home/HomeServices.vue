<!-- src/components/home/HomeServices.vue -->
<template>
  <section id="home-services" class="w-full bg-white py-10">
    <div class="mx-auto flex w-full max-w-[1200px] flex-col items-center px-6 py-16">
      <h2 class="text-center text-[32px] font-extrabold tracking-[0.08em] text-[#2b2b2b]">
        {{ t("homeServices.title") }}
      </h2>

      <div class="relative mt-12 flex w-full items-center">
        <button
          type="button"
          class="absolute left-[-18px] top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-[#0c4aa6] bg-white/80 text-[#0c4aa6] backdrop-blur-sm transition hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0c4aa6] focus-visible:ring-offset-2 sm:flex"
          :aria-label="t('homeServices.prev')"
          @click="prev"
        >
          <span class="text-[28px] leading-none" aria-hidden="true">‹</span>
        </button>

        <div class="w-full overflow-hidden">
          <div
            class="flex items-stretch gap-5 transition-transform duration-700 ease-out"
            :style="trackStyle"
            @mouseenter="pause"
            @mouseleave="resume"
          >
            <article
              v-for="item in loopedItems"
              :key="item.key"
              class="group relative shrink-0 overflow-hidden bg-[#0b1220] h-[420px] w-[270px] md:h-[380px] md:w-[270px] max-md:h-[360px] max-md:w-[78vw] max-sm:h-[320px] max-sm:w-[86vw]"
            >
              <div
                class="absolute inset-0"
                :style="{
                  backgroundImage: `url(${item.image})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  backgroundRepeat: 'no-repeat',
                }"
                aria-hidden="true"
              ></div>

              <div
                class="absolute inset-x-0 bottom-0 h-[120px] bg-gradient-to-t from-black/70 to-black/0"
                aria-hidden="true"
              ></div>

              <div
                class="absolute inset-x-0 bottom-0 flex w-full justify-center px-4 pb-6"
              >
                <div
                  class="text-center text-[22px] font-extrabold tracking-[0.08em] text-white md:text-[22px] max-md:text-[20px]"
                >
                  {{ item.title }}
                </div>
              </div>

              <div
                class="absolute inset-0 flex flex-col items-center justify-center px-7 text-center opacity-0 transition-opacity duration-200 ease-out group-hover:opacity-100"
              >
                <div
                  class="absolute inset-0 bg-[#0c4aa6]/70 backdrop-blur-md"
                  aria-hidden="true"
                ></div>

                <div class="relative flex w-full flex-col items-center">
                  <div
                    class="text-[22px] font-extrabold tracking-[0.08em] text-white md:text-[22px] max-md:text-[20px]"
                  >
                    {{ item.title }}
                  </div>

                  <div
                    v-if="item.desc"
                    class="mt-5 text-[14px] font-semibold leading-relaxed text-white/95 md:text-[14px] max-md:text-[14px]"
                  >
                    {{ item.desc }}
                  </div>

                  <button
                    v-if="item.to"
                    type="button"
                    class="mt-8 rounded-full border border-white/80 bg-white/10 px-7 py-2 text-[14px] font-bold text-white backdrop-blur-sm transition hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0c4aa6]"
                    @click="go(item.to)"
                  >
                    {{ t("homeServices.more") }}
                  </button>
                </div>
              </div>
            </article>
          </div>
        </div>

        <button
          type="button"
          class="absolute right-[-18px] top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-[#0c4aa6] bg-white/80 text-[#0c4aa6] backdrop-blur-sm transition hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0c4aa6] focus-visible:ring-offset-2 sm:flex"
          :aria-label="t('homeServices.next')"
          @click="next"
        >
          <span class="text-[28px] leading-none" aria-hidden="true">›</span>
        </button>
      </div>

      <div class="mt-10 flex items-center justify-center gap-3">
        <button
          v-for="n in dotCount"
          :key="n"
          type="button"
          class="h-[4px] w-[44px] rounded-full transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0c4aa6] focus-visible:ring-offset-2 max-sm:w-[32px]"
          :class="
            n - 1 === activeDot ? 'bg-[#0c4aa6]' : 'bg-[#d1d5db] hover:bg-[#9ca3af]'
          "
          :aria-label="t('homeServices.goToGroup', { n })"
          :aria-current="n - 1 === activeDot ? 'true' : 'false'"
          @click="jumpToDot(n - 1)"
        ></button>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import { useRouter } from "vue-router";
import { useI18n } from "vue-i18n";

const router = useRouter();
const { t } = useI18n();

const items = computed(() => [
  {
    key: "svc-1",
    title: t("homeServices.items.svc1.title"),
    desc: t("homeServices.items.svc1.desc"),
    image: "https://i.pinimg.com/1200x/37/e1/66/37e166a78c3e6b87b47eded596ef7b57.jpg",
    to: "/solutions/smart-building",
  },
  {
    key: "svc-2",
    title: t("homeServices.items.svc2.title"),
    desc: t("homeServices.items.svc2.desc"),
    image: "https://i.pinimg.com/1200x/6b/de/06/6bde060e5c6ac48fe399a9d795ba3a07.jpg",
    to: "/solutions/smart-energy",
  },
  {
    key: "svc-3",
    title: t("homeServices.items.svc3.title"),
    desc: t("homeServices.items.svc3.desc"),
    image: "https://i.pinimg.com/1200x/17/db/03/17db0393b895d25ce00476b20c87bc1f.jpg",
    to: "/solutions/carbon",
  },
  {
    key: "svc-4",
    title: t("homeServices.items.svc4.title"),
    desc: t("homeServices.items.svc4.desc"),
    image: "https://i.pinimg.com/736x/f0/89/93/f0899369d03565106bd3b4bcf5ed456e.jpg",
    to: "/solutions/digital-twins",
  },
  {
    key: "svc-5",
    title: t("homeServices.items.svc5.title"),
    desc: t("homeServices.items.svc5.desc"),
    image: "https://i.pinimg.com/736x/c9/24/69/c92469fcdeb47e44c9638c7d14a447dd.jpg",
    to: "/solutions/smart-fm",
  },
  {
    key: "svc-6",
    title: t("homeServices.items.svc6.title"),
    desc: t("homeServices.items.svc6.desc"),
    image: "https://i.pinimg.com/736x/2e/96/5a/2e965adff1d6c6371b1792fbff8557e3.jpg",
    to: "/solutions/building-management-platform",
  },
  {
    key: "svc-7",
    title: t("homeServices.items.svc7.title"),
    desc: t("homeServices.items.svc7.desc"),
    image: "https://i.pinimg.com/736x/82/ea/0e/82ea0e3dcd9e3f8189a6f567b1ffe262.jpg",
    to: "/solutions/industrial-park",
  },
  {
    key: "svc-8",
    title: t("homeServices.items.svc8.title"),
    desc: t("homeServices.items.svc8.desc"),
    image: "https://i.pinimg.com/1200x/1d/cd/53/1dcd53b49e9a589c75370a206680ae09.jpg",
    to: "/solutions/cloud-services",
  },
]);

const index = ref(0);
const isPaused = ref(false);
let timer = null;

const loopedItems = computed(() => [...items.value, ...items.value, ...items.value]);

const cardW = computed(() => {
  const w = window.innerWidth;

  if (w < 640) return 0;
  if (w < 768) return 0;
  if (w < 1024) return 300;
  return 270;
});

const gap = computed(() => {
  const w = window.innerWidth;
  if (w < 1024) return 20;
  return 20;
});

const trackStyle = computed(() => {
  const w = window.innerWidth;

  if (w < 1024) {
    const itemW = w < 640 ? Math.round(w * 0.86) : Math.round(w * 0.78);
    const x = (itemW + gap.value) * index.value;
    return { transform: `translateX(-${x}px)` };
  }

  const x = (cardW.value + gap.value) * index.value;
  return { transform: `translateX(-${x}px)` };
});

function normalize(i) {
  const len = items.value.length;
  if (i < 0) return (i % len) + len;
  return i % len;
}

function next() {
  index.value = normalize(index.value + 1);
}

function prev() {
  index.value = normalize(index.value - 1);
}

function go(to) {
  router.push(to);
}

function start() {
  stop();
  timer = window.setInterval(() => {
    if (isPaused.value) return;
    next();
  }, 5000);
}

function stop() {
  if (timer) window.clearInterval(timer);
  timer = null;
}

function pause() {
  isPaused.value = true;
}

function resume() {
  isPaused.value = false;
}

const dotGroupSize = 2;
const dotCount = computed(() => Math.ceil(items.value.length / dotGroupSize));
const activeDot = computed(() => Math.floor(index.value / dotGroupSize));

function jumpToDot(dotIdx) {
  index.value = normalize(dotIdx * dotGroupSize);
}

function onResize() {
  index.value = normalize(index.value);
}

onMounted(() => {
  start();
  window.addEventListener("resize", onResize);
});

onBeforeUnmount(() => {
  stop();
  window.removeEventListener("resize", onResize);
});
</script>

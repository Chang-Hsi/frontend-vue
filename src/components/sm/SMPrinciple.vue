<!-- src/components/solutions/SmartWhyBanner.vue -->
<template>
  <!-- HARD -->
  <section class="w-full" role="region" :aria-label="t('solutions.sm.hard.aria')">
    <div class="relative w-full overflow-hidden" :style="hardBgStyle">
      <div class="relative mx-auto flex w-full max-w-[1200px] flex-col px-6 py-25">
        <h2
          class="animate__animated animate__slideInUp text-center text-[32px] font-extrabold tracking-[0.08em] text-white md:text-[32px]"
          :id="hardTitleId"
        >
          {{ t("solutions.sm.hard.title") }}
        </h2>

        <div
          class="mt-12 flex w-full flex-wrap items-stretch justify-center gap-y-10"
          role="list"
          :aria-labelledby="hardTitleId"
        >
          <div
            v-for="(it, idx) in hardItems"
            :key="`sb-hard-${idx}`"
            class="flex w-full flex-col items-center text-center sm:w-[calc(50%-24px)] lg:w-[calc(20%-36px)]"
            role="listitem"
          >
            <div class="flex h-[142px] w-[142px] items-center justify-center">
              <img
                :src="it.icon"
                :alt="it.alt"
                class="h-[104px] w-[104px] object-contain"
                loading="lazy"
                decoding="async"
              />
            </div>

            <div
              class="mt-4 text-[18px] font-extrabold tracking-[0.06em] text-white w-[90px]"
            >
              {{ it.text }}
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from "vue";
import { useI18n } from "vue-i18n";

const { t } = useI18n();

const hardTitleId = "sm-hard-title";

const hardBgStyle = computed(() => ({
  backgroundImage:
    "url('https://i.pinimg.com/1200x/5c/8c/67/5c8c67d3c5a64d138c6f67689b73cb36.jpg')",
  backgroundSize: "cover",
  backgroundPosition: "center",
}));

const hardItems = computed(() => [
  {
    icon: "https://i.pinimg.com/736x/d6/11/f9/d611f9d685874ffb133f52e1403b427f.jpg",
    alt: t("solutions.sm.hard.items.h1.alt"),
    text: t("solutions.sm.hard.items.h1.text"),
  },
  {
    icon: "https://i.pinimg.com/736x/49/64/d5/4964d56f188f05dc3b9acce9aedd1f95.jpg",
    alt: t("solutions.sm.hard.items.h2.alt"),
    text: t("solutions.sm.hard.items.h2.text"),
  },
  {
    icon: "https://i.pinimg.com/736x/e6/44/f1/e644f1c1ab4533138592f2723b83ff48.jpg",
    alt: t("solutions.sm.hard.items.h3.alt"),
    text: t("solutions.sm.hard.items.h3.text"),
  },
  {
    icon: "https://i.pinimg.com/736x/b3/84/39/b384394a89ecc251feb161e77de911cf.jpg",
    alt: t("solutions.sm.hard.items.h4.alt"),
    text: t("solutions.sm.hard.items.h4.text"),
  },
]);
</script>

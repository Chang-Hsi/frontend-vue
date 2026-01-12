<!-- src/components/solutions/SmartWhyBanner.vue -->
<template>
  <!-- HARD -->
  <section class="w-full" role="region" :aria-label="t('solutions.ghg.hard.aria')">
    <div class="relative w-full overflow-hidden" :style="hardBgStyle">
      <div class="relative mx-auto flex w-full max-w-[1200px] flex-col px-6 py-25">
        <h2
          class="animate__animated animate__slideInUp text-center text-[32px] font-extrabold tracking-[0.08em] text-white md:text-[32px]"
          :id="hardTitleId"
        >
          {{ t("solutions.ghg.hard.title") }}
        </h2>

        <div
          class="mt-12 flex w-full flex-wrap items-stretch justify-center gap-x-2 gap-y-10"
          role="list"
          :aria-labelledby="hardTitleId"
        >
          <div
            v-for="(it, idx) in hardItems"
            :key="`sb-hard-${idx}`"
            class="flex w-full flex-col items-center text-center sm:w-[calc(50%-24px)] lg:w-[calc(25%-36px)]"
            role="listitem"
          >
            <div class="flex h-[92px] w-[92px] items-center justify-center">
              <img
                :src="it.icon"
                :alt="it.alt"
                class="h-[74px] w-[74px] object-contain"
                loading="lazy"
                decoding="async"
              />
            </div>

            <div
              class="mt-4 text-[18px] font-extrabold tracking-[0.06em] text-white w-[80px]"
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

const hardTitleId = "ghg-hard-title";

const hardBgStyle = computed(() => ({
  backgroundImage:
    "url('https://i.pinimg.com/1200x/5c/8c/67/5c8c67d3c5a64d138c6f67689b73cb36.jpg')",
  backgroundSize: "cover",
  backgroundPosition: "center",
}));

const hardItems = computed(() => [
  {
    icon: "https://ennowell.com/wp-content/uploads/2023/08/problem-01-icon.svg",
    alt: t("solutions.ghg.hard.items.h1.alt"),
    text: t("solutions.ghg.hard.items.h1.text"),
  },
  {
    icon: "https://ennowell.com/wp-content/uploads/2023/08/problem-02-icon.svg",
    alt: t("solutions.ghg.hard.items.h2.alt"),
    text: t("solutions.ghg.hard.items.h2.text"),
  },
  {
    icon: "https://ennowell.com/wp-content/uploads/2023/08/problem-03-icon.svg",
    alt: t("solutions.ghg.hard.items.h3.alt"),
    text: t("solutions.ghg.hard.items.h3.text"),
  },
]);
</script>

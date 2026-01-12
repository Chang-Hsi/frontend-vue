<!-- src/components/solutions/SmartWhyBanner.vue -->
<template>
  <!-- WHY -->
  <section class="w-full" role="region" :aria-label="t('solutions.carbon.why.aria')">
    <div class="relative w-full overflow-hidden" :style="whyBgStyle">
      <div class="relative mx-auto flex w-full max-w-[1200px] flex-col px-6 py-25">
        <h2
          class="animate__animated animate__slideInUp text-center text-[32px] font-extrabold tracking-[0.08em] text-white md:text-[32px]"
          :id="whyTitleId"
        >
          {{ t("solutions.carbon.why.title") }}
        </h2>

        <div
          class="mt-12 flex w-full flex-wrap items-stretch justify-center gap-x-2 gap-y-10"
          role="list"
          :aria-labelledby="whyTitleId"
        >
          <div
            v-for="(it, idx) in whyItems"
            :key="`sb-why-${idx}`"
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

            <div class="mt-4 text-[18px] font-extrabold tracking-[0.06em] text-white">
              {{ it.text }}
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- HARD -->
  <section class="w-full" role="region" :aria-label="t('solutions.carbon.hard.aria')">
    <div class="relative w-full overflow-hidden" :style="hardBgStyle">
      <div class="relative mx-auto flex w-full max-w-[1200px] flex-col px-6 py-25">
        <h2
          class="animate__animated animate__slideInUp text-center text-[32px] font-extrabold tracking-[0.08em] text-white md:text-[32px]"
          :id="hardTitleId"
        >
          {{ t("solutions.carbon.hard.title") }}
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

            <div class="mt-4 text-[18px] font-extrabold tracking-[0.06em] text-white">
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

const whyTitleId = "carbon-why-title";
const hardTitleId = "carbon-hard-title";

const whyBgStyle = computed(() => ({
  backgroundImage:
    "url('https://i.pinimg.com/736x/19/d8/34/19d834a1b14f513d5f39b02085a56892.jpg')",
  backgroundSize: "cover",
  backgroundPosition: "center",
}));

const hardBgStyle = computed(() => ({
  backgroundImage:
    "url('https://i.pinimg.com/1200x/5c/8c/67/5c8c67d3c5a64d138c6f67689b73cb36.jpg')",
  backgroundSize: "cover",
  backgroundPosition: "center",
}));

const whyItems = computed(() => [
  {
    icon: "https://ennowell.com/wp-content/uploads/2023/09/03-why-icon-01.svg",
    alt: t("solutions.carbon.why.items.i1.alt"),
    text: t("solutions.carbon.why.items.i1.text"),
  },
  {
    icon: "https://ennowell.com/wp-content/uploads/2023/09/03-why-icon-02.svg",
    alt: t("solutions.carbon.why.items.i2.alt"),
    text: t("solutions.carbon.why.items.i2.text"),
  },
  {
    icon: "https://ennowell.com/wp-content/uploads/2023/09/03-why-icon-03.svg",
    alt: t("solutions.carbon.why.items.i3.alt"),
    text: t("solutions.carbon.why.items.i3.text"),
  },
  {
    icon: "https://ennowell.com/wp-content/uploads/2023/09/03-why-icon-04.svg",
    alt: t("solutions.carbon.why.items.i4.alt"),
    text: t("solutions.carbon.why.items.i4.text"),
  },
]);

/**
 * hard 這段請你用新的 i18n key：
 * solutions.carbon.hard.items.h1~h4
 * 你圖示也可以先沿用 why 的 svg，之後換成 hard 專屬圖
 */
const hardItems = computed(() => [
  {
    icon: "https://ennowell.com/wp-content/uploads/2023/09/03-why-icon-01.svg",
    alt: t("solutions.carbon.hard.items.h1.alt"),
    text: t("solutions.carbon.hard.items.h1.text"),
  },
  {
    icon: "https://ennowell.com/wp-content/uploads/2023/09/03-why-icon-02.svg",
    alt: t("solutions.carbon.hard.items.h2.alt"),
    text: t("solutions.carbon.hard.items.h2.text"),
  },
  {
    icon: "https://ennowell.com/wp-content/uploads/2023/09/03-why-icon-03.svg",
    alt: t("solutions.carbon.hard.items.h3.alt"),
    text: t("solutions.carbon.hard.items.h3.text"),
  },
]);
</script>

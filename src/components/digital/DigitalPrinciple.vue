<!-- src/components/solutions/SmartWhyBanner.vue -->
<template>
  <!-- HARD -->
  <section class="w-full" role="region" :aria-label="t('solutions.digital.hard.aria')">
    <div class="relative w-full overflow-hidden" :style="hardBgStyle">
      <div class="relative mx-auto flex w-full max-w-[1200px] flex-col px-6 py-25">
        <h2
          class="animate__animated animate__slideInUp text-center text-[32px] font-extrabold tracking-[0.08em] text-white md:text-[32px]"
          :id="hardTitleId"
        >
          {{ t("solutions.digital.hard.title") }}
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
            <div class="flex h-[128px] w-[128px] items-center justify-center">
              <img
                :src="it.icon"
                :alt="it.alt"
                class="h-[128px] w-[128px] object-contain"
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

const hardTitleId = "digital-hard-title";

const hardBgStyle = computed(() => ({
  backgroundImage:
    "url('https://i.pinimg.com/736x/50/fc/99/50fc999340af03c820b39dd01d2bc119.jpg')",
  backgroundSize: "cover",
  backgroundPosition: "center",
}));

const hardItems = computed(() => [
  {
    icon: "https://ennowell.com/wp-content/uploads/2023/10/2-4_s3_icon01-2.svg",
    alt: t("solutions.digital.hard.items.h1.alt"),
    text: t("solutions.digital.hard.items.h1.text"),
  },
  {
    icon: "https://ennowell.com/wp-content/uploads/2023/10/2-4_s3_icon02-2.svg",
    alt: t("solutions.digital.hard.items.h2.alt"),
    text: t("solutions.digital.hard.items.h2.text"),
  },
  {
    icon: "https://ennowell.com/wp-content/uploads/2023/10/2-4_s3_icon03-2.svg",
    alt: t("solutions.digital.hard.items.h3.alt"),
    text: t("solutions.digital.hard.items.h3.text"),
  },
  {
    icon: "https://ennowell.com/wp-content/uploads/2023/10/2-4_s3_icon04_20231023.svg",
    alt: t("solutions.digital.hard.items.h4.alt"),
    text: t("solutions.digital.hard.items.h4.text"),
  },
]);
</script>

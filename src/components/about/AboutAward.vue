<!-- src/components/about/Aboutaward.vue -->
<template>
  <section
    class="w-full bg-white py-10"
    role="region"
    :aria-label="t('about.award.aria')"
  >
    <div class="mx-auto flex w-full max-w-[1200px] flex-col items-center px-6 py-16">
      <h2 class="text-center text-[32px] font-extrabold tracking-[0.08em] text-[#2b2b2b]">
        {{ t("about.award.title") }}
      </h2>

      <div class="mt-14 flex w-full flex-wrap justify-center gap-x-10 gap-y-10">
        <article
          v-for="card in cards"
          :key="card.key"
          class="relative w-full bg-white px-8 pt-5 pb-3 md:basis-[calc(50%-20px)] lg:basis-[calc(25%-30px)]"
          :aria-label="`${card.year} ${t(card.awardTitleKey)}`"
        >
          <svg
            class="pointer-events-none absolute inset-0 h-full w-full"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M0 0 H88 L100 12 V100 H12 L0 88 Z"
              fill="none"
              stroke="#d1d5db"
              stroke-width="1"
              vector-effect="non-scaling-stroke"
            />
          </svg>

          <div class="relative flex w-full flex-col items-center text-center">
            <img
              :src="troll"
              :alt="t(card.imageAltKey)"
              class="h-[102px] w-auto object-contain"
              loading="lazy"
              decoding="async"
            />

            <div
              class="mt-3 text-[34px] font-extrabold leading-none tracking-[0.06em] text-[#2b2b2b]"
            >
              {{ card.year }}
            </div>

            <div class="mt-3 flex flex-col text-[15px] leading-[1.8] text-[#404040]">
              <div
                v-for="(lineKey, i) in card.subtitleKeys"
                :key="`${card.key}-sub-${i}`"
              >
                {{ t(lineKey) }}
              </div>
            </div>

            <div class="mt-6 text-[18px] font-extrabold tracking-[0.04em] text-[#2b2b2b]">
              {{ t(card.awardTitleKey) }}
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from "vue";
import { useI18n } from "vue-i18n";
import troll from "@/assets/imgs/troll.png";

const { t } = useI18n();

const cards = computed(() => [
  {
    key: "a2025-1",
    year: "2025",
    imageAltKey: "about.award.cards.a2025_1.imageAlt",
    subtitleKeys: [
      "about.award.cards.a2025_1.sub1",
      "about.award.cards.a2025_1.sub2",
      "about.award.cards.a2025_1.sub3",
    ],
    awardTitleKey: "about.award.cards.a2025_1.awardTitle",
  },
  {
    key: "a2025-2",
    year: "2025",
    imageAltKey: "about.award.cards.a2025_2.imageAlt",
    subtitleKeys: ["about.award.cards.a2025_2.sub1", "about.award.cards.a2025_2.sub2"],
    awardTitleKey: "about.award.cards.a2025_2.awardTitle",
  },
  {
    key: "a2025-3",
    year: "2025",
    imageAltKey: "about.award.cards.a2025_3.imageAlt",
    subtitleKeys: ["about.award.cards.a2025_3.sub1", "about.award.cards.a2025_3.sub2"],
    awardTitleKey: "about.award.cards.a2025_3.awardTitle",
  },
  {
    key: "a2024-1",
    year: "2024",
    imageAltKey: "about.award.cards.a2024_1.imageAlt",
    subtitleKeys: ["about.award.cards.a2024_1.sub1", "about.award.cards.a2024_1.sub2"],
    awardTitleKey: "about.award.cards.a2024_1.awardTitle",
  },
  {
    key: "a2024-2",
    year: "2024",
    imageAltKey: "about.award.cards.a2024_2.imageAlt",
    subtitleKeys: [
      "about.award.cards.a2024_2.sub1",
      "about.award.cards.a2024_2.sub2",
      "about.award.cards.a2024_2.sub3",
    ],
    awardTitleKey: "about.award.cards.a2024_2.awardTitle",
  },
  {
    key: "a2024-3",
    year: "2024",
    imageAltKey: "about.award.cards.a2024_3.imageAlt",
    subtitleKeys: [
      "about.award.cards.a2024_3.sub1",
      "about.award.cards.a2024_3.sub2",
      "about.award.cards.a2024_3.sub3",
    ],
    awardTitleKey: "about.award.cards.a2024_3.awardTitle",
  },
  {
    key: "a2023-1",
    year: "2023",
    imageAltKey: "about.award.cards.a2023_1.imageAlt",
    subtitleKeys: [
      "about.award.cards.a2023_1.sub1",
      "about.award.cards.a2023_1.sub2",
      "about.award.cards.a2023_1.sub3",
    ],
    awardTitleKey: "about.award.cards.a2023_1.awardTitle",
  },
  {
    key: "a2019-1",
    year: "2019",
    imageAltKey: "about.award.cards.a2019_1.imageAlt",
    subtitleKeys: [
      "about.award.cards.a2019_1.sub1",
      "about.award.cards.a2019_1.sub2",
      "about.award.cards.a2019_1.sub3",
    ],
    awardTitleKey: "about.award.cards.a2019_1.awardTitle",
  },
  {
    key: "a2025-1",
    year: "2025",
    imageAltKey: "about.award.cards.a2025_1.imageAlt",
    subtitleKeys: [
      "about.award.cards.a2025_1.sub1",
      "about.award.cards.a2025_1.sub2",
      "about.award.cards.a2025_1.sub3",
    ],
    awardTitleKey: "about.award.cards.a2025_1.awardTitle",
  },
  {
    key: "a2025-2",
    year: "2025",
    imageAltKey: "about.award.cards.a2025_2.imageAlt",
    subtitleKeys: ["about.award.cards.a2025_2.sub1", "about.award.cards.a2025_2.sub2"],
    awardTitleKey: "about.award.cards.a2025_2.awardTitle",
  },
  {
    key: "a2025-3",
    year: "2025",
    imageAltKey: "about.award.cards.a2025_3.imageAlt",
    subtitleKeys: ["about.award.cards.a2025_3.sub1", "about.award.cards.a2025_3.sub2"],
    awardTitleKey: "about.award.cards.a2025_3.awardTitle",
  },
  {
    key: "a2024-1",
    year: "2024",
    imageAltKey: "about.award.cards.a2024_1.imageAlt",
    subtitleKeys: ["about.award.cards.a2024_1.sub1", "about.award.cards.a2024_1.sub2"],
    awardTitleKey: "about.award.cards.a2024_1.awardTitle",
  },
  {
    key: "a2024-2",
    year: "2024",
    imageAltKey: "about.award.cards.a2024_2.imageAlt",
    subtitleKeys: [
      "about.award.cards.a2024_2.sub1",
      "about.award.cards.a2024_2.sub2",
      "about.award.cards.a2024_2.sub3",
    ],
    awardTitleKey: "about.award.cards.a2024_2.awardTitle",
  },
  {
    key: "a2024-3",
    year: "2024",
    imageAltKey: "about.award.cards.a2024_3.imageAlt",
    subtitleKeys: [
      "about.award.cards.a2024_3.sub1",
      "about.award.cards.a2024_3.sub2",
      "about.award.cards.a2024_3.sub3",
    ],
    awardTitleKey: "about.award.cards.a2024_3.awardTitle",
  },
  {
    key: "a2023-1",
    year: "2023",
    imageAltKey: "about.award.cards.a2023_1.imageAlt",
    subtitleKeys: [
      "about.award.cards.a2023_1.sub1",
      "about.award.cards.a2023_1.sub2",
      "about.award.cards.a2023_1.sub3",
    ],
    awardTitleKey: "about.award.cards.a2023_1.awardTitle",
  },
  {
    key: "a2019-1",
    year: "2019",
    imageAltKey: "about.award.cards.a2019_1.imageAlt",
    subtitleKeys: [
      "about.award.cards.a2019_1.sub1",
      "about.award.cards.a2019_1.sub2",
      "about.award.cards.a2019_1.sub3",
    ],
    awardTitleKey: "about.award.cards.a2019_1.awardTitle",
  },
]);
</script>

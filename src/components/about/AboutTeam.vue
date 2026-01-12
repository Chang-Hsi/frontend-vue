<!-- src/components/about/AboutTeam.vue -->
<template>
  <section
    id="about-team"
    class="w-full bg-white pt-10"
    role="region"
    :aria-label="t('about.team.title')"
  >
    <div class="mx-auto flex w-full max-w-[1200px] flex-col items-center px-6 py-16">
      <!-- 標題區塊 -->
      <h2 class="text-center text-[32px] font-extrabold tracking-[0.08em] text-[#2b2b2b]">
        {{ t("about.team.title") }}
      </h2>

      <!-- 卡片區塊 -->
      <div class="mt-14 grid w-full grid-cols-1 gap-10 md:grid-cols-2">
        <article
          v-for="card in cards"
          :key="card.key"
          class="relative bg-white px-7 py-7"
          :aria-label="card.title"
        >
          <!-- 切角外框：用 clip-path -->
          <svg
            class="pointer-events-none absolute inset-0 h-full w-full"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M0 0 H90 L100 42 V100 H10 L0 58 Z"
              fill="none"
              stroke="#d1d5db"
              stroke-width="1"
              vector-effect="non-scaling-stroke"
            />
          </svg>

          <!-- 內容：水平 Flex -->
          <div class="relative flex w-full items-start gap-6">
            <!-- Icon 容器 -->
            <div
              class="flex h-[56px] w-[56px] shrink-0 items-center justify-center rounded-full border-2 border-[#0c4aa6] bg-white"
              aria-hidden="true"
            >
              <component :is="card.icon" class="h-7 w-7 text-[#0c4aa6]" />
            </div>

            <!-- 文字區 -->
            <div class="flex w-full flex-col">
              <h3 class="text-[22px] font-extrabold tracking-[0.06em] text-[#0c4aa6]">
                {{ card.title }}
              </h3>
              <p class="mt-3 text-[15px] font-semibold leading-[2] text-[#404040]">
                {{ card.desc }}
              </p>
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

/**
 * Heroicons（outline）
 * 你專案若沒裝 heroicons：npm i @heroicons/vue
 */
import {
  AcademicCapIcon,
  CodeBracketSquareIcon,
  Squares2X2Icon,
  WrenchScrewdriverIcon,
} from "@heroicons/vue/24/outline";

const { t } = useI18n();

const cards = computed(() => [
  {
    key: "team-1",
    icon: AcademicCapIcon,
    title: t("about.team.card1Title"),
    desc: t("about.team.card1Desc"),
  },
  {
    key: "team-2",
    icon: CodeBracketSquareIcon,
    title: t("about.team.card2Title"),
    desc: t("about.team.card2Desc"),
  },
  {
    key: "team-3",
    icon: Squares2X2Icon,
    title: t("about.team.card3Title"),
    desc: t("about.team.card3Desc"),
  },
  {
    key: "team-4",
    icon: WrenchScrewdriverIcon,
    title: t("about.team.card4Title"),
    desc: t("about.team.card4Desc"),
  },
]);
</script>

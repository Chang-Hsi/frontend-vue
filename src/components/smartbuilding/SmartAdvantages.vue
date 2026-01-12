<!-- src/components/solutions/SmartAdvantages.vue -->
<template>
  <section
    class="w-full bg-white"
    role="region"
    :aria-label="t('solutions.smartBuilding.advantages.aria')"
  >
    <div class="relative w-full overflow-hidden" :style="bgStyle">
      <!-- 讓背景更柔一點 -->
      <div class="absolute inset-0 bg-white/70"></div>

      <div class="relative mx-auto flex w-full max-w-[1200px] flex-col px-6 py-16">
        <!-- 標題區塊 -->
        <h2
          class="text-center text-[32px] font-extrabold tracking-[0.08em] text-[#2b2b2b] md:text-[40px] mb-12"
        >
          {{ t("solutions.smartBuilding.advantages.title") }}
        </h2>

        <!-- 卡片區塊：3欄×2列（RWD） -->
        <div
          class="mt-14 flex w-full flex-wrap justify-center gap-x-10 gap-y-28"
          role="list"
          :aria-label="t('solutions.smartBuilding.advantages.listAria')"
        >
          <article
            v-for="card in cards"
            :key="card.key"
            class="relative flex w-full flex-col items-center bg-white px-10 pb-10 pt-14 shadow-[0_14px_30px_rgba(0,0,0,0.12)] sm:w-[calc(50%-20px)] lg:w-[calc(33.333%-27px)]"
            role="listitem"
            :aria-label="card.title"
          >
            <!-- 菱形徽章：壓在卡片上緣 -->
            <div class="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2">
              <div
                class="flex h-[84px] w-[84px] rotate-45 items-center justify-center rounded-[18px] shadow-[0_14px_26px_rgba(0,0,0,0.22)]"
                :style="badgeStyle"
                aria-hidden="true"
              >
                <div class="-rotate-45">
                  <component :is="card.icon" class="h-10 w-10 text-white" />
                </div>
              </div>
            </div>

            <!-- 文字 -->
            <div class="mt-2 pb-6 text-center max-w-[220px]">
              <div class="text-[24px] font-extrabold tracking-[0.06em] text-[#0c4aa6]">
                {{ card.title }}
              </div>

              <div class="mt-5 text-left text-[15px] leading-[2] text-[#404040]">
                {{ card.desc }}
              </div>
            </div>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from "vue";
import { useI18n } from "vue-i18n";

/* Heroicons（solid） */
import {
  Squares2X2Icon,
  EyeIcon,
  BellAlertIcon,
  BoltIcon,
  Cog6ToothIcon,
  ChartBarSquareIcon,
} from "@heroicons/vue/24/solid";

const { t } = useI18n();

const bgStyle = computed(() => ({
  backgroundImage:
    "url('https://i.pinimg.com/736x/ff/1f/7d/ff1f7defb30e7181b6fa19e939612dcf.jpg')",
  backgroundSize: "cover",
  backgroundPosition: "center",
}));

const badgeStyle = computed(() => ({
  backgroundImage: "linear-gradient(180deg, #0c73d9 0%, #2fb36c 100%)",
}));

const cards = computed(() => [
  {
    key: "a1",
    icon: Squares2X2Icon,
    title: t("solutions.smartBuilding.advantages.items.a1.title"),
    desc: t("solutions.smartBuilding.advantages.items.a1.desc"),
  },
  {
    key: "a2",
    icon: EyeIcon,
    title: t("solutions.smartBuilding.advantages.items.a2.title"),
    desc: t("solutions.smartBuilding.advantages.items.a2.desc"),
  },
  {
    key: "a3",
    icon: BellAlertIcon,
    title: t("solutions.smartBuilding.advantages.items.a3.title"),
    desc: t("solutions.smartBuilding.advantages.items.a3.desc"),
  },
  {
    key: "a4",
    icon: BoltIcon,
    title: t("solutions.smartBuilding.advantages.items.a4.title"),
    desc: t("solutions.smartBuilding.advantages.items.a4.desc"),
  },
  {
    key: "a5",
    icon: Cog6ToothIcon,
    title: t("solutions.smartBuilding.advantages.items.a5.title"),
    desc: t("solutions.smartBuilding.advantages.items.a5.desc"),
  },
  {
    key: "a6",
    icon: ChartBarSquareIcon,
    title: t("solutions.smartBuilding.advantages.items.a6.title"),
    desc: t("solutions.smartBuilding.advantages.items.a6.desc"),
  },
]);
</script>

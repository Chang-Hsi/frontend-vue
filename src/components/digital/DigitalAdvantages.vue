<!-- src/components/solutions/SmartAdvantages.vue -->
<template>
  <section class="w-full bg-white" role="region" :aria-label="t(`${keyBase}.aria`)">
    <div class="relative w-full overflow-hidden" :style="bgStyle">
      <div class="absolute inset-0 bg-white/75"></div>

      <div class="relative mx-auto flex w-full max-w-[1200px] flex-col px-6 py-16">
        <h2
          class="text-center text-[32px] font-extrabold tracking-[0.08em] text-[#2b2b2b] md:text-[40px]"
        >
          {{ t(`${keyBase}.title`) }}
        </h2>

        <div
          class="mt-12 flex w-full flex-wrap justify-center gap-x-8 gap-y-8 md:gap-x-10 md:gap-y-10"
          role="list"
          :aria-label="t(`${keyBase}.listAria`)"
        >
          <article
            v-for="card in cards"
            :key="card.key"
            class="flex w-full flex-col rounded-[10px] bg-white p-8 shadow-[0_14px_30px_rgba(0,0,0,0.12)] sm:w-[calc(50%-20px)] lg:w-[calc(33.333%-27px)]"
            role="listitem"
            :aria-label="card.title"
          >
            <div class="flex w-full items-start">
              <div class="relative">
                <span
                  class="absolute -right-1 -top-1 h-3 w-3 rounded-[3px] bg-[#64d74a]"
                  aria-hidden="true"
                ></span>

                <div
                  class="flex h-22 w-22 items-center justify-center rounded-[10px] bg-[#f4f8ff]"
                >
                  <component
                    :is="card.icon"
                    class="h-full text-[#0c4aa6]"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </div>

            <h3
              class="mt-6 whitespace-pre-line text-left text-[22px] font-extrabold tracking-[0.06em] text-[#0c4aa6]"
            >
              {{ card.title }}
            </h3>

            <p class="mt-4 text-left text-[15px] leading-[2] text-[#404040]">
              {{ card.desc }}
            </p>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from "vue";
import { useI18n } from "vue-i18n";

import {
  CubeTransparentIcon,
  AdjustmentsHorizontalIcon,
  ExclamationTriangleIcon,
  BoltIcon,
  CurrencyDollarIcon,
} from "@heroicons/vue/24/outline";

const { t } = useI18n();

/*
  你現在 i18n 放的路徑如果不是 solutions.digital.advantages
  這行改成你的實際路徑即可，例如：
  const keyBase = "solutions.sm.advantages";
*/
const keyBase = "solutions.digital.advantages";

const bgStyle = computed(() => ({
  backgroundImage:
    "url('https://i.pinimg.com/736x/ff/1f/7d/ff1f7defb30e7181b6fa19e939612dcf.jpg')",
  backgroundSize: "cover",
  backgroundPosition: "center",
}));

const cards = computed(() => [
  {
    key: "a1",
    icon: CubeTransparentIcon,
    title: t(`${keyBase}.items.a1.title`),
    desc: t(`${keyBase}.items.a1.desc`),
  },
  {
    key: "a2",
    icon: AdjustmentsHorizontalIcon,
    title: t(`${keyBase}.items.a2.title`),
    desc: t(`${keyBase}.items.a2.desc`),
  },
  {
    key: "a3",
    icon: ExclamationTriangleIcon,
    title: t(`${keyBase}.items.a3.title`),
    desc: t(`${keyBase}.items.a3.desc`),
  },
  {
    key: "a4",
    icon: BoltIcon,
    title: t(`${keyBase}.items.a4.title`),
    desc: t(`${keyBase}.items.a4.desc`),
  },
  {
    key: "a5",
    icon: CurrencyDollarIcon,
    title: t(`${keyBase}.items.a5.title`),
    desc: t(`${keyBase}.items.a5.desc`),
  },
]);
</script>

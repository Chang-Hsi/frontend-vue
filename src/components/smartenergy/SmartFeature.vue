<!-- src/components/smartEnergy/SmartFeature.vue -->
<template>
  <section
    class="w-full"
    role="region"
    :aria-label="t('solutions.smartEnergy.features.aria')"
  >
    <div class="relative w-full overflow-hidden bg-white" :style="bgStyle">
      <div class="relative mx-auto flex w-full max-w-[1200px] flex-col px-6 pb-20">
        <h2
          class="pt-20 text-center text-[32px] font-extrabold tracking-[0.08em] text-black"
          :id="titleId"
        >
          {{ t("solutions.smartEnergy.features.title") }}
        </h2>

        <div class="relative mt-16 w-full">
          <div
            class="pointer-events-none absolute top-0 bottom-0 hidden w-px -translate-x-1/2 bg-[#d9d9d9] md:block"
            :style="{ left: dividerLeftStyle }"
            aria-hidden="true"
          ></div>

          <ol
            class="flex w-full flex-col"
            role="list"
            :aria-labelledby="titleId"
            :aria-label="t('solutions.smartEnergy.features.listAria')"
          >
            <li
              v-for="(item, index) in features"
              :key="item.no"
              class="flex w-full flex-col items-stretch gap-8 sm:gap-10 md:flex-row md:gap-8"
              :class="index === 0 ? '' : 'mt-12 sm:mt-16'"
              role="listitem"
              :aria-label="
                t('solutions.smartEnergy.features.itemAria', {
                  no: pad2(item.no),
                  title: item.title,
                })
              "
            >
              <template v-if="isOdd(item.no)">
                <div class="flex w-full flex-col md:w-[46%]">
                  <div class="flex w-full items-start gap-4 sm:gap-6">
                    <div
                      class="shrink-0 text-[64px] font-extrabold leading-none text-[#bdbdbd] sm:text-[80px] md:text-[96px]"
                      aria-hidden="true"
                    >
                      {{ pad2(item.no) }}.
                    </div>

                    <div class="flex min-w-0 flex-col pt-2 sm:pt-3">
                      <h3
                        class="text-[18px] font-extrabold tracking-[0.08em] text-[#0c4aa6] sm:text-[20px] md:text-[22px]"
                        :id="itemHeadingId(item.no)"
                      >
                        {{ item.title }} /
                      </h3>

                      <p
                        class="mt-3 text-[15px] leading-[2] tracking-[0.06em] text-[#3a3a3a] sm:mt-4 sm:text-[16px]"
                        :id="itemDescId(item.no)"
                      >
                        {{ item.desc }}
                      </p>
                    </div>
                  </div>
                </div>

                <div
                  class="relative hidden w-[84px] items-stretch justify-center md:flex"
                  aria-hidden="true"
                >
                  <div
                    class="absolute left-1/2 top-1/2 flex h-6 w-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-slate-300"
                  >
                    <ChevronRightIcon class="h-5 w-5 text-white" aria-hidden="true" />
                  </div>
                </div>

                <div
                  class="relative flex w-full items-center justify-center md:hidden"
                  aria-hidden="true"
                >
                  <div class="h-px w-full bg-[#d9d9d9]"></div>
                  <div
                    class="absolute flex h-9 w-9 items-center justify-center rounded-full bg-white ring-1 ring-[#d9d9d9] shadow-[0_6px_18px_rgba(0,0,0,0.12)]"
                  >
                    <ChevronRightIcon class="h-5 w-5 text-[#9a9a9a]" aria-hidden="true" />
                  </div>
                </div>

                <div class="w-full md:flex-1">
                  <div
                    class="relative w-full overflow-hidden rounded-[10px] bg-white ring-1 ring-black/5 shadow-[0_16px_32px_rgba(0,0,0,0.18)]"
                    role="group"
                    :aria-labelledby="itemHeadingId(item.no)"
                    :aria-describedby="itemDescId(item.no)"
                  >
                    <img
                      class="h-auto w-full object-cover"
                      :src="item.image"
                      :alt="item.imageAlt"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                </div>
              </template>

              <template v-else>
                <div class="w-full md:w-[46%]">
                  <div
                    class="relative w-full overflow-hidden rounded-[10px] bg-white ring-1 ring-black/5 shadow-[0_16px_32px_rgba(0,0,0,0.18)]"
                    role="group"
                    :aria-labelledby="itemHeadingId(item.no)"
                    :aria-describedby="itemDescId(item.no)"
                  >
                    <img
                      class="h-auto w-full object-cover"
                      :src="item.image"
                      :alt="item.imageAlt"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                </div>

                <div
                  class="relative hidden w-[84px] items-stretch justify-center md:flex"
                  aria-hidden="true"
                >
                  <div
                    class="absolute left-1/2 top-1/2 flex h-6 w-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-slate-300"
                  >
                    <ChevronLeftIcon class="h-5 w-5 text-white" aria-hidden="true" />
                  </div>
                </div>

                <div
                  class="relative flex w-full items-center justify-center md:hidden"
                  aria-hidden="true"
                >
                  <div class="h-px w-full bg-[#d9d9d9]"></div>
                  <div
                    class="absolute flex h-9 w-9 items-center justify-center rounded-full bg-white ring-1 ring-[#d9d9d9] shadow-[0_6px_18px_rgba(0,0,0,0.12)]"
                  >
                    <ChevronLeftIcon class="h-5 w-5 text-[#9a9a9a]" aria-hidden="true" />
                  </div>
                </div>

                <div class="flex w-full flex-col md:flex-1">
                  <div class="flex w-full items-start gap-4 sm:gap-6">
                    <div
                      class="shrink-0 text-[64px] font-extrabold leading-none text-[#bdbdbd] sm:text-[80px] md:text-[96px]"
                      aria-hidden="true"
                    >
                      {{ pad2(item.no) }}.
                    </div>

                    <div class="flex min-w-0 flex-col pt-2 sm:pt-3">
                      <h3
                        class="text-[18px] font-extrabold tracking-[0.08em] text-[#0c4aa6] sm:text-[20px] md:text-[22px]"
                        :id="itemHeadingId(item.no)"
                      >
                        {{ item.title }} /
                      </h3>

                      <p
                        class="mt-3 text-[15px] leading-[2] tracking-[0.06em] text-[#3a3a3a] sm:mt-4 sm:text-[16px]"
                        :id="itemDescId(item.no)"
                      >
                        {{ item.desc }}
                      </p>
                    </div>
                  </div>
                </div>
              </template>
            </li>
          </ol>
        </div>

        <div class="h-10"></div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from "vue";
import { useI18n } from "vue-i18n";
import { ChevronRightIcon, ChevronLeftIcon } from "@heroicons/vue/24/solid";

const { t } = useI18n();

const titleId = "smart-energy-features-title";

const bgStyle = computed(() => {
  return {
    backgroundImage: "radial-gradient(rgba(0,0,0,0.04) 1px, transparent 1px)",
    backgroundSize: "10px 10px",
    backgroundPosition: "center",
  };
});

const featureSeed = [
  {
    no: 1,
    titleKey: "solutions.smartEnergy.features.items.f1.title",
    descKey: "solutions.smartEnergy.features.items.f1.desc",
    altKey: "solutions.smartEnergy.features.items.f1.alt",
    image: "https://i.pinimg.com/1200x/b6/5d/5e/b65d5ef0de965fbf0fd1013c9624e1aa.jpg",
  },
  {
    no: 2,
    titleKey: "solutions.smartEnergy.features.items.f2.title",
    descKey: "solutions.smartEnergy.features.items.f2.desc",
    altKey: "solutions.smartEnergy.features.items.f2.alt",
    image: "https://i.pinimg.com/736x/94/b7/8f/94b78f629dec2f7bb1d6cc89151b1c3a.jpg",
  },
  {
    no: 3,
    titleKey: "solutions.smartEnergy.features.items.f3.title",
    descKey: "solutions.smartEnergy.features.items.f3.desc",
    altKey: "solutions.smartEnergy.features.items.f3.alt",
    image: "https://i.pinimg.com/1200x/1f/92/95/1f92952972a6cd7a61a2d561d6defb94.jpg",
  },
  {
    no: 4,
    titleKey: "solutions.smartEnergy.features.items.f4.title",
    descKey: "solutions.smartEnergy.features.items.f4.desc",
    altKey: "solutions.smartEnergy.features.items.f4.alt",
    image: "https://i.pinimg.com/1200x/04/6f/bc/046fbceb2fde0c3ddfde339cc3fed021.jpg",
  },
  {
    no: 5,
    titleKey: "solutions.smartEnergy.features.items.f5.title",
    descKey: "solutions.smartEnergy.features.items.f5.desc",
    altKey: "solutions.smartEnergy.features.items.f5.alt",
    image: "https://i.pinimg.com/1200x/e2/22/49/e22249dc3d6e918ac1ffef2f30601c3b.jpg",
  },
];

const features = computed(() => {
  return featureSeed.map((f) => {
    return {
      no: f.no,
      title: t(f.titleKey),
      desc: t(f.descKey),
      image: f.image,
      imageAlt: t(f.altKey),
    };
  });
});

const leftTextWidthPercent = 46;
const middleColWidthPx = 84;
const rowGapPx = 32;

const dividerLeftStyle = computed(() => {
  return `calc(${leftTextWidthPercent}% + ${rowGapPx + middleColWidthPx / 2}px)`;
});

function isOdd(no) {
  return Number(no) % 2 === 1;
}
function pad2(no) {
  return String(Number(no)).padStart(2, "0");
}
function itemHeadingId(no) {
  return `smart-energy-feature-${pad2(no)}-title`;
}
function itemDescId(no) {
  return `smart-energy-feature-${pad2(no)}-desc`;
}
</script>

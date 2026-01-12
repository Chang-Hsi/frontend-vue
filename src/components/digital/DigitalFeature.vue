<!-- src/components/digital/SmartFeature.vue -->
<template>
  <section
    class="w-full"
    role="region"
    :aria-label="t('solutions.digital.features.aria')"
  >
    <div class="relative w-full overflow-hidden bg-white" :style="bgStyle">
      <div class="relative mx-auto flex w-full max-w-[980px] flex-col px-6 pb-16">
        <div class="relative mt-14 w-full">
          <ol
            class="flex w-full flex-col"
            role="list"
            :aria-labelledby="titleId"
            :aria-label="t('solutions.digital.features.listAria')"
          >
            <li
              v-for="(item, index) in features"
              :key="item.no"
              class="relative flex w-full flex-col items-stretch gap-8 md:flex-row md:items-center md:gap-12"
              :class="index === 0 ? '' : 'mt-12'"
              role="listitem"
              :aria-label="
                t('solutions.digital.features.itemAria', {
                  no: pad2(item.no),
                  title: item.title,
                })
              "
            >
              <div
                class="pointer-events-none absolute inset-0 hidden md:block"
                aria-hidden="true"
              >
                <svg
                  class="absolute left-1/2 top-1/2 w-[980px] -translate-x-1/2 -translate-y-1/2 opacity-[0.18]"
                  viewBox="0 0 1200 260"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  :class="isOdd(item.no) ? '' : 'scale-x-[-1]'"
                >
                  <path
                    d="M0 140 C 180 40, 360 240, 540 140 S 900 40, 1200 140"
                    stroke="#cfcfcf"
                    stroke-width="2"
                    stroke-linecap="round"
                  />
                  <path
                    d="M0 170 C 210 70, 390 270, 600 170 S 930 70, 1200 170"
                    stroke="#e0e0e0"
                    stroke-width="1.5"
                    stroke-linecap="round"
                  />
                  <path
                    d="M0 110 C 150 10, 330 210, 520 110 S 880 10, 1200 110"
                    stroke="#e6e6e6"
                    stroke-width="1.2"
                    stroke-linecap="round"
                  />
                </svg>
              </div>

              <template v-if="isOdd(item.no)">
                <div
                  class="relative z-10 flex w-full flex-col md:w-[48%] md:items-center md:text-center"
                >
                  <h3
                    class="text-[22px] font-extrabold tracking-[0.08em] text-[#0c4aa6] md:text-[22px]"
                    :id="itemHeadingId(item.no)"
                  >
                    {{ item.title }} /
                  </h3>

                  <p
                    class="mt-3 max-w-[220px] text-[18px] leading-[2] tracking-[0.06em] text-[#3a3a3a] md:mt-4 md:text-[16px]"
                    :id="itemDescId(item.no)"
                  >
                    {{ item.desc }}
                  </p>
                </div>

                <div class="relative z-10 w-full md:flex-1">
                  <div
                    class="mx-auto w-full max-w-[520px] overflow-hidden rounded-[10px] bg-white ring-1 ring-black/5 shadow-[0_14px_26px_rgba(0,0,0,0.16)] md:ml-auto md:max-w-[460px]"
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
                <div class="relative z-10 w-full md:flex-1">
                  <div
                    class="mx-auto w-full max-w-[520px] overflow-hidden rounded-[10px] bg-white ring-1 ring-black/5 shadow-[0_14px_26px_rgba(0,0,0,0.16)] md:mr-auto md:max-w-[460px]"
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
                  class="relative z-10 flex w-full flex-col md:w-[48%] md:items-center md:text-center"
                >
                  <h3
                    class="text-[22px] font-extrabold tracking-[0.08em] text-[#0c4aa6] md:text-[22px]"
                    :id="itemHeadingId(item.no)"
                  >
                    {{ item.title }} /
                  </h3>

                  <p
                    class="mt-3 max-w-[220px] text-[18px] leading-[2] tracking-[0.06em] text-[#3a3a3a] md:mt-4 md:text-[16px]"
                    :id="itemDescId(item.no)"
                  >
                    {{ item.desc }}
                  </p>
                </div>
              </template>
            </li>
          </ol>
        </div>

        <div class="h-6"></div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from "vue";
import { useI18n } from "vue-i18n";

const { t } = useI18n();

const titleId = "digital-features-title";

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
    titleKey: "solutions.digital.features.items.f1.title",
    descKey: "solutions.digital.features.items.f1.desc",
    altKey: "solutions.digital.features.items.f1.alt",
    image: "https://i.pinimg.com/1200x/c7/de/ba/c7debaa6c4f2daa37e97b98629d1fad0.jpg",
  },
  {
    no: 2,
    titleKey: "solutions.digital.features.items.f2.title",
    descKey: "solutions.digital.features.items.f2.desc",
    altKey: "solutions.digital.features.items.f2.alt",
    image: "https://i.pinimg.com/736x/37/b8/69/37b86959ba823a2d8c06b1eb8ba76f5c.jpg",
  },
  {
    no: 3,
    titleKey: "solutions.digital.features.items.f3.title",
    descKey: "solutions.digital.features.items.f3.desc",
    altKey: "solutions.digital.features.items.f3.alt",
    image: "https://i.pinimg.com/1200x/af/4d/a2/af4da2ca520d15d1f1fee6ee8b034a5a.jpg",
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

function isOdd(no) {
  return Number(no) % 2 === 1;
}
function pad2(no) {
  return String(Number(no)).padStart(2, "0");
}
function itemHeadingId(no) {
  return `digital-feature-${pad2(no)}-title`;
}
function itemDescId(no) {
  return `digital-feature-${pad2(no)}-desc`;
}
</script>

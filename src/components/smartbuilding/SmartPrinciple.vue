<!-- src/components/solutions/SmartWhyBanner.vue -->
<template>
  <section
    class="w-full"
    role="region"
    :aria-label="t('solutions.smartBuilding.why.aria')"
  >
    <div class="relative w-full overflow-hidden" :style="bgStyle">
      <div class="relative mx-auto flex w-full max-w-[1200px] flex-col px-6 py-25">
        <!-- 上區塊 -->
        <h2
          class="animate__animated animate__slideInUp text-center text-[32px] font-extrabold tracking-[0.08em] text-white md:text-[32px]"
        >
          {{ t("solutions.smartBuilding.why.title") }}
        </h2>

        <!-- 下區塊 -->
        <div
          class="mt-12 flex w-full flex-wrap items-stretch justify-center gap-x-2 gap-y-10"
        >
          <div
            v-for="(it, idx) in items"
            :key="`sb-why-${idx}`"
            class="flex w-full flex-col items-center text-center sm:w-[calc(50%-24px)] lg:w-[calc(25%-36px)]"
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

const bgStyle = computed(() => ({
  backgroundImage:
    "url('https://i.pinimg.com/1200x/dd/a6/9b/dda69b4a544bd19e855f8bdbca689fe8.jpg')",
  backgroundSize: "cover",
  backgroundPosition: "center",
}));

const items = computed(() => [
  {
    icon: "https://ennowell.com/wp-content/uploads/2023/09/03-why-icon-01.svg",
    alt: t("solutions.smartBuilding.why.items.i1.alt"),
    text: t("solutions.smartBuilding.why.items.i1.text"),
  },
  {
    icon: "https://ennowell.com/wp-content/uploads/2023/09/03-why-icon-02.svg",
    alt: t("solutions.smartBuilding.why.items.i2.alt"),
    text: t("solutions.smartBuilding.why.items.i2.text"),
  },
  {
    icon: "https://ennowell.com/wp-content/uploads/2023/09/03-why-icon-03.svg",
    alt: t("solutions.smartBuilding.why.items.i3.alt"),
    text: t("solutions.smartBuilding.why.items.i3.text"),
  },
  {
    icon: "https://ennowell.com/wp-content/uploads/2023/09/03-why-icon-04.svg",
    alt: t("solutions.smartBuilding.why.items.i4.alt"),
    text: t("solutions.smartBuilding.why.items.i4.text"),
  },
]);
</script>

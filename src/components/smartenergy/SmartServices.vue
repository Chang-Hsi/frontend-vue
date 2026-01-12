<!-- src/components/smartEnergy/SmartServices.vue -->
<template>
  <section
    class="w-full"
    role="region"
    :aria-label="t('solutions.smartEnergy.services.aria')"
  >
    <div class="relative w-full overflow-hidden bg-white" :style="bgStyle">
      <div class="relative mx-auto flex w-full max-w-[1200px] flex-col px-6 pb-10">
        <h2
          class="pt-20 text-center text-[32px] font-extrabold tracking-[0.08em] text-black"
        >
          {{ t("solutions.smartEnergy.services.title") }}
        </h2>

        <div
          class="mt-14 flex w-full flex-col"
          role="list"
          :aria-label="t('solutions.smartEnergy.services.listAria')"
        >
          <div class="flex w-full flex-col md:flex-row">
            <div
              v-for="(step, idx) in steps"
              :key="step.key"
              class="relative flex w-full flex-col items-center px-6 py-10 md:flex-1 md:py-0"
              :style="{ zIndex: steps.length - idx }"
              role="listitem"
              :aria-label="
                t('solutions.smartEnergy.services.openStepAria', { title: step.title })
              "
              :class="[
                idx !== steps.length - 1 ? 'md:border-r md:border-[#d9d9d9]' : '',
                idx !== steps.length - 1 ? 'border-b border-[#e5e5e5] md:border-b-0' : '',
                idx === steps.length - 1 ? 'border-b-0' : '',
              ]"
            >
              <span
                class="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 select-none text-[22px] font-extrabold text-[#a8a8a8] md:block"
                aria-hidden="true"
              >
                {{ idx + 1 }}
              </span>

              <div class="mt-4 flex w-full flex-col items-center md:mt-0 md:pt-14">
                <div class="flex items-center gap-3">
                  <span
                    class="text-[56px] font-extrabold leading-none text-[#bdbdbd]"
                    aria-hidden="true"
                  >
                    {{ idx + 1 }}
                  </span>

                  <span class="text-[18px] font-extrabold text-[#0c4aa6]">
                    {{ step.title }}
                  </span>
                </div>

                <div class="mt-8 flex w-full items-center justify-center">
                  <img
                    class="h-[120px] w-auto"
                    :src="step.icon"
                    :alt="step.alt"
                    loading="lazy"
                  />
                </div>
              </div>

              <img
                v-if="idx !== steps.length - 1"
                class="pointer-events-none absolute right-0 top-1/2 hidden h-[56px] w-auto -translate-y-1/2 translate-x-1/2 md:block"
                :src="RightArrow"
                alt=""
                aria-hidden="true"
              />
            </div>
          </div>
        </div>

        <div class="h-16"></div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from "vue";
import { useI18n } from "vue-i18n";
import RightArrow from "@/assets/imgs/rightArrow.png";

const { t } = useI18n();

const bgStyle = computed(() => {
  return {
    backgroundImage: "radial-gradient(rgba(0,0,0,0.04) 1px, transparent 1px)",
    backgroundSize: "10px 10px",
    backgroundPosition: "center",
  };
});

const steps = computed(() => {
  return [
    {
      key: "s1",
      title: t("solutions.smartEnergy.services.steps.s1.title"),
      alt: t("solutions.smartEnergy.services.steps.s1.alt"),
      icon:
        "https://ennowell.com/wp-content/uploads/2023/08/service-process-01-icon-02.svg",
    },
    {
      key: "s2",
      title: t("solutions.smartEnergy.services.steps.s2.title"),
      alt: t("solutions.smartEnergy.services.steps.s2.alt"),
      icon:
        "https://ennowell.com/wp-content/uploads/2023/08/service-process-02-icon-02.svg",
    },
    {
      key: "s3",
      title: t("solutions.smartEnergy.services.steps.s3.title"),
      alt: t("solutions.smartEnergy.services.steps.s3.alt"),
      icon:
        "https://ennowell.com/wp-content/uploads/2023/08/service-process-03-icon-02.svg",
    },
    {
      key: "s4",
      title: t("solutions.smartEnergy.services.steps.s4.title"),
      alt: t("solutions.smartEnergy.services.steps.s4.alt"),
      icon:
        "https://ennowell.com/wp-content/uploads/2023/08/service-process-04-icon-02.svg",
    },
  ];
});
</script>

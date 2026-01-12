<!-- src/components/sm/SmartServices.vue -->
<template>
  <section
    class="w-full"
    role="region"
    :aria-label="t('solutions.sm.services.aria')"
    :aria-labelledby="titleId"
  >
    <div class="relative w-full overflow-hidden bg-white" :style="bgStyle">
      <div class="relative mx-auto flex w-full max-w-[1200px] flex-col px-6">
        <h2
          class="pt-20 text-center text-[32px] font-extrabold tracking-[0.08em] text-black"
          :id="titleId"
        >
          {{ t("solutions.sm.services.title") }}
        </h2>

        <h5
          class="pt-4 text-center text-[30px] font-bold tracking-[0.08em] text-slate-800"
          :id="subTitleId"
        >
          {{ t("solutions.sm.services.subTitle") }}
        </h5>

        <div
          class="mt-14 flex w-full flex-col"
          role="group"
          :aria-labelledby="subTitleId"
        >
          <figure class="flex w-full justify-center">
            <img
              src="https://www.cvoon.com/wp-content/uploads/2023/10/12-1024x494.png"
              class="block h-auto w-auto max-w-full"
              :alt="t('solutions.sm.services.processImageAlt')"
              loading="lazy"
              decoding="async"
            />
          </figure>
        </div>
      </div>

      <div class="relative mx-auto flex w-full max-w-[1200px] flex-col px-6">
        <h2
          class="pt-20 text-center text-[32px] font-extrabold tracking-[0.08em] text-black"
          :id="title2Id"
        >
          {{ t("solutions.sm.services.title2") }}
        </h2>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from "vue";
import { useI18n } from "vue-i18n";

const { t } = useI18n();

const titleId = "sm-services-title";
const subTitleId = "sm-services-subtitle";
const title2Id = "sm-services-title2";

const bgStyle = computed(() => {
  return {
    backgroundImage: "radial-gradient(rgba(0,0,0,0.04) 1px, transparent 1px)",
    backgroundSize: "10px 10px",
    backgroundPosition: "center",
  };
});
</script>

<style scoped>
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border-width: 0;
}
</style>

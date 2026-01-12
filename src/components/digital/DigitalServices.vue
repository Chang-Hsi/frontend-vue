<!-- src/components/digital/SmartServices.vue -->
<template>
  <section
    class="w-full"
    role="region"
    :aria-label="t('solutions.digital.services.aria')"
    :aria-labelledby="titleId"
  >
    <div class="relative w-full overflow-hidden bg-white" :style="bgStyle">
      <div class="relative mx-auto flex w-full max-w-[1200px] flex-col px-6">
        <h2
          class="pt-20 text-center text-[32px] font-extrabold tracking-[0.08em] text-black"
          :id="titleId"
        >
          {{ t("solutions.digital.services.title") }}
        </h2>

        <h5
          class="pt-4 text-center text-[30px] font-bold tracking-[0.08em] text-slate-800"
          :id="subTitleId"
        >
          {{ t("solutions.digital.services.subTitle") }}
        </h5>

        <div
          class="mt-14 flex w-full flex-col"
          role="group"
          :aria-labelledby="subTitleId"
        >
          <figure class="flex w-full justify-center">
            <img
              src="https://img1.wsimg.com/isteam/ip/4bb4a562-2340-4e1f-b9f2-9f5843651a3d/%E5%BB%BA%E7%AF%89%E7%94%9F%E5%91%BD%E9%80%B1%E6%9C%9F%E8%88%87%E7%A2%B3%E6%8E%92%E9%97%9C%E4%BF%82-8bc7301.png"
              class="block h-auto w-auto max-w-full"
              :alt="t('solutions.digital.services.processImageAlt')"
              loading="lazy"
              decoding="async"
            />
          </figure>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from "vue";
import { useI18n } from "vue-i18n";

const { t } = useI18n();

const titleId = "digital-services-title";
const subTitleId = "digital-services-subtitle";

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

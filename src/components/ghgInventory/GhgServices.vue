<!-- src/components/ghg/SmartServices.vue -->
<template>
  <section
    class="w-full"
    role="region"
    :aria-label="t('solutions.ghg.services.aria')"
    :aria-labelledby="titleId"
  >
    <div class="relative w-full overflow-hidden bg-white" :style="bgStyle">
      <div class="relative mx-auto flex w-full max-w-[1200px] flex-col px-6">
        <h2
          class="pt-20 text-center text-[32px] font-extrabold tracking-[0.08em] text-black"
          :id="titleId"
        >
          {{ t("solutions.ghg.services.title") }}
        </h2>

        <h5
          class="pt-4 text-center text-[30px] font-bold tracking-[0.08em] text-slate-800"
          :id="subTitleId"
        >
          {{ t("solutions.ghg.services.subTitle") }}
        </h5>

        <div
          class="mt-14 flex w-full flex-col"
          role="group"
          :aria-labelledby="subTitleId"
        >
          <figure class="w-full">
            <img
              src="https://cty.yuntech.edu.tw/img/about-9.png"
              class="w-full max-w-full md:w-auto md:max-w-none mx-auto"
              :alt="t('solutions.ghg.services.processImageAlt')"
              loading="lazy"
              decoding="async"
            />
            <figcaption class="sr-only">
              {{ t("solutions.ghg.services.processImageAlt") }}
            </figcaption>
          </figure>
        </div>

        <div class="h-16"></div>
      </div>

      <div class="relative mx-auto flex w-full max-w-[1200px] flex-col px-6">
        <h2
          class="pt-20 text-center text-[32px] font-extrabold tracking-[0.08em] text-black"
          :id="title2Id"
        >
          {{ t("solutions.ghg.services.title2") }}
        </h2>

        <div class="mt-14 flex w-full flex-col" role="group" :aria-labelledby="title2Id">
          <figure class="w-full">
            <img
              src="https://www.goodidea02.com.tw/wp-content/uploads/2025/04/ss-02.png"
              class="mx-auto w-full max-w-[800px] md:w-[800px] md:max-w-none"
              :alt="t('solutions.ghg.services.featureImageAlt')"
              loading="lazy"
              decoding="async"
            />
            <figcaption class="sr-only">
              {{ t("solutions.ghg.services.featureImageAlt") }}
            </figcaption>
          </figure>
        </div>

        <div class="h-16"></div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from "vue";
import { useI18n } from "vue-i18n";

const { t } = useI18n();

const titleId = "ghg-services-title";
const subTitleId = "ghg-services-subtitle";
const title2Id = "ghg-services-title2";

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

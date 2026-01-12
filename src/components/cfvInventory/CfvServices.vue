<!-- src/components/cfv/SmartServices.vue -->
<template>
  <section
    class="w-full"
    role="region"
    :aria-label="t('solutions.cfv.services.aria')"
    :aria-labelledby="titleId"
  >
    <div class="relative w-full overflow-hidden bg-white" :style="bgStyle">
      <div class="relative mx-auto flex w-full max-w-[1200px] flex-col px-6">
        <h2
          class="pt-20 text-center text-[32px] font-extrabold tracking-[0.08em] text-black"
          :id="titleId"
        >
          {{ t("solutions.cfv.services.title") }}
        </h2>

        <h5
          class="pt-4 text-center text-[30px] font-bold tracking-[0.08em] text-slate-800"
          :id="subTitleId"
        >
          {{ t("solutions.cfv.services.subTitle") }}
        </h5>

        <div
          class="mt-14 flex w-full flex-col"
          role="group"
          :aria-labelledby="subTitleId"
        >
          <figure class="flex w-full justify-center">
            <img
              src="https://f5208bda6d.clvaw-cdnwnd.com/09797d7382487309628cd9b412bf13ce/200002331-eb24feb251/%E7%A2%B3%E8%B6%B3%E8%B7%A1%E6%AD%A5%E9%A9%9F.jpg"
              class="block h-auto w-auto max-w-full"
              :alt="t('solutions.cfv.services.processImageAlt')"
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
          {{ t("solutions.cfv.services.title2") }}
        </h2>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from "vue";
import { useI18n } from "vue-i18n";

const { t } = useI18n();

const titleId = "cfv-services-title";
const subTitleId = "cfv-services-subtitle";
const title2Id = "cfv-services-title2";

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

<!-- src/components/carbon/SmartStruct.vue -->
<template>
  <section class="w-full" role="region" :aria-label="t('solutions.carbon.struct.aria')">
    <div class="relative w-full overflow-hidden" :style="bgStyle">
      <div class="relative mx-auto flex w-full max-w-[1200px] flex-col px-6 py-10">
        <h2
          class="pt-20 whitespace-pre-line text-center text-[32px] font-extrabold tracking-[0.08em] text-black md:text-[32px]"
        >
          {{ t("solutions.carbon.struct.title") }}
        </h2>

        <div class="flex w-full items-center justify-center pb-16 pt-12">
          <img
            class="block h-auto w-full max-w-[1080px] object-contain"
            src="https://taat.nhri.edu.tw/wp-content/uploads/2023/05/1090707-2.jpg"
            :alt="t('solutions.carbon.struct.imageAlt')"
            loading="lazy"
            decoding="async"
          />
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
  backgroundImage: "",
  backgroundSize: "cover",
  backgroundPosition: "center",
  backgroundRepeat: "no-repeat",
}));
</script>

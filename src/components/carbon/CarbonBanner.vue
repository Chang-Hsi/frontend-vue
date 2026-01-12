<!-- src/components/solutions/CarbonBanner.vue -->
<template>
  <section
    class="relative w-full overflow-hidden bg-[#0b1220]"
    role="region"
    :aria-label="t('solutions.carbon.banner.aria')"
  >
    <!-- 背景圖 -->
    <div class="absolute inset-0">
      <img
        class="h-full w-full object-cover"
        :src="bgUrl"
        :alt="t('solutions.carbon.banner.bgAlt')"
        loading="lazy"
        decoding="async"
      />
    </div>

    <!-- 內容 -->
    <div class="relative mx-auto flex w-full max-w-[1200px] flex-col px-6">
      <div class="flex h-[300px] w-full items-center justify-center sm:h-[360px]">
        <h1
          class="animate__animated animate__slideInUp text-center text-[34px] font-semibold tracking-[0.14em] text-slate-200 sm:text-[44px]"
        >
          {{ t("solutions.carbon.banner.title") }}
        </h1>
      </div>
    </div>
  </section>
</template>

<script setup>
import { useI18n } from "vue-i18n";

const { t } = useI18n();

const bgUrl = "https://i.pinimg.com/736x/56/91/6d/56916d22810e610c60df3f9642e209b7.jpg";
</script>

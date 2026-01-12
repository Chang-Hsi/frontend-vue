<!-- src/components/solutions/smartEnergyBanner.vue -->
<template>
  <section
    class="relative w-full overflow-hidden bg-[#0b1220]"
    role="region"
    :aria-label="t('solutions.smartEnergy.banner.aria')"
  >
    <!-- 背景圖 -->
    <div class="absolute inset-0">
      <img
        class="h-full w-full object-cover"
        :src="bgUrl"
        :alt="t('solutions.smartEnergy.banner.bgAlt')"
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
          {{ t("solutions.smartEnergy.banner.title") }}
        </h1>
      </div>
    </div>
  </section>
</template>

<script setup>
import { useI18n } from "vue-i18n";

const { t } = useI18n();

const bgUrl = "https://i.pinimg.com/1200x/39/92/f5/3992f5f09dbd4c0fd087c60a69b88579.jpg";
</script>

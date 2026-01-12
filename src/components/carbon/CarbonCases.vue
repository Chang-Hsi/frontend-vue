<!-- src/components/cases/CasesBanner.vue -->
<template>
  <section
    class="relative w-full overflow-hidden"
    role="region"
    :aria-label="t('cases.banner.aria')"
  >
    <div class="flex h-[340px] w-full sm:h-[280px] md:h-[420px] lg:h-[480px]">
      <div
        v-for="bg in bgImages"
        :key="bg.src"
        class="relative flex-1"
        aria-hidden="true"
      >
        <div
          class="absolute inset-0 bg-center bg-cover"
          :style="{ backgroundImage: `url('${bg.src}')` }"
        ></div>
        <div class="absolute inset-0 bg-black/45"></div>
      </div>
    </div>

    <div class="pointer-events-none absolute inset-0 flex items-center justify-center">
      <div class="pointer-events-auto flex w-full flex-col items-center px-6">
        <h2
          class="animate__animated animate__fadeInUp text-center text-[34px] font-extrabold tracking-[0.12em] text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)] sm:text-[40px] md:text-[46px]"
        >
          {{ t("cases.banner.title") }}
        </h2>

        <RouterLink
          :to="ctaTo"
          class="animate__animated animate__fadeInUp mt-6 inline-flex items-center justify-center rounded-full bg-[#0c4aa6] px-10 py-3 text-[16px] font-bold text-white shadow-[0_10px_24px_rgba(0,0,0,0.22)] transition hover:opacity-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black/40"
          :aria-label="t('cases.banner.ctaAria')"
        >
          {{ t("cases.banner.cta") }}
        </RouterLink>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from "vue";
import { useI18n } from "vue-i18n";

const { t } = useI18n();

const bgImages = computed(() => [
  { src: "https://i.pinimg.com/1200x/df/a1/e9/dfa1e9fe25f78633b9cf78c6bda8a0ba.jpg" },
  { src: "https://i.pinimg.com/474x/f1/31/a1/f131a1ad7eca54a60fd30c8f8df64c02.jpg" },
  { src: "https://i.pinimg.com/1200x/0e/7d/d7/0e7dd70f471708a529ccff69fe7376a5.jpg" },
  { src: "https://i.pinimg.com/736x/22/c4/dd/22c4dd541d12bb784a64ccda7e42bfd8.jpg" },
]);

const ctaTo = "/cases";
</script>

<style scoped>
@media (prefers-reduced-motion: reduce) {
  .animate__animated {
    animation: none !important;
    transition: none !important;
  }
}
</style>

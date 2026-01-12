<!-- src/components/about/AboutRecruit.vue -->
<template>
  <section
    class="w-full bg-white px-6 py-14 sm:py-16 lg:py-20"
    role="region"
    :aria-label="t('about.recruit.title')"
  >
    <div class="mx-auto flex w-full max-w-[1200px]">
      <div
        class="relative flex w-full overflow-hidden rounded-2xl"
        :style="{
          backgroundImage: `url(${bgUrl})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }"
      >
        <!-- 背景半透明層：提升白字對比（無需把圖片變黑，只是加一層） -->
        <div class="absolute inset-0 bg-[#0b3a78]/55"></div>

        <!-- 內容 -->
        <div
          class="relative flex w-full flex-col items-center justify-center px-6 py-14 text-center sm:px-10 sm:py-20 lg:py-24"
        >
          <h2
            class="text-balance text-[28px] font-extrabold tracking-[0.08em] text-white sm:text-[36px] lg:text-[40px]"
          >
            {{ t("about.recruit.title") }}
          </h2>

          <p
            class="mt-4 max-w-[720px] text-pretty text-[15px] font-semibold tracking-[0.08em] text-white/95 sm:text-[18px]"
          >
            {{ t("about.recruit.subtitle") }}
          </p>

          <a
            :href="ctaHref"
            class="mt-10 inline-flex items-center justify-center gap-2 rounded-full bg-[#f59e0b] px-10 py-3 text-[16px] font-extrabold text-white shadow-[0_10px_24px_rgba(0,0,0,0.22)] transition hover:brightness-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/90 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b3a78]"
            :aria-label="t('about.recruit.ctaA11y')"
          >
            <span>{{ t("about.recruit.cta") }}</span>
            <span aria-hidden="true">→</span>
          </a>

          <!-- SR-only 補充說明（無障礙） -->
          <p class="sr-only" :id="ids.hint">
            {{ t("about.recruit.a11yHint") }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from "vue";
import { useI18n } from "vue-i18n";

const { t } = useI18n();

const bgUrl = "https://i.pinimg.com/736x/a1/88/8d/a1888d2e7a9d9494a3b5690f884af924.jpg";

const ids = {
  hint: "about-recruit-hint",
};

const ctaHref = computed(() => "/recruit");
</script>

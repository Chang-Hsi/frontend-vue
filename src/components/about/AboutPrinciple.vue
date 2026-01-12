<!-- src/components/about/AboutPrinciple.vue -->
<template>
  <section
    id="about-principle"
    class="relative w-full overflow-hidden"
    role="region"
    :aria-label="t('about.principle.title')"
  >
    <!-- 背景圖片 -->
    <div
      class="absolute inset-0"
      :style="{
        backgroundImage:
          'url(https://i.pinimg.com/1200x/27/e6/75/27e675759922dd972a7485e8d9eb87c7.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }"
      aria-hidden="true"
    ></div>

    <!-- 內容 -->
    <div
      class="relative mx-auto flex w-full max-w-[1200px] flex-col items-center px-6 py-20 md:py-24"
    >
      <!-- LOGO：放大 svg -->
      <div
        class="flex h-20 w-20 items-center justify-center rounded-[14px] bg-white shadow-sm"
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" class="h-15 w-15">
          <path d="M12 2l8 4v12l-8 4-8-4V6l8-4z" fill="#2fb36c" opacity="0.25" />
          <path d="M12 2l8 4-8 4-8-4 8-4z" fill="#2a7de1" opacity="0.85" />
          <path d="M4 6l8 4v12l-8-4V6z" fill="#2fb36c" opacity="0.85" />
        </svg>
      </div>

      <!-- 標題 -->
      <h2
        class="mt-6 text-center text-[36px] font-extrabold tracking-[0.18em] text-black sm:text-[40px]"
      >
        {{ t("about.principle.title") }}
      </h2>

      <!-- 三張卡 -->
      <div class="mt-2 flex w-full flex-col items-stretch gap-8 md:flex-row md:gap-10">
        <article
          class="flex flex-1 flex-col items-center px-6 py-10 text-center"
          aria-label="Principle 1"
        >
          <div class="h-[6px] w-full bg-[#2fb36c]" aria-hidden="true"></div>

          <div class="mt-8 text-[24px] font-extrabold tracking-[0.12em] text-black">
            {{ t("about.principle.item1Title") }}
          </div>

          <div class="mt-4 max-w-[320px] text-[18px] leading-[2] text-black/95">
            {{ t("about.principle.item1Sub") }}
          </div>
        </article>

        <article
          class="flex flex-1 flex-col items-center px-6 py-10 text-center"
          aria-label="Principle 2"
        >
          <div class="h-[6px] w-full bg-[#0c4aa6]" aria-hidden="true"></div>

          <div class="mt-8 text-[24px] font-extrabold tracking-[0.12em] text-black">
            {{ t("about.principle.item2Title") }}
          </div>

          <div class="mt-4 max-w-[320px] text-[18px] leading-[2] text-black/95">
            {{ t("about.principle.item2Sub") }}
          </div>
        </article>

        <article
          class="flex flex-1 flex-col items-center px-6 py-10 text-center"
          aria-label="Principle 3"
        >
          <div class="h-[6px] w-full bg-[#2fb36c]" aria-hidden="true"></div>

          <div class="mt-8 text-[24px] font-extrabold tracking-[0.12em] text-black">
            {{ t("about.principle.item3Title") }}
          </div>

          <div class="mt-4 max-w-[320px] text-[18px] leading-[2] text-black/95">
            {{ t("about.principle.item3Sub") }}
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup>
import { useI18n } from "vue-i18n";

const { t } = useI18n();
</script>

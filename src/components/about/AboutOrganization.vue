<!-- src/components/about/AboutOrganization.vue -->
<template>
  <section
    class="w-full bg-white py-10"
    role="region"
    :aria-label="t('about.organization.title')"
  >
    <div class="mx-auto flex w-full max-w-[1200px] flex-col items-center px-6 py-16">
      <!-- 標題區塊 -->
      <h2 class="text-center text-[32px] font-extrabold tracking-[0.08em] text-[#2b2b2b]">
        {{ t("about.organization.title") }}
      </h2>

      <!-- LOGO -->
      <div
        class="mt-8 flex h-20 w-20 items-center justify-center rounded-[14px] bg-white shadow-sm"
      >
        <svg viewBox="0 0 24 24" class="h-[60px] w-[60px]" aria-hidden="true">
          <path d="M12 2l8 4v12l-8 4-8-4V6l8-4z" fill="#2fb36c" opacity="0.25" />
          <path d="M12 2l8 4-8 4-8-4 8-4z" fill="#2a7de1" opacity="0.85" />
          <path d="M4 6l8 4v12l-8-4V6z" fill="#2fb36c" opacity="0.85" />
        </svg>
      </div>

      <!-- 公司組織架構圖（你說這張圖不用 i18n） -->
      <figure class="mt-10 flex w-full justify-center">
        <img
          src="@/assets/imgs/org.png"
          alt="公司組織架構圖"
          class="h-auto w-full max-w-[980px] object-contain"
          loading="lazy"
          decoding="async"
        />
      </figure>
    </div>
  </section>
</template>

<script setup>
import { useI18n } from "vue-i18n";

const { t } = useI18n();
</script>

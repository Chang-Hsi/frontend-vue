<!-- src/components/solutions/SmartArticle.vue -->
<template>
  <section
    id="digital-article"
    class="w-full bg-white py-10"
    role="region"
    :aria-label="t('solutions.digital.article.aria')"
  >
    <div class="mx-auto flex w-full max-w-[1200px] flex-col items-center px-6 py-16">
      <h2 class="text-center text-[32px] font-extrabold tracking-[0.08em] text-[#2b2b2b]">
        {{ t("solutions.digital.article.title") }}
      </h2>

      <div class="mt-10 w-full max-w-[980px]">
        <div class="flex w-full flex-col gap-5 text-left">
          <p
            v-for="(p, idx) in paragraphs"
            :key="`sb-article-p-${idx}`"
            class="text-[18px] leading-[2.1] text-[#404040]"
          >
            {{ p }}
          </p>
        </div>
      </div>

      <div class="mt-16 flex w-full flex-col" role="group" :aria-labelledby="subTitleId">
        <figure class="flex w-full justify-center">
          <img
            src="https://www.secom.com.tw/upload/module/c6a152ac0618a8d632881ec55927b369.png"
            class="block h-[480px] max-w-full"
            :alt="t('solutions.digital.services.processImageAlt')"
            loading="lazy"
            decoding="async"
          />
        </figure>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from "vue";
import { useI18n } from "vue-i18n";

const { t, tm } = useI18n();

const paragraphs = computed(() => {
  const val = tm("solutions.digital.article.paragraphs");
  return Array.isArray(val) ? val : [];
});
</script>

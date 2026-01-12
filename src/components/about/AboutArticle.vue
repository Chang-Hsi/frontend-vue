<!-- src/components/about/AboutArticle.vue -->
<template>
  <section
    id="about-article"
    class="w-full bg-white py-10"
    role="region"
    :aria-label="t('about.article.aria')"
  >
    <div class="mx-auto flex w-full max-w-[1200px] flex-col items-center px-6 py-16">
      <h2 class="text-center text-[32px] font-extrabold tracking-[0.08em] text-[#2b2b2b]">
        {{ t("about.article.title") }}
      </h2>

      <div class="mt-10 w-full max-w-[980px]">
        <div
          class="prose prose-lg max-w-none prose-p:leading-[2.1] prose-p:font-semibold prose-p:text-[#404040]"
          v-html="articleHtml"
        ></div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from "vue";
import { useI18n } from "vue-i18n";

const { t } = useI18n();

const articleHtml = computed(() => t("about.article.html"));
</script>

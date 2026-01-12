<!-- src/components/solutions/SmartArticle.vue -->
<template>
  <section
    id="smartBuilding-article"
    class="w-full bg-white py-10"
    role="region"
    :aria-label="t('solutions.smartBuilding.article.aria')"
  >
    <div class="mx-auto flex w-full max-w-[1200px] flex-col items-center px-6 py-16">
      <h2 class="text-center text-[32px] font-extrabold tracking-[0.08em] text-[#2b2b2b]">
        {{ t("solutions.smartBuilding.article.title") }}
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
    </div>
  </section>
</template>

<script setup>
import { computed } from "vue";
import { useI18n } from "vue-i18n";

const { t, tm } = useI18n();

const paragraphs = computed(() => {
  const val = tm("solutions.smartBuilding.article.paragraphs");
  return Array.isArray(val) ? val : [];
});
</script>

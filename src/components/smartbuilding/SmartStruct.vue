<!-- src/components/smartbuilding/SmartStruct.vue -->
<template>
  <section
    class="w-full"
    role="region"
    :aria-label="t('solutions.smartBuilding.struct.aria')"
  >
    <div class="relative w-full overflow-hidden" :style="bgStyle">
      <div class="relative mx-auto flex w-full max-w-[1200px] flex-col px-6">
        <h2
          class="text-center text-[32px] font-extrabold tracking-[0.08em] text-black md:text-[32px] pt-20"
        >
          {{ t("solutions.smartBuilding.struct.title") }}
        </h2>

        <div class="flex w-full items-center justify-center pb-16 pt-12">
          <img
            class="block h-auto w-full max-w-[1080px] object-contain"
            src="https://cdn.processon.io/admin/knowledge/article_content_img/67370608dcc80922b30fb2de.png"
            :alt="t('solutions.smartBuilding.struct.imageAlt')"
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
  backgroundImage:
    "url('https://i.pinimg.com/1200x/7d/1f/46/7d1f46e952c969aeffbf20b28107678b.jpg')",
  backgroundSize: "cover",
  backgroundPosition: "center",
  backgroundRepeat: "no-repeat",
}));
</script>

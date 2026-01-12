<!-- src/components/cases/CasesBanner.vue -->
<template>
  <section
    class="relative w-full overflow-hidden"
    role="region"
    :aria-labelledby="titleId"
    :aria-describedby="subtitle ? subtitleId : undefined"
  >
    <div class="relative w-full">
      <img
        class="h-[240px] w-full object-cover sm:h-[280px] md:h-[300px]"
        :src="imageUrl"
        :alt="imageAltText"
        loading="lazy"
        decoding="async"
      />
      <div class="absolute inset-0 bg-black/10" aria-hidden="true"></div>

      <div class="absolute inset-0">
        <div class="mx-auto flex h-full w-full max-w-[1200px] items-center px-6">
          <div class="flex flex-col gap-2">
            <h1
              :id="titleId"
              class="text-[28px] font-semibold tracking-[0.08em] text-white sm:text-[32px] md:text-[34px]"
            >
              {{ title }}
            </h1>

            <p
              v-if="subtitle"
              :id="subtitleId"
              class="max-w-[720px] text-[14px] leading-6 text-white/90 sm:text-[15px] sm:leading-7"
            >
              {{ subtitle }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from "vue";

const props = defineProps({
  title: { type: String, default: "" },
  subtitle: { type: String, default: "" },
  imageUrl: { type: String, default: "" },

  /* ✅ 無障礙：可自行指定 banner 圖片 alt（建議填） */
  imageAlt: { type: String, default: "" },

  /* ✅ 如果你同頁會出現多個 banner，可傳入唯一 key */
  idKey: { type: String, default: "cases" },
});

const titleId = computed(() => `cases-banner-title-${props.idKey}`);
const subtitleId = computed(() => `cases-banner-subtitle-${props.idKey}`);

const imageAltText = computed(() => {
  if (props.imageAlt) return props.imageAlt;
  if (props.title) return props.title;
  return "banner image";
});
</script>

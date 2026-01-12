<!-- src/components/solutions.cfv/solutions.cfvVideo.vue -->
<template>
  <section
    id="solutions.cfv-video"
    class="w-full bg-white py-1"
    role="region"
    :aria-label="t('solutions.cfv.video.title')"
  >
    <div class="mx-auto flex w-full max-w-[1200px] flex-col items-center px-6 py-16">
      <h2 class="text-center text-[32px] font-extrabold tracking-[0.08em] text-[#2b2b2b]">
        {{ t("solutions.cfv.video.title") }}
      </h2>

      <div class="mt-12 w-full max-w-[980px]">
        <div class="relative w-full overflow-hidden rounded-[10px] bg-black">
          <!-- 16:9 -->
          <div class="pt-[56.25%]"></div>

          <iframe
            class="absolute inset-0 h-full w-full"
            :src="embedUrl"
            title="HwaKang Smart Cloud Video"
            frameborder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowfullscreen
            loading="lazy"
            referrerpolicy="strict-origin-when-cross-origin"
          ></iframe>
        </div>

        <p class="mt-4 text-center text-[13px] font-semibold text-[#6b7280]">
          {{ t("solutions.cfv.video.note") }}
          <a
            class="ml-2 text-[#0c4aa6] underline underline-offset-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0c4aa6] focus-visible:ring-offset-2"
            :href="watchUrl"
            target="_blank"
            rel="noopener noreferrer"
          >
            {{ t("solutions.cfv.video.openYoutube") }}
          </a>
        </p>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from "vue";
import { useI18n } from "vue-i18n";

const { t } = useI18n();

const videoId = "LN05Pxh4VA4";

const watchUrl = computed(() => `https://www.youtube.com/watch?v=${videoId}`);
const embedUrl = computed(() => `https://www.youtube-nocookie.com/embed/${videoId}`);
</script>

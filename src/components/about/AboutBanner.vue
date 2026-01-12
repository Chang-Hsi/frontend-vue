<!-- src/components/about/AboutBanner.vue -->
<template>
  <section
    id="about-banner"
    class="relative w-full overflow-hidden bg-[#0b1220]"
    :style="{ height: '320px' }"
    role="region"
    :aria-label="t('about.banner.aria')"
  >
    <!-- 背景圖片（不加黑色效果） -->
    <div class="absolute inset-0" :style="bgStyle" aria-hidden="true"></div>

    <!-- 內容 -->
    <div
      class="relative mx-auto flex h-full w-full max-w-[1200px] items-center justify-center px-6"
    >
      <h1
        class="text-center text-[20px] font-extrabold leading-snug tracking-[0.12em] text-black sm:text-[26px] md:text-[30px]"
      >
        {{ t("about.banner.slogan") }}
      </h1>
    </div>
  </section>
</template>

<script setup>
import { computed } from "vue";
import { useI18n } from "vue-i18n";

const { t } = useI18n();

const bgStyle = computed(() => ({
  backgroundImage:
    "url(https://i.pinimg.com/1200x/68/68/d0/6868d02a7e1eaaafad8ec4f41e8e07d2.jpg)",
  backgroundSize: "cover",
  backgroundPosition: "center",
  backgroundRepeat: "no-repeat",
}));
</script>

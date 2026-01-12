<template>
  <section
    :id="sectionId"
    class="relative w-full overflow-hidden -mt-[86px]"
    :style="{ height: '100vh' }"
    role="region"
    :aria-label="t('home.banner')"
  >
    <div class="absolute inset-0">
      <div
        class="absolute inset-0 flex h-full w-full transition-transform duration-700 ease-out"
        :style="trackStyle"
        aria-hidden="true"
      >
        <div
          v-for="slide in slides"
          :key="slide.key"
          class="h-full w-full shrink-0"
          :style="{
            backgroundImage: `url(${slide.image})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
          }"
        ></div>
      </div>
    </div>

    <div class="relative mx-auto flex h-full w-full max-w-[1200px] items-center px-6">
      <div class="flex w-full flex-col">
        <div class="max-w-[460px]">
          <div
            :key="`title-${activeIndex}`"
            class="animate__animated animate__slideInUp text-[34px] font-extrabold leading-[1.15] tracking-[0.01em] sm:text-[44px]"
            :class="titleClass"
          >
            {{ slides[activeIndex].title }}
          </div>

          <div
            :key="`sub-${activeIndex}`"
            class="animate__animated animate__slideInUp mt-4 text-[14px] font-semibold leading-relaxed sm:text-[16px]"
            :class="subClass"
            :style="{ animationDelay: '80ms' }"
          >
            {{ slides[activeIndex].subtitle }}
          </div>
        </div>
      </div>
    </div>

    <button
      type="button"
      class="group absolute left-3 top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-black/10 text-white/70 backdrop-blur-sm transition hover:bg-black/20 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black/30 sm:left-6 sm:flex"
      :aria-label="t('home.prevSlide')"
      @click="prev"
    >
      <span class="text-[26px] font-semibold leading-none" aria-hidden="true">‹</span>
    </button>

    <button
      type="button"
      class="group absolute right-3 top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-black/10 text-white/70 backdrop-blur-sm transition hover:bg-black/20 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black/30 sm:right-6 sm:flex"
      :aria-label="t('home.nextSlide')"
      @click="next"
    >
      <span class="text-[26px] font-semibold leading-none" aria-hidden="true">›</span>
    </button>

    <div class="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 items-center gap-3">
      <button
        v-for="(slide, idx) in slides"
        :key="slide.key"
        type="button"
        class="h-[10px] w-[34px] rounded-full transition focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black/30"
        :class="idx === activeIndex ? 'bg-[#0c4aa6]' : 'bg-white/60 hover:bg-white/80'"
        :aria-label="t('home.goToSlide', { n: idx + 1 })"
        :aria-current="idx === activeIndex ? 'true' : 'false'"
        @click="go(idx)"
      ></button>
    </div>
  </section>
</template>

<script setup>
import { computed, ref } from "vue";
import { useI18n } from "vue-i18n";

const { t } = useI18n();

const sectionId = "home-banner";

const slides = computed(() => [
  {
    key: "s1",
    image: "https://i.pinimg.com/1200x/e8/42/58/e84258cfc686713baf35ae2f4573a27f.jpg",
    color: false,
    title: t("home.bannerTitle1"),
    subtitle: t("home.bannerSub1"),
  },
  {
    key: "s2",
    image: "https://i.pinimg.com/1200x/71/2a/b7/712ab7b5e18260ecc9a9160aa6c20c9a.jpg",
    color: false,
    title: t("home.bannerTitle2"),
    subtitle: t("home.bannerSub2"),
  },
  {
    key: "s3",
    image: "https://i.pinimg.com/1200x/a6/6f/a5/a66fa536eaac985371bb27c7b76fe9eb.jpg",
    color: true,
    title: t("home.bannerTitle3"),
    subtitle: t("home.bannerSub3"),
  },
]);

const activeIndex = ref(0);

const trackStyle = computed(() => {
  const x = activeIndex.value * 100;
  return {
    transform: `translateX(-${x}%)`,
  };
});

const currentSlide = computed(() => slides.value[activeIndex.value] || { color: false });

const titleClass = computed(() => {
  if (currentSlide.value.color) return "text-[#111827]";
  return "text-white";
});

const subClass = computed(() => {
  if (currentSlide.value.color) return "text-[#0c4aa6]";
  return "text-white/90";
});

function go(idx) {
  activeIndex.value = idx;
}

function next() {
  const len = slides.value.length;
  activeIndex.value = (activeIndex.value + 1) % len;
}

function prev() {
  const len = slides.value.length;
  activeIndex.value = (activeIndex.value - 1 + len) % len;
}
</script>

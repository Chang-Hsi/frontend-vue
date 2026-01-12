<template>
  <section id="home-achievements" class="w-full bg-white">
    <div class="mx-auto flex w-full max-w-[1200px] flex-col items-center px-6 py-16">
      <h2 class="text-center text-[32px] font-extrabold tracking-[0.08em] text-[#2b2b2b]">
        {{ t("homeAchievement.achievements.title") }}
      </h2>
    </div>

    <div class="flex w-full flex-col md:flex-row">
      <article
        v-for="item in items"
        :key="item.key"
        class="group relative flex w-full flex-col overflow-hidden bg-[#0b1220] md:h-[560px] md:flex-1"
      >
        <div
          class="absolute inset-0"
          :style="{
            backgroundImage: `url(${item.image})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
          }"
          aria-hidden="true"
        ></div>

        <div class="absolute inset-0 bg-black/20" aria-hidden="true"></div>

        <div
          class="relative flex w-full flex-1 flex-col items-center justify-center px-6 py-16"
        >
          <div
            class="text-center text-[28px] font-extrabold leading-[1.25] tracking-[0.08em] text-white md:text-[30px]"
          >
            <div>{{ item.titleLine1 }}</div>
            <div v-if="item.titleLine2" class="mt-2">{{ item.titleLine2 }}</div>
          </div>
        </div>

        <div
          class="relative w-full bg-[#3a3434] px-6 py-7 text-white md:absolute md:bottom-0 md:left-0 md:translate-y-full md:opacity-0 md:transition-all md:duration-300 md:ease-out md:group-hover:translate-y-0 md:group-hover:opacity-100"
        >
          <div class="mx-auto flex w-full max-w-[520px] flex-col items-center">
            <div
              class="text-center text-[16px] font-semibold leading-relaxed text-white/90"
            >
              {{ item.subtitle }}
            </div>

            <button
              type="button"
              class="mt-5 rounded-full border border-white/70 bg-transparent px-10 py-3 text-[16px] font-semibold text-white transition hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#3a3434]"
              @click="go(item.to)"
            >
              {{ t("homeAchievement.achievements.more") }}
            </button>
          </div>
        </div>
      </article>
    </div>
  </section>
</template>

<script setup>
import { computed } from "vue";
import { useRouter } from "vue-router";
import { useI18n } from "vue-i18n";

const router = useRouter();
const { t } = useI18n();

function go(to) {
  if (!to) return;
  router.push(to);
}

const items = computed(() => [
  {
    key: "a1",
    image: "https://i.pinimg.com/1200x/2f/4c/98/2f4c985b26e429e80caa58f346ad4cac.jpg",
    titleLine1: t("homeAchievement.achievements.cards.a1.title1"),
    titleLine2: t("homeAchievement.achievements.cards.a1.title2"),
    subtitle: t("homeAchievement.achievements.cards.a1.subtitle"),
    to: "/cases/smart-house",
  },
  {
    key: "a2",
    image: "https://i.pinimg.com/736x/2f/6b/7c/2f6b7c0fbb1f3c1b63fb42408ea855a2.jpg",
    titleLine1: t("homeAchievement.achievements.cards.a2.title1"),
    titleLine2: t("homeAchievement.achievements.cards.a2.title2"),
    subtitle: t("homeAchievement.achievements.cards.a2.subtitle"),
    to: "/cases/digital-twins",
  },
  {
    key: "a3",
    image: "https://i.pinimg.com/736x/58/24/81/58248180d3d5b955a04e19784f86e904.jpg",
    titleLine1: t("homeAchievement.achievements.cards.a3.title1"),
    titleLine2: t("homeAchievement.achievements.cards.a3.title2"),
    subtitle: t("homeAchievement.achievements.cards.a3.subtitle"),
    to: "/cases/facility-management",
  },
  {
    key: "a4",
    image: "https://i.pinimg.com/736x/52/08/30/52083050c4380d5e804b2e88cfa68d78.jpg",
    titleLine1: t("homeAchievement.achievements.cards.a4.title1"),
    titleLine2: t("homeAchievement.achievements.cards.a4.title2"),
    subtitle: t("homeAchievement.achievements.cards.a4.subtitle"),
    to: "/cases/smart-building-ems",
  },
]);
</script>

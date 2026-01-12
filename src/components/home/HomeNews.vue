<template>
  <section
    id="home-news"
    class="w-full bg-white py-10"
    role="region"
    :aria-label="t('home.news.aria')"
  >
    <div class="mx-auto flex w-full max-w-[1200px] flex-col px-6 py-16">
      <h2 class="text-center text-[32px] font-extrabold tracking-[0.08em] text-[#2b2b2b]">
        {{ t("home.news.title") }}
      </h2>

      <div
        class="mt-12 flex w-full flex-col gap-6 md:flex-row md:flex-wrap"
        role="list"
        :aria-label="t('home.news.listAria')"
      >
        <article
          v-for="item in items"
          :key="item.key"
          class="relative flex w-full flex-col overflow-hidden rounded-none bg-[#efefef] shadow-none outline-none md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
          role="listitem"
        >
          <RouterLink
            :to="item.to"
            class="block w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0c4aa6] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
            :aria-label="t('home.news.open', { title: item.title })"
          >
            <div class="relative w-full bg-[#0b1220]">
              <img
                class="h-[220px] w-full object-cover sm:h-[240px]"
                :src="item.image"
                :alt="item.imageAlt"
                loading="lazy"
              />
            </div>
          </RouterLink>

          <div class="flex w-full flex-1 flex-col px-8 py-8 pb-[84px]">
            <RouterLink
              :to="item.to"
              class="text-[18px] font-bold leading-relaxed text-[#0c4aa6] hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0c4aa6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#efefef]"
              :aria-label="t('home.news.open', { title: item.title })"
            >
              {{ item.title }}
            </RouterLink>
          </div>

          <RouterLink
            :to="item.to"
            class="absolute bottom-8 right-8 inline-flex items-center justify-center rounded-full border border-[#2b2b2b] bg-transparent px-7 py-2 text-[14px] font-semibold text-[#2b2b2b] transition hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0c4aa6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#efefef]"
            :aria-label="t('home.news.moreAria', { title: item.title })"
          >
            {{ t("home.news.more") }}
          </RouterLink>
        </article>
      </div>

      <div class="mt-14 flex w-full items-center justify-center">
        <RouterLink
          to="/news"
          class="inline-flex items-center justify-center rounded-full border border-[#0c4aa6] bg-transparent px-12 py-3 text-[18px] font-semibold text-[#6b7280] transition hover:bg-[#0c4aa6]/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0c4aa6] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
          :aria-label="t('home.news.moreAllAria')"
        >
          {{ t("home.news.moreAll") }}
        </RouterLink>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from "vue";
import { useI18n } from "vue-i18n";

const { t } = useI18n();

const items = computed(() => [
  {
    key: "n1",
    image: "https://i.pinimg.com/1200x/f7/93/65/f7936554f8f62d2b9b94d0eed3d48fb3.jpg",
    imageAlt: t("home.news.items.n1.imageAlt"),
    title: t("home.news.items.n1.title"),
    to: "/news/1",
  },
  {
    key: "n2",
    image: "https://i.pinimg.com/736x/1f/5c/b7/1f5cb729edd019972f1d253a6a3027a9.jpg",
    imageAlt: t("home.news.items.n2.imageAlt"),
    title: t("home.news.items.n2.title"),
    to: "/news/2",
  },
  {
    key: "n3",
    image: "https://i.pinimg.com/736x/da/f7/f1/daf7f194ae367289e4ab81ac484da7f4.jpg",
    imageAlt: t("home.news.items.n3.imageAlt"),
    title: t("home.news.items.n3.title"),
    to: "/news/3",
  },
]);
</script>

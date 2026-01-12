<template>
  <div class="w-full">
    <NewsBanner title="最新消息" :subtitle="activeTabLabel" :image-url="bannerUrl" />

    <div class="w-full bg-white">
      <div class="mx-auto flex w-full max-w-[1200px] px-6">
        <NewsTabbar :tabs="tabs" />
      </div>
    </div>

    <div class="w-full bg-white">
      <router-view />
    </div>
  </div>
</template>

<script setup>
import { computed } from "vue";
import { useRoute } from "vue-router";
import { storeToRefs } from "pinia";
import NewsBanner from "@/components/news/NewsBanner.vue";
import NewsTabbar from "@/components/news/NewsTabbar.vue";
import { useNewsStore } from "@/stores/news";

const route = useRoute();

const newstore = useNewsStore();
const { tabs, bannerUrl } = storeToRefs(newstore);

const activeTabLabel = computed(() => {
  const hit = newstore.getTabByRouteName(route.name);
  return hit?.label || "";
});
</script>

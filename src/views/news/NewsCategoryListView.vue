<template>
  <NewsCardList :items="items" />
</template>

<script setup>
import { computed } from "vue";
import { useRoute } from "vue-router";
import { useNewsStore } from "@/stores/news";
import NewsCardList from "@/components/news/NewsCardList.vue";

const route = useRoute();
const newsStore = useNewsStore();

const items = computed(() => {
  const key = route.meta?.categoryKey || "facility-management";
  return newsStore.getItemsByCategoryKey(key);
});
</script>

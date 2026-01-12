<template>
  <CasesCardList :items="items" />
</template>

<script setup>
import { computed } from "vue";
import { useRoute } from "vue-router";
import { useCaseStore } from "@/stores/case";
import CasesCardList from "@/components/cases/CasesCardList.vue";

const route = useRoute();
const caseStore = useCaseStore();

const items = computed(() => {
  const key = route.meta?.categoryKey || "facility-management";
  return caseStore.getItemsByCategoryKey(key);
});
</script>

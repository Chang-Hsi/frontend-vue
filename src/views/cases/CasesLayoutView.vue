<template>
  <div class="w-full">
    <CasesBanner title="實績成果" :subtitle="activeTabLabel" :image-url="bannerUrl" />

    <div class="w-full bg-white">
      <div class="mx-auto flex w-full max-w-[1200px] px-6">
        <CasesTabbar :tabs="tabs" />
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
import CasesBanner from "@/components/cases/CasesBanner.vue";
import CasesTabbar from "@/components/cases/CasesTabbar.vue";
import { useCaseStore } from "@/stores/case";

const route = useRoute();

const caseStore = useCaseStore();
const { tabs, bannerUrl } = storeToRefs(caseStore);

const activeTabLabel = computed(() => {
  const hit = caseStore.getTabByRouteName(route.name);
  return hit?.label || "";
});
</script>

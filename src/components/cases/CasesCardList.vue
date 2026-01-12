<!-- src/components/cases/CasesCardList.vue -->
<template>
  <section class="w-full" role="region" :aria-label="ariaLabel">
    <div
      class="mx-auto flex w-full max-w-[1200px] flex-wrap justify-center gap-6 px-6 py-14"
      role="list"
    >
      <div
        v-for="it in items"
        :key="it.id"
        class="w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] 2xl:w-[calc(30%-18px)]"
        role="listitem"
      >
        <CasesCard :item="it" :to="it.to" />
      </div>
    </div>
  </section>
</template>

<script setup>
import CasesCard from "@/components/cases/CasesCard.vue";

defineProps({
  items: { type: Array, default: () => [] },

  /* ✅ 無障礙：外層區塊描述 */
  ariaLabel: { type: String, default: "Cases list" },
});
</script>

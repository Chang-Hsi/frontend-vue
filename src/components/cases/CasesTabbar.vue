<!-- src/components/cases/CasesTabbar.vue -->
<template>
  <nav class="w-full py-10" aria-label="Cases categories">
    <div class="mx-auto w-full max-w-[900px] px-6">
      <div class="flex w-full items-center justify-center gap-4 overflow-x-auto pb-2">
        <RouterLink
          v-for="t in tabs"
          :key="t.key"
          :to="t.to"
          class="group flex min-w-[160px] flex-1 flex-col items-center gap-3 outline-none focus-visible:ring-2 focus-visible:ring-[#0B63CE] focus-visible:ring-offset-4 sm:min-w-0"
          :class="isActive(t) ? 'text-[#0B63CE]' : 'text-[#111827]'"
          :aria-current="isActive(t) ? 'page' : undefined"
        >
          <span class="text-[16px] font-semibold tracking-[0.02em] sm:text-[18px]">
            {{ t.label }}
          </span>

          <div class="h-[4px] w-full overflow-hidden rounded-full bg-[#D1D5DB]">
            <div
              class="h-full rounded-full transition-all duration-300"
              :class="
                isActive(t)
                  ? 'w-full bg-[#0B63CE]'
                  : 'w-0 bg-[#0B63CE] group-hover:w-full'
              "
            ></div>
          </div>
        </RouterLink>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { useRoute } from "vue-router";

defineProps({
  tabs: { type: Array, default: () => [] },
});

const route = useRoute();

const isActive = (tab) => {
  return route.name === tab.routeName || route.path === tab.to;
};
</script>

<template>
  <div class="min-h-screen w-full bg-white text-slate-900">
    <DefaultHeader />

    <main class="flex w-full flex-1 flex-col">
      <router-view />
    </main>

    <DefaultFooter />
  </div>
</template>

<script setup>
import DefaultHeader from "@/components/layouts/DefaultHeader.vue";
import DefaultFooter from "@/components/layouts/DefaultFooter.vue";
</script>

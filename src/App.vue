<!-- src/App.vue -->
<template>
  <component :is="layoutComponent" />
</template>

<script setup>
import { computed } from "vue";
import { useRoute } from "vue-router";
import DefaultLayout from "@/layouts/DefaultLayout.vue";
import LoginLayout from "@/layouts/LoginLayout.vue";
import OrderLayout from "@/layouts/OrderLayout.vue";

const route = useRoute();

const layoutComponent = computed(() => {
  const key = route?.meta?.layout || "default";

  // login layout
  if (key === "login") return LoginLayout;

  // order layout
  if (key === "order") return OrderLayout;

  // default layout
  return DefaultLayout;
});
</script>

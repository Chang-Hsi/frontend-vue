import { createApp } from "vue";
import { createPinia } from "pinia";

import App from "./App.vue";
import router from "./router";

import PrimeVue from "primevue/config";
import i18n from "@/plugins/i18n";
import "primeicons/primeicons.css";

import "animate.css";
import "./assets/style.css";

const app = createApp(App);

app.use(createPinia());
app.use(router);
app.use(i18n);

/* PrimeVue：unstyled 模式，樣式交給 Tailwind */
app.use(PrimeVue, { unstyled: false });

app.mount("#app");

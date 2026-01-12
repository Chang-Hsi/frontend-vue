<!-- src/views/OrderDetailView.vue -->
<template>
  <div class="min-h-screen w-full" :style="pageBgStyle">
    <div class="flex w-full justify-center px-4 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-12">
      <div
        class="w-full max-w-[1200px] rounded-[18px] bg-[#eef6ff] shadow-[0_18px_50px_rgba(0,0,0,0.25)]"
      >
        <div
          class="flex w-full items-start justify-between px-5 pt-8 sm:px-10 sm:pt-10 lg:px-12"
        >
          <div class="flex items-center gap-4">
            <svg
              viewBox="0 0 24 24"
              class="h-10 w-10 flex-none"
              aria-hidden="true"
              focusable="false"
            >
              <path d="M12 2l8 4v12l-8 4-8-4V6l8-4z" fill="#2fb36c" opacity="0.25" />
              <path d="M12 2l8 4-8 4-8-4 8-4z" fill="#2a7de1" opacity="0.85" />
              <path d="M4 6l8 4v12l-8-4V6z" fill="#2fb36c" opacity="0.85" />
            </svg>

            <div class="flex flex-col leading-tight">
              <div class="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-3">
                <div
                  class="text-[20px] font-extrabold tracking-[0.06em] text-[#1f5fbf] sm:text-[22px]"
                >
                  {{ brand.name }}
                </div>
                <div
                  class="text-[14px] font-bold tracking-[0.06em] text-[#4b5563] sm:text-[16px]"
                >
                  {{ brand.subtitle }}
                </div>
              </div>
              <div
                class="text-[12px] font-bold tracking-[0.12em] text-[#1f5fbf] sm:text-[14px]"
              >
                {{ brand.enName }}
              </div>
            </div>
          </div>

          <button
            type="button"
            class="rounded-[6px] bg-[#2b6be4] px-4 py-2 text-[14px] font-bold text-white shadow hover:opacity-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0c4aa6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#eef6ff]"
            @click="openLogin"
          >
            登入
          </button>
        </div>

        <div class="px-5 pb-10 pt-7 sm:px-10 sm:pb-14 lg:px-12">
          <div
            class="w-full rounded-[16px] bg-white px-5 py-6 shadow-[0_10px_22px_rgba(0,0,0,0.10)] sm:px-8 sm:py-8"
          >
            <nav class="text-[12px] font-bold text-[#6b7280]" aria-label="breadcrumb">
              <router-link
                to="/order"
                class="hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0c4aa6] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
              >
                方案一覽
              </router-link>
              <span class="mx-2">›</span>
              <span class="text-[#9ca3af]">{{ item ? item.title : "找不到方案" }}</span>
            </nav>

            <div class="mt-4 flex w-full justify-center">
              <h1
                class="text-center text-[28px] font-black tracking-[0.12em] text-[#6b7280] sm:text-[34px]"
              >
                {{ item ? item.detail.pageTitle : "找不到方案" }}
              </h1>
            </div>

            <div class="mt-6 flex w-full flex-col gap-6 lg:flex-row lg:gap-10">
              <div class="flex w-full flex-col lg:w-[58%]">
                <div class="overflow-hidden rounded-[14px] bg-[#f3f4f6]">
                  <img
                    v-if="item"
                    class="w-full object-cover"
                    :src="item.coverUrl"
                    :alt="item.title"
                    loading="lazy"
                  />
                  <div
                    v-else
                    class="flex h-[260px] w-full items-center justify-center text-[14px] font-bold text-[#9ca3af]"
                  >
                    查無圖片
                  </div>
                </div>
              </div>

              <div class="flex w-full flex-col lg:w-[42%]">
                <div v-if="item" class="flex w-full flex-col">
                  <div
                    class="text-[22px] font-black tracking-[0.06em] text-[#111827] sm:text-[24px]"
                  >
                    {{ item.detail.productTitle }}
                  </div>

                  <div class="mt-4 text-[16px] font-black text-[#374151]">
                    {{ item.detail.priceText }}
                  </div>
                  <div class="mt-2 text-[16px] font-black text-[#374151]">
                    {{ item.detail.addonText }}
                  </div>

                  <ol
                    class="mt-4 flex list-decimal flex-col gap-2 pl-5 text-[13px] font-semibold text-[#6b7280] sm:text-[14px]"
                  >
                    <li
                      v-for="(t, idx) in item.detail.bullets"
                      :key="`${item.id}-b-${idx}`"
                    >
                      {{ t }}
                    </li>
                  </ol>

                  <div class="mt-8 flex w-full justify-center lg:justify-start">
                    <button
                      type="button"
                      class="rounded-[6px] bg-[#2b6be4] px-8 py-3 text-[14px] font-bold text-white shadow hover:opacity-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0c4aa6] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
                      :aria-label="`${item.detail.actionText}：${item.title}`"
                      @click="onOrder"
                    >
                      {{ item.detail.actionText }}
                    </button>
                  </div>
                </div>

                <div
                  v-else
                  class="flex w-full flex-col items-center justify-center py-10"
                >
                  <div class="text-[18px] font-black text-[#111827]">找不到方案</div>
                  <button
                    type="button"
                    class="mt-5 rounded-[10px] border border-[#111827] px-6 py-3 text-[14px] font-black text-[#111827] hover:bg-[#f3f4f6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0c4aa6] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
                    @click="goBack"
                  >
                    回到方案一覽
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div
          v-if="isLoginOpen"
          class="fixed inset-0 z-[999] flex items-center justify-center px-4 py-8 sm:px-8"
          @keydown="onDialogKeydown"
        >
          <div class="absolute inset-0 bg-black/40" @click="closeLogin"></div>

          <div
            ref="dialogRef"
            class="relative w-full max-w-[520px] rounded-[16px] bg-white p-6 shadow-[0_22px_60px_rgba(0,0,0,0.35)] sm:p-8 animate__animated animate__fadeInDown animate__faster"
            role="dialog"
            aria-modal="true"
            aria-labelledby="login-title-detail"
            aria-describedby="login-desc-detail"
            @click.stop
          >
            <div class="flex items-center justify-between">
              <div
                id="login-title-detail"
                class="text-[20px] font-black text-[#111827] sm:text-[22px]"
              >
                登入
              </div>

              <button
                type="button"
                class="rounded-full px-3 py-1 text-[18px] font-black text-[#6b7280] hover:bg-[#f3f4f6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0c4aa6] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
                aria-label="關閉登入視窗"
                @click="closeLogin"
              >
                ×
              </button>
            </div>

            <p
              id="login-desc-detail"
              class="mt-3 text-[13px] font-semibold text-[#6b7280] sm:text-[14px]"
            >
              請輸入帳號與密碼（示意彈窗）。
            </p>

            <form class="mt-6 flex w-full flex-col gap-4" @submit.prevent="closeLogin">
              <div class="flex w-full flex-col gap-2">
                <label
                  class="text-[14px] font-bold text-[#374151]"
                  for="login-account-detail"
                  >帳號</label
                >
                <input
                  id="login-account-detail"
                  ref="firstInputRef"
                  v-model="loginForm.account"
                  class="w-full rounded-[10px] border border-[#e5e7eb] px-4 py-3 text-[14px] outline-none focus:border-[#2b6be4] focus:ring-2 focus:ring-[#0c4aa6]/25"
                  placeholder="請輸入帳號"
                  autocomplete="username"
                />
              </div>

              <div class="flex w-full flex-col gap-2">
                <label
                  class="text-[14px] font-bold text-[#374151]"
                  for="login-password-detail"
                  >密碼</label
                >
                <input
                  id="login-password-detail"
                  v-model="loginForm.password"
                  type="password"
                  class="w-full rounded-[10px] border border-[#e5e7eb] px-4 py-3 text-[14px] outline-none focus:border-[#2b6be4] focus:ring-2 focus:ring-[#0c4aa6]/25"
                  placeholder="請輸入密碼"
                  autocomplete="current-password"
                />
              </div>

              <button
                type="submit"
                class="mt-2 w-full rounded-[10px] bg-[#2b6be4] py-3 text-[15px] font-black text-white shadow hover:opacity-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0c4aa6] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
              >
                確認
              </button>

              <button
                type="button"
                class="w-full rounded-[10px] border border-[#111827] bg-transparent py-3 text-[15px] font-black text-[#111827] hover:bg-[#f3f4f6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0c4aa6] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
                @click="closeLogin"
              >
                取消
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import {
  reactive,
  ref,
  computed,
  onMounted,
  onBeforeUnmount,
  nextTick,
  watch,
} from "vue";
import { useRoute, useRouter } from "vue-router";
import { storeToRefs } from "pinia";
import { useOrderStore } from "@/stores/order";

const route = useRoute();
const router = useRouter();

const orderStore = useOrderStore();
const { brand, pageBgUrl } = storeToRefs(orderStore);

const id = computed(() => String(route.params.id || ""));
const item = computed(() => orderStore.getById(id.value));

const pageBgStyle = computed(() => {
  return {
    backgroundImage: `url('${pageBgUrl.value}')`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
  };
});

function goBack() {
  router.push("/order");
}

function onOrder() {
  if (!item.value) return;
  openLogin();
}

const isLoginOpen = ref(false);
const loginForm = reactive({ account: "", password: "" });

const dialogRef = ref(null);
const firstInputRef = ref(null);

function openLogin() {
  isLoginOpen.value = true;
}

function closeLogin() {
  isLoginOpen.value = false;
}

function lockBodyScroll(locked) {
  const body = document.body;
  if (!body) return;
  body.style.overflow = locked ? "hidden" : "";
}

function getFocusableElements(containerEl) {
  if (!containerEl) return [];
  const selectors = [
    "a[href]",
    "button:not([disabled])",
    "textarea:not([disabled])",
    "input:not([disabled])",
    "select:not([disabled])",
    '[tabindex]:not([tabindex="-1"])',
  ].join(",");
  const nodes = Array.from(containerEl.querySelectorAll(selectors));
  return nodes.filter((el) => {
    const style = window.getComputedStyle(el);
    return style.visibility !== "hidden" && style.display !== "none";
  });
}

function focusFirstElement() {
  nextTick(() => {
    if (firstInputRef.value && typeof firstInputRef.value.focus === "function") {
      firstInputRef.value.focus();
      return;
    }
    const focusables = getFocusableElements(dialogRef.value);
    if (focusables[0] && typeof focusables[0].focus === "function") focusables[0].focus();
  });
}

function onDialogKeydown(e) {
  if (e.key === "Escape" && isLoginOpen.value) {
    closeLogin();
    return;
  }

  if (e.key !== "Tab") return;

  const focusables = getFocusableElements(dialogRef.value);
  if (focusables.length === 0) return;

  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  const active = document.activeElement;

  if (e.shiftKey) {
    if (active === first || !dialogRef.value.contains(active)) {
      e.preventDefault();
      last.focus();
    }
    return;
  }

  if (active === last) {
    e.preventDefault();
    first.focus();
  }
}

watch(isLoginOpen, (open) => {
  if (open) {
    lockBodyScroll(true);
    focusFirstElement();
    return;
  }
  lockBodyScroll(false);
});

function onKeydown(e) {
  if (e.key === "Escape" && isLoginOpen.value) closeLogin();
}

onMounted(() => {
  window.addEventListener("keydown", onKeydown);
});

onBeforeUnmount(() => {
  window.removeEventListener("keydown", onKeydown);
  lockBodyScroll(false);
});
</script>

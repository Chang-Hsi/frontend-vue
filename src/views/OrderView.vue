<!-- src/views/OrderView.vue -->
<template>
  <div class="min-h-screen w-full" :style="pageBgStyle">
    <a
      href="#main"
      class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[1000] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-[#111827] focus:shadow"
    >
      跳到主要內容
    </a>

    <header
      class="flex w-full justify-center px-4 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-12"
    >
      <div
        class="w-full max-w-[1200px] rounded-[18px] bg-[#eef6ff] shadow-[0_18px_50px_rgba(0,0,0,0.25)]"
      >
        <div
          class="flex w-full flex-col gap-6 px-5 pt-8 sm:flex-row sm:items-start sm:justify-between sm:px-10 sm:pt-10 lg:px-12"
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
            ref="loginBtnRef"
            type="button"
            class="w-full rounded-[10px] bg-[#2b6be4] px-4 py-3 text-[14px] font-bold text-white shadow hover:opacity-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0c4aa6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#eef6ff] sm:w-auto sm:rounded-[6px] sm:py-2"
            aria-haspopup="dialog"
            :aria-expanded="isLoginOpen ? 'true' : 'false'"
            :aria-controls="loginDialogId"
            @click="openLogin"
          >
            登入
          </button>
        </div>

        <div class="flex w-full justify-center pt-8 sm:pt-10">
          <h1
            class="px-6 text-center text-[28px] font-black tracking-[0.18em] text-[#6b7280] sm:text-[40px] sm:tracking-[0.20em]"
          >
            方案一覽
          </h1>
        </div>

        <main
          id="main"
          class="flex w-full flex-col px-4 pb-10 pt-8 sm:px-8 sm:pb-14 sm:pt-10 lg:px-12"
          aria-label="方案清單"
        >
          <div class="flex w-full flex-wrap justify-center gap-6 sm:gap-10">
            <section
              v-for="item in solutions"
              :key="item.id"
              class="w-full overflow-hidden rounded-[18px] bg-white shadow-[0_10px_22px_rgba(0,0,0,0.18)] sm:w-[520px]"
              :aria-label="item.title"
            >
              <div class="px-5 pt-5 sm:px-7 sm:pt-7">
                <div class="overflow-hidden rounded-[10px] bg-[#f3f4f6]">
                  <img
                    class="h-[170px] w-full object-cover sm:h-[190px]"
                    :src="item.coverUrl"
                    :alt="item.title"
                    loading="lazy"
                  />
                </div>
              </div>

              <div class="mt-5 flex w-full flex-col items-center px-6 sm:mt-6 sm:px-10">
                <h2
                  class="text-center text-[20px] font-black tracking-[0.10em] text-[#6b7280] sm:text-[22px]"
                >
                  {{ item.title }}
                </h2>

                <p
                  class="mt-3 text-center text-[13px] font-semibold tracking-[0.10em] text-[#9ca3af] sm:mt-4 sm:text-[14px]"
                >
                  {{ item.desc }}
                </p>

                <div class="mt-5 h-[1px] w-full bg-[#e5e7eb] sm:mt-6"></div>

                <button
                  type="button"
                  class="my-5 w-full rounded-[10px] bg-[#2b6be4] px-8 py-3 text-[14px] font-bold text-white shadow hover:opacity-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0c4aa6] focus-visible:ring-offset-2 focus-visible:ring-offset-white sm:my-6 sm:w-auto sm:rounded-[6px]"
                  :aria-label="`查看更多：${item.title}`"
                  @click="goDetail(item.id)"
                >
                  查看更多
                </button>
              </div>
            </section>
          </div>
        </main>
      </div>
    </header>

    <div
      v-if="isLoginOpen"
      class="fixed inset-0 z-[999] flex items-center justify-center px-4 py-8 sm:px-8"
      @keydown="onDialogKeydown"
    >
      <div class="absolute inset-0 bg-black/40" @click="closeLogin"></div>

      <div
        :id="loginDialogId"
        ref="dialogRef"
        class="relative w-full max-w-[520px] rounded-[16px] bg-white p-6 shadow-[0_22px_60px_rgba(0,0,0,0.35)] sm:p-8 animate__animated animate__fadeInDown animate__faster"
        role="dialog"
        aria-modal="true"
        :aria-labelledby="loginTitleId"
        :aria-describedby="loginDescId"
        @click.stop
      >
        <div class="flex items-center justify-between">
          <div
            :id="loginTitleId"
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
          :id="loginDescId"
          class="mt-3 text-[13px] font-semibold text-[#6b7280] sm:text-[14px]"
        >
          請輸入帳號與密碼（示意彈窗，目前不會送出登入）。
        </p>

        <form class="mt-6 flex w-full flex-col gap-4" @submit.prevent="closeLogin">
          <div class="flex w-full flex-col gap-2">
            <label class="text-[14px] font-bold text-[#374151]" :for="accountId"
              >帳號</label
            >
            <input
              :id="accountId"
              ref="firstInputRef"
              v-model="loginForm.account"
              class="w-full rounded-[10px] border border-[#e5e7eb] px-4 py-3 text-[14px] outline-none focus:border-[#2b6be4] focus:ring-2 focus:ring-[#0c4aa6]/25"
              placeholder="請輸入帳號"
              autocomplete="username"
            />
          </div>

          <div class="flex w-full flex-col gap-2">
            <label class="text-[14px] font-bold text-[#374151]" :for="passwordId"
              >密碼</label
            >
            <input
              :id="passwordId"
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
</template>

<script setup>
import {
  reactive,
  ref,
  computed,
  onBeforeUnmount,
  onMounted,
  watch,
  nextTick,
} from "vue";
import { useRouter } from "vue-router";
import { storeToRefs } from "pinia";
import { useOrderStore } from "@/stores/order";

const router = useRouter();
const orderStore = useOrderStore();
const { brand, solutions, pageBgUrl } = storeToRefs(orderStore);

const pageBgStyle = computed(() => {
  return {
    backgroundImage: `url('${pageBgUrl.value}')`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
  };
});

function goDetail(id) {
  router.push(`/order/${id}`);
}

const isLoginOpen = ref(false);
const loginForm = reactive({ account: "", password: "" });

const loginBtnRef = ref(null);
const dialogRef = ref(null);
const firstInputRef = ref(null);

const loginDialogId = "login-dialog";
const loginTitleId = "login-title";
const loginDescId = "login-desc";
const accountId = "login-account";
const passwordId = "login-password";

function openLogin() {
  isLoginOpen.value = true;
}

function closeLogin() {
  isLoginOpen.value = false;
}

function onKeydown(e) {
  if (e.key === "Escape" && isLoginOpen.value) closeLogin();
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

function restoreFocusToLoginButton() {
  nextTick(() => {
    if (loginBtnRef.value && typeof loginBtnRef.value.focus === "function") {
      loginBtnRef.value.focus();
    }
  });
}

function onDialogKeydown(e) {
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
  restoreFocusToLoginButton();
});

onMounted(() => {
  window.addEventListener("keydown", onKeydown);
});

onBeforeUnmount(() => {
  window.removeEventListener("keydown", onKeydown);
  lockBodyScroll(false);
});
</script>

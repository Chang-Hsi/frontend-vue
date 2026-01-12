<template>
  <header
    class="sticky top-0 z-[80] w-full transition-colors duration-300"
    :class="headerSolid ? 'bg-[#f3f3f3]' : 'bg-transparent'"
    role="banner"
    @mouseenter="setHeaderHover(true)"
    @mouseleave="setHeaderHover(false)"
  >
    <div
      class="mx-auto flex h-[86px] w-full max-w-[1200px] items-center justify-between px-6"
    >
      <RouterLink
        to="/"
        class="flex items-center gap-3 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0c4aa6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f3f3f3]"
        :aria-label="t('header.home')"
        @click="closeAllMenus"
      >
        <div
          class="flex h-10 w-10 items-center justify-center rounded-lg bg-white shadow-sm"
          aria-hidden="true"
        >
          <svg viewBox="0 0 24 24" class="h-6 w-6">
            <path d="M12 2l8 4v12l-8 4-8-4V6l8-4z" fill="#2fb36c" opacity="0.25" />
            <path d="M12 2l8 4-8 4-8-4 8-4z" fill="#2a7de1" opacity="0.85" />
            <path d="M4 6l8 4v12l-8-4V6z" fill="#2fb36c" opacity="0.85" />
          </svg>
        </div>

        <div class="flex flex-col leading-tight">
          <div class="text-[18px] font-bold text-[#0c4aa6]">{{ t("brand.name") }}</div>
          <div class="text-[13px] font-semibold tracking-[0.08em] text-[#0c4aa6]">
            {{ t("brand.en") }}
          </div>
        </div>
      </RouterLink>

      <nav class="hidden lg:flex items-center gap-8" :aria-label="t('header.primaryNav')">
        <div
          v-for="item in navItems"
          :key="item.key"
          class="group relative flex h-[84px] items-center"
          @mouseenter="onOpen(item.key)"
          @mouseleave="scheduleClose(item.key)"
        >
          <button
            type="button"
            class="flex items-center gap-2 rounded-md text-[16px] font-semibold text-[#1f2937] transition-colors hover:text-[#0c4aa6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0c4aa6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f3f3f3]"
            :aria-haspopup="item.menuType !== 'none' ? 'menu' : undefined"
            :aria-expanded="
              item.menuType !== 'none' ? String(isOpen(item.key)) : undefined
            "
            :aria-controls="item.menuType !== 'none' ? `menu-${item.key}` : undefined"
            @focus="onOpen(item.key)"
            @blur="onBlurClose(item.key)"
            @keydown.escape.prevent="onClose(item.key)"
            @click="go(item)"
          >
            <span>{{ item.label }}</span>
          </button>

          <div
            v-if="item.underline"
            class="pointer-events-none absolute bottom-0 left-1/2 h-[4px] w-[110px] -translate-x-1/2 bg-[#0c4aa6] origin-left scale-x-0 opacity-0 transition-all duration-400 ease-out group-hover:scale-x-100 group-hover:opacity-100 group-focus-within:scale-x-100 group-focus-within:opacity-100"
          ></div>

          <div
            v-if="item.menuType === 'list' && item.children && item.children.length"
            v-show="isOpen(item.key)"
            :id="`menu-${item.key}`"
            class="absolute left-1/2 top-[84px] -translate-x-1/2"
            role="menu"
            :aria-label="item.label"
            @mouseenter="onOpen(item.key)"
            @mouseleave="scheduleClose(item.key)"
          >
            <div
              class="w-max min-w-[220px] rounded-b-[36px] bg-white px-10 py-7 shadow-[0_10px_24px_rgba(0,0,0,0.14)] whitespace-nowrap"
            >
              <div class="flex flex-col gap-4 text-center">
                <RouterLink
                  v-for="child in item.children"
                  :key="child.key"
                  :to="child.to"
                  class="pointer-events-auto rounded-md text-[16px] font-semibold text-[#1f2937] hover:text-[#0c4aa6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0c4aa6] focus-visible:ring-offset-2 focus-visible:ring-offset-white whitespace-nowrap"
                  role="menuitem"
                  @click="closeAllMenus"
                >
                  {{ child.label }}
                </RouterLink>
              </div>
            </div>
          </div>

          <div
            v-if="item.menuType === 'mega' && item.children && item.children.length"
            v-show="isOpen(item.key)"
            :id="`menu-${item.key}`"
            class="absolute left-1/2 top-[84px] -translate-x-1/2"
            role="menu"
            :aria-label="item.label"
            @mouseenter="onOpen(item.key)"
            @mouseleave="scheduleClose(item.key)"
          >
            <div
              class="max-w-[760px] rounded-b-[36px] bg-white px-10 py-8 shadow-[0_10px_24px_rgba(0,0,0,0.14)] overflow-x-auto"
            >
              <div class="flex items-start gap-10 whitespace-nowrap">
                <div
                  v-for="col in item.children"
                  :key="col.key"
                  class="max-w-[190px] shrink-0"
                >
                  <RouterLink
                    :to="col.to"
                    class="pointer-events-auto block rounded-md text-[18px] font-bold text-[#1f2937] hover:text-[#0c4aa6] whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0c4aa6] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
                    role="menuitem"
                    @click="closeAllMenus"
                  >
                    {{ col.label }}
                  </RouterLink>

                  <div
                    v-if="col.items && col.items.length"
                    class="mt-3 flex flex-col gap-2"
                  >
                    <RouterLink
                      v-for="sub in col.items"
                      :key="sub.key"
                      :to="sub.to"
                      class="pointer-events-auto rounded-md text-[15px] font-medium text-[#374151] hover:text-[#0c4aa6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0c4aa6] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
                      role="menuitem"
                      @click="closeAllMenus"
                    >
                      {{ sub.label }}
                    </RouterLink>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <div class="flex items-center gap-3">
        <button
          type="button"
          class="hidden lg:inline-flex rounded-full border border-[#111827] bg-transparent px-5 py-2 text-[15px] font-bold text-[#111827] hover:bg-[#266bd3] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0c4aa6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f3f3f3]"
          :aria-label="t('header.orderNow')"
          @click="goOrderPage"
        >
          {{ t("header.orderNow") }}
        </button>

        <button
          type="button"
          class="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-full border border-[#cfd3d8] bg-white text-[#111827] hover:border-[#0c4aa6] hover:text-[#0c4aa6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0c4aa6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f3f3f3]"
          :aria-label="t('header.openMenu')"
          aria-haspopup="dialog"
          :aria-expanded="String(mobileOpen)"
          aria-controls="mobile-drawer"
          @click="openMobile"
          @keydown.escape.prevent="closeMobile"
        >
          <svg
            viewBox="0 0 24 24"
            class="h-5 w-5"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            aria-hidden="true"
          >
            <path stroke-linecap="round" d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </button>

        <div class="relative">
          <button
            type="button"
            class="flex h-10 w-10 items-center justify-center rounded-full border border-[#cfd3d8] bg-white text-[#111827] hover:border-[#0c4aa6] hover:text-[#0c4aa6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0c4aa6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f3f3f3]"
            :aria-label="t('header.language')"
            aria-haspopup="menu"
            :aria-expanded="String(langOpen)"
            aria-controls="lang-menu"
            @click="toggleLangMenu"
            @keydown.escape.prevent="closeLangMenu"
          >
            <svg
              viewBox="0 0 24 24"
              class="h-5 w-5"
              fill="none"
              stroke="currentColor"
              stroke-width="1.8"
              aria-hidden="true"
            >
              <path d="M12 22a10 10 0 1 0-10-10 10 10 0 0 0 10 10Z" />
              <path d="M2 12h20" />
              <path
                d="M12 2c2.8 2.7 4.4 6.3 4.4 10S14.8 19.3 12 22c-2.8-2.7-4.4-6.3-4.4-10S9.2 4.7 12 2Z"
              />
            </svg>
          </button>

          <div
            v-show="langOpen"
            id="lang-menu"
            class="absolute right-0 top-[46px] z-50 w-[170px] overflow-hidden rounded-xl border border-[#e5e7eb] bg-white shadow-[0_12px_28px_rgba(0,0,0,0.12)]"
            role="menu"
            :aria-label="t('header.language')"
          >
            <button
              type="button"
              role="menuitem"
              class="flex w-full items-center justify-between px-4 py-3 text-[15px] font-semibold text-[#111827] hover:bg-[#f3f4f6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0c4aa6] focus-visible:ring-inset"
              @click="setLocale('zh-TW')"
            >
              <span>繁體中文</span>
              <span v-if="locale === 'zh-TW'" class="text-[#0c4aa6]" aria-hidden="true"
                >✓</span
              >
            </button>

            <button
              type="button"
              role="menuitem"
              class="flex w-full items-center justify-between px-4 py-3 text-[15px] font-semibold text-[#111827] hover:bg-[#f3f4f6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0c4aa6] focus-visible:ring-inset"
              @click="setLocale('en')"
            >
              <span>English</span>
              <span v-if="locale === 'en'" class="text-[#0c4aa6]" aria-hidden="true"
                >✓</span
              >
            </button>
          </div>
        </div>
      </div>
    </div>

    <div
      class="fixed inset-0 z-[60] bg-black/30 transition-opacity duration-300 ease-out lg:hidden"
      :class="
        mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      "
      aria-hidden="true"
      @click="closeMobile"
    ></div>

    <aside
      id="mobile-drawer"
      class="fixed right-0 top-0 z-[70] h-screen w-[88vw] max-w-[380px] bg-white shadow-[0_18px_60px_rgba(0,0,0,0.25)] transition-transform duration-300 ease-out lg:hidden"
      :class="mobileOpen ? 'translate-x-0' : 'translate-x-full'"
      role="dialog"
      aria-modal="true"
      :aria-label="t('header.mobileMenu')"
      @keydown.escape.prevent="closeMobile"
    >
      <div class="flex h-full flex-col">
        <div
          class="flex items-center justify-between border-b border-[#e5e7eb] px-5 py-4"
        >
          <div class="text-[16px] font-bold text-[#111827]">{{ t("header.menu") }}</div>
          <button
            type="button"
            class="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#e5e7eb] text-[#111827] hover:border-[#0c4aa6] hover:text-[#0c4aa6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0c4aa6] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
            :aria-label="t('header.closeMenu')"
            @click="closeMobile"
          >
            <svg
              viewBox="0 0 24 24"
              class="h-5 w-5"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              aria-hidden="true"
            >
              <path stroke-linecap="round" d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <div class="flex flex-1 flex-col overflow-y-auto px-5 py-4">
          <button
            type="button"
            class="flex w-full items-center justify-between rounded-xl px-4 py-3 text-left text-[16px] font-bold text-[#111827] hover:bg-[#f3f4f6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0c4aa6]"
            :aria-expanded="String(mobileOpenKey === 'about')"
            @click="toggleMobileSection('about')"
          >
            <span>{{ t("nav.about") }}</span>
            <span class="text-[#0c4aa6]" aria-hidden="true">{{
              mobileOpenKey === "about" ? "−" : "+"
            }}</span>
          </button>

          <div v-show="mobileOpenKey === 'about'" class="mt-2 flex flex-col gap-2 pl-2">
            <RouterLink
              v-for="child in mobileAbout"
              :key="child.key"
              :to="child.to"
              class="rounded-lg px-4 py-2 text-[15px] font-semibold text-[#1f2937] hover:bg-[#f3f4f6] hover:text-[#0c4aa6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0c4aa6]"
              @click="closeAllMenus"
            >
              {{ child.label }}
            </RouterLink>
          </div>

          <button
            type="button"
            class="mt-3 flex w-full items-center justify-between rounded-xl px-4 py-3 text-left text-[16px] font-bold text-[#111827] hover:bg-[#f3f4f6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0c4aa6]"
            :aria-expanded="String(mobileOpenKey === 'solution')"
            @click="toggleMobileSection('solution')"
          >
            <span>{{ t("nav.solution") }}</span>
            <span class="text-[#0c4aa6]" aria-hidden="true">{{
              mobileOpenKey === "solution" ? "−" : "+"
            }}</span>
          </button>

          <div
            v-show="mobileOpenKey === 'solution'"
            class="mt-2 flex flex-col gap-3 pl-2"
          >
            <div v-for="col in mobileSolutions" :key="col.key" class="flex flex-col">
              <RouterLink
                :to="col.to"
                class="rounded-lg px-4 py-2 text-[15px] font-bold text-[#111827] hover:bg-[#f3f4f6] hover:text-[#0c4aa6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0c4aa6]"
                @click="closeAllMenus"
              >
                {{ col.label }}
              </RouterLink>

              <div
                v-if="col.items && col.items.length"
                class="mt-1 flex flex-col gap-1 pl-4"
              >
                <RouterLink
                  v-for="sub in col.items"
                  :key="sub.key"
                  :to="sub.to"
                  class="rounded-lg px-4 py-2 text-[14px] font-semibold text-[#374151] hover:bg-[#f3f4f6] hover:text-[#0c4aa6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0c4aa6]"
                  @click="closeAllMenus"
                >
                  {{ sub.label }}
                </RouterLink>
              </div>
            </div>
          </div>

          <button
            type="button"
            class="mt-3 flex w-full items-center justify-between rounded-xl px-4 py-3 text-left text-[16px] font-bold text-[#111827] hover:bg-[#f3f4f6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0c4aa6]"
            :aria-expanded="String(mobileOpenKey === 'cases')"
            @click="toggleMobileSection('cases')"
          >
            <span>{{ t("nav.cases") }}</span>
            <span class="text-[#0c4aa6]" aria-hidden="true">{{
              mobileOpenKey === "cases" ? "−" : "+"
            }}</span>
          </button>

          <div v-show="mobileOpenKey === 'cases'" class="mt-2 flex flex-col gap-2 pl-2">
            <RouterLink
              v-for="child in mobileCases"
              :key="child.key"
              :to="child.to"
              class="rounded-lg px-4 py-2 text-[15px] font-semibold text-[#1f2937] hover:bg-[#f3f4f6] hover:text-[#0c4aa6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0c4aa6]"
              @click="closeAllMenus"
            >
              {{ child.label }}
            </RouterLink>
          </div>

          <RouterLink
            to="/news"
            class="mt-4 rounded-xl px-4 py-3 text-[16px] font-bold text-[#111827] hover:bg-[#f3f4f6] hover:text-[#0c4aa6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0c4aa6]"
            @click="closeAllMenus"
          >
            {{ t("nav.news") }}
          </RouterLink>

          <RouterLink
            :to="{ path: '/', hash: '#home-connect' }"
            class="mt-2 rounded-xl px-4 py-3 text-[16px] font-bold text-[#111827] hover:bg-[#f3f4f6] hover:text-[#0c4aa6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0c4aa6]"
            @click="closeAllMenus"
          >
            {{ t("nav.contact") }}
          </RouterLink>

          <button
            type="button"
            class="mt-5 w-full rounded-full border border-[#111827] bg-transparent px-5 py-3 text-[15px] font-bold text-[#111827] hover:bg-[#f3f4f6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0c4aa6] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
            :aria-label="t('header.orderNow')"
            @click="goOrderPage"
          >
            {{ t("header.orderNow") }}
          </button>
        </div>
      </div>
    </aside>
  </header>
</template>

<script setup>
import { computed, ref, onBeforeUnmount, watch } from "vue";
import { useI18n } from "vue-i18n";
import { useRouter, useRoute } from "vue-router";

const { t, locale } = useI18n();
const router = useRouter();
const route = useRoute();

const langOpen = ref(false);
const mobileOpen = ref(false);
const mobileOpenKey = ref("");

const isAtTop = ref(true);
const isHeaderHover = ref(false);
const pinnedKey = ref("");

/* ✅ Nav 下拉選單目前開啟的 key */
const openKey = ref("");

/* ✅ 延遲關閉：每個 key 一個 timer（2 秒後關閉） */
const closeTimerMap = new Map();

function clearCloseTimer(key) {
  const t = closeTimerMap.get(key);
  if (t) {
    window.clearTimeout(t);
    closeTimerMap.delete(key);
  }
}

function clearAllCloseTimers() {
  closeTimerMap.forEach((t) => window.clearTimeout(t));
  closeTimerMap.clear();
}

/* ✅ 你原本的 headerSolid 邏輯保留 */
const headerSolid = computed(() => {
  return !isAtTop.value || isHeaderHover.value || openKey.value !== "" || langOpen.value;
});

function setHeaderHover(val) {
  isHeaderHover.value = val;
}

function onScroll() {
  isAtTop.value = window.scrollY <= 2;
}

/* =========================
 * 語系選單
 * ========================= */
function toggleLangMenu() {
  langOpen.value = !langOpen.value;
}

function closeLangMenu() {
  langOpen.value = false;
}

function setLocale(next) {
  locale.value = next;
  closeLangMenu();
}

/* =========================
 * Mobile Drawer
 * ========================= */
function openMobile() {
  mobileOpen.value = true;
  mobileOpenKey.value = "";
  closeLangMenu();
  openKey.value = "";
  clearAllCloseTimers();
  document.body.style.overflow = "hidden";
}

function closeMobile() {
  mobileOpen.value = false;
  mobileOpenKey.value = "";

  window.setTimeout(() => {
    if (!mobileOpen.value) document.body.style.overflow = "";
  }, 300);
}

function toggleMobileSection(key) {
  mobileOpenKey.value = mobileOpenKey.value === key ? "" : key;
}

/* =========================
 * Nav（桌機）下拉選單開關
 * ========================= */
function isOpen(key) {
  return openKey.value === key;
}

function onOpen(key, force = false) {
  clearCloseTimer(key);

  // 如果已固定在某個 key，滑過別的不要搶走（符合「點擊固定」直覺）
  if (!force && pinnedKey.value && pinnedKey.value !== key) return;

  openKey.value = key;
}

function onClose(key) {
  clearCloseTimer(key);
  if (openKey.value === key) openKey.value = "";
  if (pinnedKey.value === key) pinnedKey.value = "";
}

function scheduleClose(key) {
  // 點擊固定中的 key，不要排程關閉
  if (pinnedKey.value === key) return;

  clearCloseTimer(key);

  const t = window.setTimeout(() => {
    if (openKey.value === key) openKey.value = "";
    closeTimerMap.delete(key);
  }, 1000);

  closeTimerMap.set(key, t);
}

function closeAllMenus() {
  openKey.value = "";
  pinnedKey.value = "";
  clearAllCloseTimers();
  closeLangMenu();
  closeMobile();
}

function go(item) {
  if (item.menuType !== "none") {
    // 點擊切換固定/取消固定
    if (pinnedKey.value === item.key) {
      onClose(item.key);
      return;
    }
    pinnedKey.value = item.key;
    onOpen(item.key, true);
    return;
  }

  if (item.to) {
    router.push(item.to);
    closeAllMenus();
  }
}

function goOrderPage() {
  router.push("/order");
}

function onBlurClose(key) {
  window.requestAnimationFrame(() => {
    const active = document.activeElement;
    const menu = document.getElementById(`menu-${key}`);
    if (!menu) return onClose(key);
    if (menu.contains(active)) return;
    onClose(key);
  });
}

/* =========================
 * 點擊外部關閉語系選單）
 * ========================= */
function onDocClick(e) {
  if (langOpen.value) {
    const root = e.target.closest && e.target.closest("[aria-controls='lang-menu']");
    const menu = document.getElementById("lang-menu");
    if (!root && !(menu && menu.contains(e.target))) closeLangMenu();
  }
}

/* =========================
 * Nav Items）
 * ========================= */
const navItems = computed(() => [
  {
    key: "about",
    label: t("nav.about"),
    menuType: "list",
    underline: true,
    to: "/about",
    children: [
      { key: "intro", label: t("nav.aboutIntro"), to: "/about" },
      { key: "org", label: t("nav.aboutOrg"), to: "/organization" },
      { key: "patent", label: t("nav.aboutAwards"), to: "/awards" },
    ],
  },
  {
    key: "solution",
    label: t("nav.solution"),
    menuType: "mega",
    underline: true,
    to: "/solutions",
    children: [
      { key: "b1", label: t("solution.b1"), to: "/solutions/smart-building", items: [] },
      { key: "b2", label: t("solution.b2"), to: "/solutions/smart-energy", items: [] },
      {
        key: "b3",
        label: t("solution.b3"),
        to: "/solutions/carbon",
        items: [
          {
            key: "b3-1",
            label: t("solution.b3_1"),
            to: "/solutions/carbon/ghg-inventory",
          },
          { key: "b3-2", label: t("solution.b3_2"), to: "/solutions/carbon/cfv" },
        ],
      },
      { key: "b4", label: t("solution.b4"), to: "/solutions/digital-twins", items: [] },
      { key: "b5", label: t("solution.b5"), to: "/solutions/smart-fm", items: [] },
    ],
  },
  {
    key: "cases",
    label: t("nav.cases"),
    menuType: "list",
    underline: true,
    to: "/cases",
    children: [
      { key: "case-1", label: t("cases.c1"), to: "/cases/facility-management" },
      { key: "case-2", label: t("cases.c2"), to: "/cases/smart-building-ems" },
      { key: "case-3", label: t("cases.c3"), to: "/cases/smart-house" },
      { key: "case-4", label: t("cases.c4"), to: "/cases/digital-twins" },
    ],
  },
  {
    key: "news",
    label: t("nav.news"),
    menuType: "none",
    underline: true,
    to: "/news",
    children: [],
  },
  {
    key: "contact",
    label: t("nav.contact"),
    menuType: "none",
    underline: true,
    to: { path: "/", hash: "#home-connect" },
    children: [],
  },
]);

/* =========================
 * Mobile 用的衍生清單
 * ========================= */
const mobileAbout = computed(
  () => navItems.value.find((x) => x.key === "about")?.children || []
);
const mobileCases = computed(
  () => navItems.value.find((x) => x.key === "cases")?.children || []
);
const mobileSolutions = computed(
  () => navItems.value.find((x) => x.key === "solution")?.children || []
);

/* =========================
 * LifeCycle / Events
 * ========================= */
document.addEventListener("click", onDocClick);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

watch(
  () => route.fullPath,
  () => {
    closeAllMenus();
  }
);

onBeforeUnmount(() => {
  document.removeEventListener("click", onDocClick);
  window.removeEventListener("scroll", onScroll);

  clearAllCloseTimers();
  document.body.style.overflow = "";
});
</script>

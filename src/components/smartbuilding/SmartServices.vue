<!-- src/components/smartbuilding/SmartServices.vue -->
<template>
  <section
    class="w-full"
    role="region"
    :aria-label="t('solutions.smartBuilding.services.aria')"
  >
    <div class="relative w-full overflow-hidden" :style="bgStyle">
      <div class="relative mx-auto flex w-full max-w-[1200px] flex-col px-6">
        <h2
          class="text-center text-[32px] font-extrabold tracking-[0.08em] text-black md:text-[32px] pt-20"
        >
          {{ t("solutions.smartBuilding.services.title") }}
        </h2>

        <div class="flex w-full flex-col gap-y-10 md:flex-row md:flex-wrap md:gap-x-2">
          <div class="min-w-0 flex-1">
            <div
              :id="panelId"
              class="relative w-full max-w-[860px]"
              role="tabpanel"
              tabindex="0"
              :aria-label="t('solutions.smartBuilding.services.panelAria')"
              :aria-labelledby="activeTabDomId"
            >
              <img
                class="block h-auto w-full"
                :src="baseImage"
                :alt="t('solutions.smartBuilding.services.baseImageAlt')"
              />

              <img
                v-for="(it, idx) in menuItems"
                :key="it.id"
                class="pointer-events-none absolute inset-0 h-full w-full object-contain opacity-100 filter transition-[filter,opacity] duration-200"
                :class="
                  activeId === it.id
                    ? 'brightness-100 opacity-100'
                    : 'brightness-[0.35] opacity-35'
                "
                :style="{ zIndex: activeId === it.id ? 50 : idx + 1 }"
                :src="it.overlayImage"
                alt=""
                role="presentation"
              />
            </div>
          </div>

          <div
            class="flex w-full flex-row flex-wrap gap-2.5 md:my-auto md:w-[260px] md:flex-col"
            role="tablist"
            :aria-label="t('solutions.smartBuilding.services.listAria')"
            @keydown="onTabsKeydown"
          >
            <button
              v-for="it in menuItems"
              :key="it.id"
              :id="tabDomId(it.id)"
              type="button"
              role="tab"
              class="h-11 w-full cursor-pointer rounded-lg border border-black/10 bg-white font-bold text-[#0b63ce] shadow-[0_6px_16px_rgba(0,0,0,0.06)] transition-all duration-150 active:scale-[0.98] md:w-auto"
              :class="activeId === it.id ? 'bg-[#9badc4] text-[#0b63ce]' : ''"
              :aria-selected="String(activeId === it.id)"
              :aria-controls="panelId"
              :tabindex="activeId === it.id ? 0 : -1"
              :aria-label="
                t('solutions.smartBuilding.services.openItemAria', { title: it.menu })
              "
              @click="selectItem(it.id)"
            >
              {{ it.menu }}
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { onMounted, onBeforeUnmount, ref, computed } from "vue";
import { useI18n } from "vue-i18n";

import baseImage from "../../assets/imgs/base.png";
import hlWCImage from "../../assets/imgs/hl-wc.png";
import hlWindowImage from "../../assets/imgs/hl-window.png";
import hlServiceImage from "../../assets/imgs/hl-service.png";

const { t } = useI18n();

const bgStyle = {};

const baseItems = [
  { id: "remote-ue-item-3", labelKey: "wc", overlayImage: hlWCImage },
  { id: "remote-ue-item-4", labelKey: "window", overlayImage: hlWindowImage },
  { id: "remote-ue-item-5", labelKey: "service", overlayImage: hlServiceImage },
];

const menuItems = computed(() =>
  baseItems.map((x) => ({
    ...x,
    menu: t(`solutions.smartBuilding.services.items.${x.labelKey}`),
  }))
);

const activeId = ref(baseItems[0].id);

const panelId = "smart-services-panel";

function tabDomId(id) {
  return `smart-services-tab-${id}`;
}

const activeTabDomId = computed(() => tabDomId(activeId.value));

function applyHash() {
  const h = (window.location.hash || "").replace("#", "").trim();
  if (!h) return;
  const found = baseItems.find((x) => x.id === h);
  if (found) activeId.value = found.id;
}

function selectItem(id) {
  activeId.value = id;
  history.replaceState(null, "", `#${id}`);

  window.requestAnimationFrame(() => {
    const el = document.getElementById(tabDomId(id));
    if (el) el.focus({ preventScroll: true });
  });
}

function onHashChange() {
  applyHash();
}

function onTabsKeydown(e) {
  const keys = [
    "ArrowUp",
    "ArrowDown",
    "ArrowLeft",
    "ArrowRight",
    "Home",
    "End",
    "Enter",
    " ",
  ];
  if (!keys.includes(e.key)) return;

  const ids = baseItems.map((x) => x.id);
  const currentIndex = ids.indexOf(activeId.value);

  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    selectItem(activeId.value);
    return;
  }

  if (e.key === "Home") {
    e.preventDefault();
    selectItem(ids[0]);
    return;
  }

  if (e.key === "End") {
    e.preventDefault();
    selectItem(ids[ids.length - 1]);
    return;
  }

  let nextIndex = currentIndex;

  if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
    e.preventDefault();
    nextIndex = currentIndex <= 0 ? ids.length - 1 : currentIndex - 1;
    selectItem(ids[nextIndex]);
    return;
  }

  if (e.key === "ArrowDown" || e.key === "ArrowRight") {
    e.preventDefault();
    nextIndex = currentIndex >= ids.length - 1 ? 0 : currentIndex + 1;
    selectItem(ids[nextIndex]);
    return;
  }
}

onMounted(() => {
  applyHash();
  window.addEventListener("hashchange", onHashChange);
});

onBeforeUnmount(() => {
  window.removeEventListener("hashchange", onHashChange);
});
</script>

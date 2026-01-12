<!-- src/components/layout/AppFooter.vue -->
<template>
  <footer class="w-full bg-[#f3f3f3]">
    <div class="border-t border-slate-200">
      <div
        class="mx-auto flex w-full max-w-[1200px] flex-col px-6 pt-12 lg:flex-row lg:items-start lg:justify-between lg:gap-24"
      >
        <div class="flex w-full flex-col gap-4 lg:max-w-[420px]">
          <div class="text-[20px] font-extrabold tracking-[0.06em] text-[#2b2b2b]">
            {{ t("footer.companyName") }}
          </div>

          <div class="flex flex-col gap-2 text-[15px] font-semibold text-[#2b2b2b]">
            <div class="flex flex-wrap items-center gap-2">
              <span class="text-[#2b2b2b]">{{ t("footer.phoneLabel") }} /</span>
              <a
                :href="t('footer.phoneHref')"
                class="text-[#0c4aa6] underline underline-offset-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0c4aa6] focus-visible:ring-offset-2"
                :aria-label="t('footer.phoneAria')"
              >
                {{ t("footer.phoneText") }}
              </a>
            </div>

            <div class="flex flex-wrap items-center gap-2">
              <span class="text-[#2b2b2b]">{{ t("footer.emailLabel") }} /</span>
              <a
                :href="t('footer.emailHref')"
                class="text-[#0c4aa6] underline underline-offset-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0c4aa6] focus-visible:ring-offset-2"
                :aria-label="t('footer.emailAria')"
              >
                {{ t("footer.emailText") }}
              </a>
            </div>
          </div>

          <div
            class="mt-4 w-full overflow-hidden rounded-md border border-slate-200 bg-white"
          >
            <iframe
              class="h-[170px] w-full"
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
              :src="mapEmbedSrc"
              :title="t('footer.mapTitle')"
              :aria-label="t('footer.mapAria')"
            ></iframe>
          </div>

          <a
            class="mt-3 inline-flex items-center gap-2 text-[14px] font-semibold text-[#0c4aa6] underline underline-offset-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0c4aa6] focus-visible:ring-offset-2"
            :href="mapHref"
            target="_blank"
            rel="noopener noreferrer"
            :aria-label="t('footer.openMapAria')"
          >
            {{ t("footer.openMap") }}
            <span aria-hidden="true">↗</span>
          </a>
        </div>

        <div class="mt-10 w-full lg:mt-0">
          <div class="flex w-full border-t border-slate-200 pt-8 lg:border-t-0 lg:pt-0">
            <div class="flex w-full flex-col gap-10 md:flex-row md:gap-12">
              <div class="min-w-[100px]">
                <div class="text-[16px] font-extrabold tracking-[0.04em] text-[#2b2b2b]">
                  {{ t("footer.cols.about.title") }}
                </div>
                <div class="mt-4 flex flex-col gap-3 text-[14px] text-[#404040]">
                  <a
                    href="#"
                    class="hover:text-[#0c4aa6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0c4aa6] focus-visible:ring-offset-2"
                    >{{ t("footer.cols.about.links.l1") }}</a
                  >
                  <a
                    href="#"
                    class="hover:text-[#0c4aa6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0c4aa6] focus-visible:ring-offset-2"
                    >{{ t("footer.cols.about.links.l2") }}</a
                  >
                  <a
                    href="#"
                    class="hover:text-[#0c4aa6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0c4aa6] focus-visible:ring-offset-2"
                    >{{ t("footer.cols.about.links.l3") }}</a
                  >
                </div>
              </div>

              <div class="min-w-[120px]">
                <div class="text-[16px] font-extrabold tracking-[0.04em] text-[#2b2b2b]">
                  {{ t("footer.cols.solutions.title") }}
                </div>
                <div class="mt-4 flex flex-col gap-3 text-[14px] text-[#404040]">
                  <a
                    href="#"
                    class="hover:text-[#0c4aa6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0c4aa6] focus-visible:ring-offset-2"
                    >{{ t("footer.cols.solutions.links.l1") }}</a
                  >
                  <a
                    href="#"
                    class="hover:text-[#0c4aa6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0c4aa6] focus-visible:ring-offset-2"
                    >{{ t("footer.cols.solutions.links.l2") }}</a
                  >
                  <a
                    href="#"
                    class="hover:text-[#0c4aa6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0c4aa6] focus-visible:ring-offset-2"
                    >{{ t("footer.cols.solutions.links.l3") }}</a
                  >
                  <a
                    href="#"
                    class="hover:text-[#0c4aa6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0c4aa6] focus-visible:ring-offset-2"
                    >{{ t("footer.cols.solutions.links.l4") }}</a
                  >
                  <a
                    href="#"
                    class="hover:text-[#0c4aa6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0c4aa6] focus-visible:ring-offset-2"
                    >{{ t("footer.cols.solutions.links.l5") }}</a
                  >
                  <a
                    href="#"
                    class="hover:text-[#0c4aa6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0c4aa6] focus-visible:ring-offset-2"
                    >{{ t("footer.cols.solutions.links.l6") }}</a
                  >
                  <a
                    href="#"
                    class="hover:text-[#0c4aa6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0c4aa6] focus-visible:ring-offset-2"
                    >{{ t("footer.cols.solutions.links.l7") }}</a
                  >
                  <a
                    href="#"
                    class="hover:text-[#0c4aa6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0c4aa6] focus-visible:ring-offset-2"
                    >{{ t("footer.cols.solutions.links.l8") }}</a
                  >
                </div>
              </div>

              <div class="min-w-[140px]">
                <div class="text-[16px] font-extrabold tracking-[0.04em] text-[#2b2b2b]">
                  {{ t("footer.cols.cases.title") }}
                </div>
                <div class="mt-4 flex flex-col gap-3 text-[14px] text-[#404040]">
                  <a
                    href="#"
                    class="hover:text-[#0c4aa6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0c4aa6] focus-visible:ring-offset-2"
                    >{{ t("footer.cols.cases.links.l1") }}</a
                  >
                  <a
                    href="#"
                    class="hover:text-[#0c4aa6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0c4aa6] focus-visible:ring-offset-2"
                    >{{ t("footer.cols.cases.links.l2") }}</a
                  >
                  <a
                    href="#"
                    class="hover:text-[#0c4aa6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0c4aa6] focus-visible:ring-offset-2"
                    >{{ t("footer.cols.cases.links.l3") }}</a
                  >
                  <a
                    href="#"
                    class="hover:text-[#0c4aa6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0c4aa6] focus-visible:ring-offset-2"
                    >{{ t("footer.cols.cases.links.l4") }}</a
                  >
                </div>
              </div>

              <div class="min-w-[160px]">
                <div class="text-[16px] font-extrabold tracking-[0.04em] text-[#2b2b2b]">
                  {{ t("footer.cols.news.title") }}
                </div>
                <div class="mt-4 flex flex-col gap-3 text-[14px] text-[#404040]">
                  <a
                    href="#"
                    class="hover:text-[#0c4aa6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0c4aa6] focus-visible:ring-offset-2"
                    >{{ t("footer.cols.news.links.l1") }}</a
                  >
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div>
      <div
        class="mx-auto flex w-full max-w-[1200px] flex-col gap-6 px-6 py-6 md:flex-row md:items-center md:justify-between"
      >
        <div class="flex items-center gap-4">
          <a
            href="#"
            class="inline-flex h-11 w-11 items-center justify-center rounded-md text-slate-500 transition hover:text-[#0c4aa6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0c4aa6] focus-visible:ring-offset-2"
            :aria-label="t('footer.social.facebook')"
          >
            <svg
              viewBox="0 0 24 24"
              class="h-7 w-7"
              fill="currentColor"
              aria-hidden="true"
            >
              <path
                d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.2-1.5 1.6-1.5H16.7V5c-.3 0-1.3-.1-2.6-.1-2.6 0-4.4 1.6-4.4 4.5V11H7v3h2.7v8h3.8z"
              />
            </svg>
          </a>

          <a
            href="#"
            class="inline-flex h-11 w-11 items-center justify-center rounded-md text-slate-500 transition hover:text-[#0c4aa6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0c4aa6] focus-visible:ring-offset-2"
            :aria-label="t('footer.social.linkedin')"
          >
            <svg
              viewBox="0 0 24 24"
              class="h-7 w-7"
              fill="currentColor"
              aria-hidden="true"
            >
              <path
                d="M6.94 6.5A2.44 2.44 0 1 1 6.94 1.6a2.44 2.44 0 0 1 0 4.9zM3.6 22h6.7V8.4H3.6V22zM13 8.4h6.4v1.9h.1c.9-1.6 2.9-2.6 5-2.6 5.3 0 6.3 3.3 6.3 7.7V22H24v-5.5c0-1.3 0-3-1.9-3-1.9 0-2.2 1.4-2.2 2.9V22H13V8.4z"
                transform="translate(-3)"
              />
            </svg>
          </a>

          <a
            href="#"
            class="inline-flex h-11 w-11 items-center justify-center rounded-md text-slate-500 transition hover:text-[#0c4aa6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0c4aa6] focus-visible:ring-offset-2"
            :aria-label="t('footer.social.youtube')"
          >
            <svg
              viewBox="0 0 24 24"
              class="h-7 w-7"
              fill="currentColor"
              aria-hidden="true"
            >
              <path
                d="M21.6 7.2a3 3 0 0 0-2.1-2.1C17.7 4.6 12 4.6 12 4.6s-5.7 0-7.5.5A3 3 0 0 0 2.4 7.2 31.6 31.6 0 0 0 2 12a31.6 31.6 0 0 0 .4 4.8 3 3 0 0 0 2.1 2.1c1.8.5 7.5.5 7.5.5s5.7 0 7.5-.5a3 3 0 0 0 2.1-2.1A31.6 31.6 0 0 0 22 12a31.6 31.6 0 0 0-.4-4.8z"
              />
              <path d="M10 15.5V8.5L16 12l-6 3.5z" fill="#fff" />
            </svg>
          </a>
        </div>

        <div
          class="flex flex-col items-start gap-3 text-[13px] font-semibold text-[#2b2b2b] md:items-end"
        >
          <div class="flex flex-wrap items-center gap-2 text-[#2b2b2b]">
            <a
              href="#"
              class="hover:text-[#0c4aa6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0c4aa6] focus-visible:ring-offset-2"
              >{{ t("footer.policies.privacy") }}</a
            >
            <span aria-hidden="true">|</span>
            <a
              href="#"
              class="hover:text-[#0c4aa6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0c4aa6] focus-visible:ring-offset-2"
              >{{ t("footer.policies.terms") }}</a
            >
            <span aria-hidden="true">|</span>
            <a
              href="#"
              class="hover:text-[#0c4aa6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0c4aa6] focus-visible:ring-offset-2"
              >{{ t("footer.policies.cookies") }}</a
            >
          </div>

          <div class="text-[#2b2b2b]">{{ t("footer.copyright") }}</div>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { useI18n } from "vue-i18n";
import { computed } from "vue";

const mapHref = computed(() => t("footer.mapHref"));
const mapEmbedSrc = computed(() => t("footer.mapEmbedSrc"));

const { t } = useI18n();
</script>

<!-- src/components/home/HomeConnect.vue -->
<template>
  <section
    id="home-connect"
    class="w-full bg-white py-10"
    role="region"
    :aria-label="t('home.connect.title')"
  >
    <div class="mx-auto flex w-full max-w-[1200px] flex-col items-center px-6 py-16">
      <h2 class="text-center text-[32px] font-extrabold tracking-[0.08em] text-[#2b2b2b]">
        {{ t("home.connect.title") }}
      </h2>

      <form
        class="mt-12 flex w-full max-w-[980px] flex-col"
        @submit.prevent="onSubmit"
        aria-describedby="contact-form-hint"
      >
        <p id="contact-form-hint" class="sr-only">
          {{ t("home.connect.a11yHint") }}
        </p>

        <div class="flex w-full flex-col">
          <label :for="ids.company" class="text-[16px] font-semibold text-[#2b2b2b]">
            {{ t("home.connect.company") }}
            <span class="ml-1 text-red-600" aria-hidden="true">*</span>
          </label>

          <input
            :id="ids.company"
            v-model.trim="form.company"
            type="text"
            autocomplete="organization"
            class="mt-3 h-[52px] w-full rounded-[2px] border border-[#d1d5db] px-4 text-[15px] text-[#111827] outline-none transition focus:border-[#0c4aa6] focus:ring-2 focus:ring-[#0c4aa6]/20"
            :placeholder="t('home.connect.companyPlaceholder')"
            :aria-invalid="String(errors.company)"
            :aria-describedby="errors.company ? ids.companyErr : undefined"
            required
          />
          <div
            v-if="errors.company"
            :id="ids.companyErr"
            class="mt-2 text-[13px] text-red-600"
          >
            {{ t("home.connect.required") }}
          </div>
        </div>

        <div class="mt-10 flex w-full flex-col gap-6 md:flex-row">
          <div class="flex w-full flex-1 flex-col">
            <label :for="ids.name" class="text-[16px] font-semibold text-[#2b2b2b]">
              {{ t("home.connect.name") }}
              <span class="ml-1 text-red-600" aria-hidden="true">*</span>
            </label>

            <input
              :id="ids.name"
              v-model.trim="form.name"
              type="text"
              autocomplete="name"
              class="mt-3 h-[52px] w-full rounded-[2px] border border-[#d1d5db] px-4 text-[15px] text-[#111827] outline-none transition focus:border-[#0c4aa6] focus:ring-2 focus:ring-[#0c4aa6]/20"
              :placeholder="t('home.connect.namePlaceholder')"
              :aria-invalid="String(errors.name)"
              :aria-describedby="errors.name ? ids.nameErr : undefined"
              required
            />
            <div
              v-if="errors.name"
              :id="ids.nameErr"
              class="mt-2 text-[13px] text-red-600"
            >
              {{ t("home.connect.required") }}
            </div>
          </div>

          <div class="flex w-full flex-1 flex-col">
            <label :for="ids.email" class="text-[16px] font-semibold text-[#2b2b2b]">
              {{ t("home.connect.email") }}
              <span class="ml-1 text-red-600" aria-hidden="true">*</span>
            </label>

            <input
              :id="ids.email"
              v-model.trim="form.email"
              type="email"
              autocomplete="email"
              class="mt-3 h-[52px] w-full rounded-[2px] border border-[#d1d5db] px-4 text-[15px] text-[#111827] outline-none transition focus:border-[#0c4aa6] focus:ring-2 focus:ring-[#0c4aa6]/20"
              :placeholder="t('home.connect.emailPlaceholder')"
              :aria-invalid="String(errors.email)"
              :aria-describedby="errors.email ? ids.emailErr : undefined"
              required
            />
            <div
              v-if="errors.email"
              :id="ids.emailErr"
              class="mt-2 text-[13px] text-red-600"
            >
              {{ errors.emailMessage }}
            </div>
          </div>

          <div class="flex w-full flex-1 flex-col">
            <label :for="ids.phone" class="text-[16px] font-semibold text-[#2b2b2b]">
              {{ t("home.connect.phone") }}
            </label>

            <input
              :id="ids.phone"
              v-model.trim="form.phone"
              type="tel"
              autocomplete="tel"
              class="mt-3 h-[52px] w-full rounded-[2px] border border-[#d1d5db] px-4 text-[15px] text-[#111827] outline-none transition focus:border-[#0c4aa6] focus:ring-2 focus:ring-[#0c4aa6]/20"
              :placeholder="t('home.connect.phonePlaceholder')"
            />
          </div>
        </div>

        <div class="mt-10 flex w-full flex-col">
          <label :for="ids.industry" class="text-[16px] font-semibold text-[#2b2b2b]">
            {{ t("home.connect.industry") }}
            <span class="ml-1 text-red-600" aria-hidden="true">*</span>
          </label>

          <div class="relative mt-3 w-full">
            <select
              :id="ids.industry"
              v-model="form.industry"
              class="h-[52px] w-full appearance-none rounded-[2px] border border-[#d1d5db] bg-white px-4 pr-12 text-[15px] text-[#111827] outline-none transition focus:border-[#0c4aa6] focus:ring-2 focus:ring-[#0c4aa6]/20"
              :aria-invalid="String(errors.industry)"
              :aria-describedby="errors.industry ? ids.industryErr : undefined"
              required
            >
              <option disabled value="">{{ t("home.connect.selectPlaceholder") }}</option>
              <option v-for="opt in industryOptions" :key="opt.value" :value="opt.value">
                {{ opt.label }}
              </option>
            </select>

            <span
              class="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#6b7280]"
              aria-hidden="true"
            >
              ▾
            </span>
          </div>

          <div
            v-if="errors.industry"
            :id="ids.industryErr"
            class="mt-2 text-[13px] text-red-600"
          >
            {{ t("home.connect.required") }}
          </div>
        </div>

        <div class="mt-10 flex w-full flex-col">
          <label :for="ids.source" class="text-[16px] font-semibold text-[#2b2b2b]">
            {{ t("home.connect.source") }}
            <span class="ml-1 text-red-600" aria-hidden="true">*</span>
          </label>

          <div class="relative mt-3 w-full">
            <select
              :id="ids.source"
              v-model="form.source"
              class="h-[52px] w-full appearance-none rounded-[2px] border border-[#d1d5db] bg-white px-4 pr-12 text-[15px] text-[#111827] outline-none transition focus:border-[#0c4aa6] focus:ring-2 focus:ring-[#0c4aa6]/20"
              :aria-invalid="String(errors.source)"
              :aria-describedby="errors.source ? ids.sourceErr : undefined"
              required
            >
              <option disabled value="">{{ t("home.connect.selectPlaceholder") }}</option>
              <option v-for="opt in sourceOptions" :key="opt.value" :value="opt.value">
                {{ opt.label }}
              </option>
            </select>

            <span
              class="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#6b7280]"
              aria-hidden="true"
            >
              ▾
            </span>
          </div>

          <div
            v-if="errors.source"
            :id="ids.sourceErr"
            class="mt-2 text-[13px] text-red-600"
          >
            {{ t("home.connect.required") }}
          </div>
        </div>

        <div class="mt-10 flex w-full flex-col">
          <div class="text-[16px] font-semibold text-[#2b2b2b]">
            {{ t("home.connect.products") }}
          </div>

          <div class="mt-4 flex w-full flex-wrap gap-x-7 gap-y-4">
            <label
              v-for="opt in productOptions"
              :key="opt.value"
              class="flex items-center gap-3 text-[15px] font-semibold text-[#111827]"
            >
              <input
                :id="`prod-${opt.value}`"
                v-model="form.products"
                type="checkbox"
                :value="opt.value"
                class="h-5 w-5 rounded-[4px] border border-[#cbd5e1] text-[#0c4aa6] focus:outline-none focus:ring-2 focus:ring-[#0c4aa6]/30 focus:ring-offset-2"
              />
              <span>{{ opt.label }}</span>
            </label>
          </div>
        </div>

        <div class="mt-10 flex w-full flex-col">
          <label :for="ids.message" class="text-[16px] font-semibold text-[#2b2b2b]">
            {{ t("home.connect.message") }}
            <span class="ml-1 text-red-600" aria-hidden="true">*</span>
          </label>

          <textarea
            :id="ids.message"
            v-model.trim="form.message"
            rows="8"
            class="mt-3 w-full resize-none rounded-[2px] border border-[#d1d5db] px-4 py-4 text-[15px] text-[#111827] outline-none transition focus:border-[#0c4aa6] focus:ring-2 focus:ring-[#0c4aa6]/20"
            :placeholder="t('home.connect.messagePlaceholder')"
            :aria-invalid="String(errors.message)"
            :aria-describedby="errors.message ? ids.messageErr : undefined"
            required
          ></textarea>
          <div
            v-if="errors.message"
            :id="ids.messageErr"
            class="mt-2 text-[13px] text-red-600"
          >
            {{ t("home.connect.required") }}
          </div>
        </div>

        <div class="mt-10 flex w-full justify-center">
          <label class="flex items-center gap-3 text-[15px] font-semibold text-[#111827]">
            <input
              :id="ids.agree"
              v-model="form.agree"
              type="checkbox"
              class="h-5 w-5 rounded-[4px] border border-[#cbd5e1] text-[#0c4aa6] focus:outline-none focus:ring-2 focus:ring-[#0c4aa6]/30 focus:ring-offset-2"
              :aria-invalid="String(errors.agree)"
            />

            <span>
              {{ t("home.connect.agreePrefix") }}
              <a
                :href="privacyHref"
                class="text-[#0c4aa6] underline underline-offset-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0c4aa6] focus-visible:ring-offset-2"
                target="_blank"
                rel="noopener noreferrer"
              >
                {{ t("home.connect.privacyPolicy") }}
              </a>
              {{ t("home.connect.agreeSuffix") }}
              <span class="ml-1 text-red-600" aria-hidden="true">*</span>
            </span>
          </label>
        </div>

        <div
          v-if="errors.agree"
          class="mt-3 flex w-full justify-center text-[13px] text-red-600"
        >
          {{ t("home.connect.mustAgree") }}
        </div>

        <div class="mt-10 flex w-full justify-center">
          <button
            type="submit"
            class="inline-flex items-center justify-center gap-2 rounded-full border border-[#0c4aa6] bg-white px-10 py-3 text-[16px] font-bold text-[#0c4aa6] transition hover:bg-[#0c4aa6] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0c4aa6] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
            :disabled="submitting"
            :aria-disabled="String(submitting)"
          >
            <span>{{
              submitting ? t("home.connect.submitting") : t("home.connect.submit")
            }}</span>
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </form>
    </div>
  </section>
</template>

<script setup>
/*
  改動重點（不影響你桌機視覺）：
  1) 移除 PrimeVue Dropdown / Checkbox，全部改成原生 select / checkbox + Tailwind
  2) select 用 disabled option 當 placeholder（value=""），並保留 required + aria-* 驗證資訊
  3) checkbox 多選用 v-model="form.products" + value；agree 用 boolean v-model
*/
import { computed, reactive, ref } from "vue";
import { useI18n } from "vue-i18n";

const { t } = useI18n();

const privacyHref = "/privacy";

const ids = {
  company: "contact-company",
  companyErr: "contact-company-err",
  name: "contact-name",
  nameErr: "contact-name-err",
  email: "contact-email",
  emailErr: "contact-email-err",
  phone: "contact-phone",
  industry: "contact-industry",
  industryErr: "contact-industry-err",
  source: "contact-source",
  sourceErr: "contact-source-err",
  message: "contact-message",
  messageErr: "contact-message-err",
  agree: "contact-agree",
};

const submitting = ref(false);

const form = reactive({
  company: "",
  name: "",
  email: "",
  phone: "",
  industry: "",
  source: "",
  products: [],
  message: "",
  agree: false,
});

const errors = reactive({
  company: false,
  name: false,
  email: false,
  emailMessage: "",
  industry: false,
  source: false,
  message: false,
  agree: false,
});

const industryOptions = computed(() => [
  { label: t("home.connect.industryOpt1"), value: "construction" },
  { label: t("home.connect.industryOpt2"), value: "manufacturing" },
  { label: t("home.connect.industryOpt3"), value: "government" },
  { label: t("home.connect.industryOpt4"), value: "service" },
  { label: t("home.connect.industryOpt5"), value: "other" },
]);

const sourceOptions = computed(() => [
  { label: t("home.connect.sourceOpt1"), value: "search" },
  { label: t("home.connect.sourceOpt2"), value: "social" },
  { label: t("home.connect.sourceOpt3"), value: "friend" },
  { label: t("home.connect.sourceOpt4"), value: "event" },
  { label: t("home.connect.sourceOpt5"), value: "other" },
]);

const productOptions = computed(() => [
  { label: t("home.connect.prodOpt1"), value: "smart-building" },
  { label: t("home.connect.prodOpt2"), value: "smart-energy" },
  { label: t("home.connect.prodOpt3"), value: "smart-fm" },
  { label: t("home.connect.prodOpt4"), value: "building-platform" },
  { label: t("home.connect.prodOpt5"), value: "ai-saving" },
  { label: t("home.connect.prodOpt6"), value: "carbon" },
  { label: t("home.connect.prodOpt7"), value: "other" },
]);

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || "").trim());
}

function validate() {
  errors.company = !form.company;
  errors.name = !form.name;

  if (!form.email) {
    errors.email = true;
    errors.emailMessage = t("home.connect.required");
  } else if (!isValidEmail(form.email)) {
    errors.email = true;
    errors.emailMessage = t("home.connect.invalidEmail");
  } else {
    errors.email = false;
    errors.emailMessage = "";
  }

  errors.industry = !form.industry;
  errors.source = !form.source;
  errors.message = !form.message;
  errors.agree = !form.agree;

  const ok =
    !errors.company &&
    !errors.name &&
    !errors.email &&
    !errors.industry &&
    !errors.source &&
    !errors.message &&
    !errors.agree;

  return ok;
}

async function onSubmit() {
  if (!validate()) return;

  submitting.value = true;

  try {
    const payload = {
      company: form.company,
      name: form.name,
      email: form.email,
      phone: form.phone,
      industry: form.industry,
      source: form.source,
      products: [...form.products],
      message: form.message,
      agree: form.agree,
    };

    console.log("[HomeConnect] submit payload =", payload);

    await new Promise((r) => window.setTimeout(r, 600));

    form.company = "";
    form.name = "";
    form.email = "";
    form.phone = "";
    form.industry = "";
    form.source = "";
    form.products = [];
    form.message = "";
    form.agree = false;
  } finally {
    submitting.value = false;
  }
}
</script>

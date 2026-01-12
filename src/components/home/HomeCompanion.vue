<template>
  <section
    id="home-partners"
    class="w-full bg-[#e5e5e5]"
    role="region"
    aria-label="合作夥伴"
  >
    <div
      class="w-full bg-center bg-cover bg-no-repeat"
      :style="{ backgroundImage: `url(${bgUrl})` }"
    >
      <div class="w-full bg-white/70">
        <div class="mx-auto flex w-full max-w-[1200px] flex-col px-6 py-16">
          <h2
            class="text-center text-[34px] font-extrabold tracking-[0.12em] text-[#2b2b2b]"
          >
            合作夥伴
          </h2>

          <div class="mt-12 flex w-full flex-wrap items-stretch justify-center gap-6">
            <div
              v-for="p in partners"
              :key="p.key"
              class="flex w-full items-center justify-center bg-white shadow-[0_10px_22px_rgba(0,0,0,0.10)]"
              :class="cardWidthClass"
              tabindex="0"
              role="group"
              :aria-label="p.name"
            >
              <img
                class="h-[54px] max-w-[78%] object-contain sm:h-[56px]"
                :src="p.logo"
                :alt="p.name"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from "vue";

const bgUrl = "https://i.pinimg.com/1200x/7c/1e/53/7c1e5362dd9c3ebdf86c89ab7cc277e1.jpg";

function makeLogoDataUri(text) {
  const safe = String(text || "").slice(0, 18);
  const svg = `
  <svg xmlns="http://www.w3.org/2000/svg" width="520" height="160" viewBox="0 0 520 160">
    <rect width="520" height="160" fill="#ffffff"/>
    <text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle"
      font-family="ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial"
      font-size="42" font-weight="800" fill="#111827">${safe}</text>
  </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

const partners = [
  {
    key: "p1",
    name: "ENNOCONN",
    logo: "https://i.pinimg.com/1200x/05/0a/c9/050ac92cb432973286bbba0b3637f17c.jpg",
  },
  {
    key: "p2",
    name: "Google Cloud",
    logo: "https://i.pinimg.com/736x/42/3b/24/423b246c96f138176e17c9e518f9a302.jpg",
  },
  {
    key: "p3",
    name: "合作夥伴 A",
    logo: "https://i.pinimg.com/1200x/1f/82/0d/1f820d4a55d382d880465aabfadbfc66.jpg",
  },
  {
    key: "p4",
    name: "新竹科學園區",
    logo: "https://i.pinimg.com/1200x/c1/f3/58/c1f358b33a77cab0e76f5c7e398e45e2.jpg",
  },
  {
    key: "p5",
    name: "國立交通大學",
    logo: "https://i.pinimg.com/736x/d0/69/5b/d0695bfe8aa5513a3c9a5a703e379ba7.jpg",
  },
  {
    key: "p6",
    name: "經濟部",
    logo: "https://i.pinimg.com/1200x/69/47/b9/6947b9b5bef862437e5313aa78442a1d.jpg",
  },
  {
    key: "p7",
    name: "金屬中心",
    logo: "https://i.pinimg.com/1200x/8d/86/99/8d86995d6c24ea1f4bf3f5b868e0b712.jpg",
  },
  {
    key: "p8",
    name: "國防部",
    logo: "https://i.pinimg.com/1200x/9c/ba/fc/9cbafc89b57a50a65d0c2faa58d8937d.jpg",
  },
  {
    key: "p9",
    name: "TAIPEI",
    logo: "https://i.pinimg.com/736x/d5/73/79/d573796017b6a78d56ff9899aff4e80f.jpg",
  },
  {
    key: "p10",
    name: "新北市政府",
    logo: "https://i.pinimg.com/736x/76/3d/cb/763dcbf4a3a14c7b0df96910ca894ac2.jpg",
  },
  {
    key: "p11",
    name: "嘉義縣政府",
    logo: "https://i.pinimg.com/736x/bb/f2/52/bbf252b22c3287a72b04ad72279c7544.jpg",
  },
  {
    key: "p12",
    name: "臺中市政府",
    logo: "https://i.pinimg.com/736x/e2/7d/8d/e27d8d7a2c3cb2489ba1eb7d03b0309a.jpg",
  },
];

const cardWidthClass = computed(() => {
  return [
    "h-[96px]",
    "rounded-none",
    "outline-none",
    "focus:outline-none",
    "focus-visible:ring-2",
    "focus-visible:ring-[#0c4aa6]",
    "focus-visible:ring-offset-2",
    "focus-visible:ring-offset-white",
    "sm:w-[calc(50%-12px)]",
    "md:w-[calc(33.333%-16px)]",
    "lg:w-[calc(25%-18px)]",
  ].join(" ");
});
</script>

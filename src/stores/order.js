// src/stores/order.js
import { defineStore } from "pinia";

export const useOrderStore = defineStore("order", {
  state: () => ({
    brand: {
      name: "雲築智聯",
      enName: "CLOUDBUILD",
      subtitle: "中小企業訂閱平台",
    },

    pageBgUrl:
      "https://i.pinimg.com/1200x/4a/f1/ea/4af1ea64f18871a9e06edabd5a7b5578.jpg",

    solutions: [
      {
        id: "ghg",
        title: "溫室氣體盤查平台",
        desc: "提供企業溫室氣體盤查作業流程與資料彙整，協助建立可追溯的盤查基準。",
        coverUrl:
          "https://i.pinimg.com/736x/5b/7b/5e/5b7b5eb9837ed91b88e8654f83d22006.jpg",

        detail: {
          pageTitle: "溫室氣體盤查平台",
          productTitle: "GHGWatch 溫室氣體盤查平台（1 年）",
          priceText: "價格：NT$60,000／年",
          addonText: "加購據點服務：NT$10,000／個",
          bullets: [
            "系統設計參考 ISO 14064-1:2018 架構。",
            "加購據點超過 20 個或一次購買 100 套，請洽詢客服提供方案。",
            "提供平台操作教學課程 2 堂（限兩位學員）。",
          ],
          actionText: "訂閱",
        },
      },

      {
        id: "cfv",
        title: "產品碳足跡盤查平台",
        desc: "協助企業建立產品碳足跡盤查模型與報表輸出，掌握關鍵排放熱點。",
        coverUrl:
          "https://images.unsplash.com/photo-1603791440384-56cd371ee9a7?auto=format&fit=crop&w=1200&q=80",
        detail: {
          pageTitle: "產品碳足跡盤查平台",
          productTitle: "CFVWatch 產品碳足跡盤查平台（1 年）",
          priceText: "價格：NT$68,000／年",
          addonText: "加購顧問服務：NT$15,000／次",
          bullets: [
            "支援產品碳足跡盤查流程與報表匯出。",
            "可依產品線建立多版本盤查模型，便於比對與管理。",
            "提供線上教學與文件範本，降低導入門檻。",
          ],
          actionText: "訂閱",
        },
      },

      {
        id: "energy",
        title: "能源管理平台",
        desc: "彙整用電、用水與用氣等資料，提供趨勢分析與用能洞察。",
        coverUrl:
          "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1200&q=80",
        detail: {
          pageTitle: "能源管理平台",
          productTitle: "EnergyWatch 能源管理平台（1 年）",
          priceText: "價格：NT$52,000／年",
          addonText: "加購據點服務：NT$10,000／個",
          bullets: [
            "支援用電／用水／用氣等能源資料匯整。",
            "提供月／季／年趨勢分析報表，快速掌握變化。",
            "支援多據點與權限控管，方便跨單位協作。",
          ],
          actionText: "訂閱",
        },
      },

      {
        id: "site",
        title: "現場勘查服務",
        desc: "到場了解設備與資料蒐集方式，提供導入建議與改善方向。",
        coverUrl:
          "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80",
        detail: {
          pageTitle: "現場勘查服務",
          productTitle: "現場勘查服務（單次）",
          priceText: "價格：NT$20,000／次",
          addonText: "加購報告：NT$5,000／份",
          bullets: [
            "到場確認設備現況與資料蒐集方式。",
            "提供建議清單與改善方向，便於後續規劃。",
            "可搭配後續平台導入與設定服務。",
          ],
          actionText: "預約",
        },
      },
    ],
  }),


  getters: {
    getById: (state) => {
      return (id) => state.solutions.find((x) => x.id === id) || null;
    },
  },
});

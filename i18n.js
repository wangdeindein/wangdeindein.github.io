/**
 * i18n.js
 * 語言判斷 + 介面文字（按鈕、標題等）。
 * 履歷內容本身在 data.js（中文）/ data.en.js（英文）。
 *
 * 語言優先順序：網址 ?lang=en / ?lang=zh-TW  →  上次選擇（localStorage）→  中文
 * 分享英文版：https://wangdeindein.github.io/?lang=en
 */

const LANG = (() => {
  const param = new URLSearchParams(location.search).get("lang");
  if (param) {
    const lang = param.toLowerCase().startsWith("en") ? "en" : "zh";
    try { localStorage.setItem("lang", lang); } catch (e) {}
    return lang;
  }
  try {
    return localStorage.getItem("lang") === "en" ? "en" : "zh";
  } catch (e) {
    return "zh";
  }
})();

/** 切換語言：寫入網址參數後重新載入（網址可直接分享） */
function switchLang(lang) {
  try { localStorage.setItem("lang", lang); } catch (e) {}
  const url = new URL(location.href);
  url.searchParams.set("lang", lang === "en" ? "en" : "zh-TW");
  location.href = url.toString();
}

const I18N = {
  zh: {
    htmlLang: "zh-TW",
    pageTitle: "王毓鈴 | 醫療 × AI",
    metaDesc: "王 | 專科護理師 × 醫療 AI 研究者 portfolio",
    navAria: "主選單",
    langSwitch: { label: "EN", target: "en", aria: "Switch to English" },
    nav: {
      home: "個人資訊",
      experience: "學歷語言",
      skills: "技術能力",
      achievements: "成果獎項",
      publications: "學術發表",
    },
    tabs: { edu: "學歷語言", work: "臨床歷程", teach: "教學貢獻" },
    heroTitle: "<em>跨越</em><br />臨床與資訊的橋樑",
    avatarAlt: "個人頭像",
    titles: {
      experience: "學習與工作歷程",
      achievements: "競賽成果與榮譽",
      skills: "技術能力概覽",
      projects: "臨床實作專案",
      projectsDesc: "實際部署於臨床場域、改善工作流程的自建工具。",
      publications: "學術研究發表",
    },
    a11y: {
      lightbox: "圖片放大檢視",
      backTop: "回到頂端",
      close: "關閉",
      viewEvidence: (t) => `查看「${t}」佐證資料`,
      viewDetail: (t) => `查看「${t}」詳細內容`,
    },
    btn: {
      evidence: "查看佐證文件",
      link: "查看連結",
      more: "查看詳情 →",
      go: "前往 ↗",
      viewOriginal: "查看原文",
      pubMore: "詳細內容 →",
      fullPaper: "查看完整論文 / 原文 ↗",
      screenshot: "查看截圖 →",
      gotoLink: "前往連結 ↗",
    },
    label: {
      moreInfo: "更多資訊",
      projectLink: "專案內容",
      background: "背景",
      contribution: "內容",
      outcome: "成果",
      note: "說明",
      clickToZoom: "點擊圖片可放大檢視。",
      pubBackground: "研究背景",
      pubObjective: "研究目的",
      pubMethod: "研究方法",
      pubFinding: "主要發現",
      projProblem: "問題背景",
      projSolution: "解決方案",
      projImpact: "實際成效",
    },
    img: {
      fig: (n) => `圖 ${n}`,
      loadFailed: "圖片載入失敗",
      pending: "截圖待上傳",
    },
  },

  en: {
    htmlLang: "en",
    pageTitle: "Lory Wang | Medicine × AI",
    metaDesc: "Lory Wang — Nurse Practitioner and clinical AI developer. CV and portfolio.",
    navAria: "Main menu",
    langSwitch: { label: "中文", target: "zh", aria: "切換為中文" },
    nav: {
      home: "Profile",
      experience: "Experience",
      skills: "Skills",
      achievements: "Awards",
      publications: "Publications",
    },
    tabs: { edu: "Education & Languages", work: "Clinical Experience", teach: "Teaching Experience" },
    heroTitle: "<em>Bridging</em><br />Clinical Care and Informatics",
    avatarAlt: "Profile photo",
    titles: {
      experience: "Education & Experience",
      achievements: "Awards & Honors",
      skills: "Skills & Expertise",
      projects: "Clinical Projects",
      projectsDesc: "Tools designed, built, and deployed in clinical settings to improve care and workflows.",
      publications: "Research & Publications",
    },
    a11y: {
      lightbox: "Enlarged image view",
      backTop: "Back to top",
      close: "Close",
      viewEvidence: (t) => `View documentation for "${t}"`,
      viewDetail: (t) => `View details of "${t}"`,
    },
    btn: {
      evidence: "View documentation",
      link: "View link",
      more: "View details →",
      go: "Open ↗",
      viewOriginal: "Read paper",
      pubMore: "Details →",
      fullPaper: "Read full paper ↗",
      screenshot: "View screenshots →",
      gotoLink: "Open link ↗",
    },
    label: {
      moreInfo: "Learn more",
      projectLink: "Live project",
      background: "Background",
      contribution: "My Role",
      outcome: "Outcome",
      note: "Description",
      clickToZoom: "Click an image to enlarge.",
      pubBackground: "Background",
      pubObjective: "Objective",
      pubMethod: "Methods",
      pubFinding: "Key Findings",
      projProblem: "Problem",
      projSolution: "Solution",
      projImpact: "Impact",
    },
    img: {
      fig: (n) => `Figure ${n}`,
      loadFailed: "Image failed to load",
      pending: "Screenshot coming soon",
    },
  },
};

const T = I18N[LANG];

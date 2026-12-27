import en from "../locales/en-US.json";
import zh from "../locales/zh-CN.json";

const locale = localStorage.getItem("locale") ?? navigator.language;
export const chinese = /^zh(-|$)/i.test(locale);
export const t: typeof en = chinese ? zh : en;
document.documentElement.lang = chinese ? "zh-CN" : "en-US";

export function switchLanguage() {
  localStorage.setItem("locale", chinese ? "en-US" : "zh-CN");
  location.reload();
}

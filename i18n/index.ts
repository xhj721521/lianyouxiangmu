import i18n from "i18next"; import { initReactI18next } from "react-i18next"; import * as RNLocalize from "react-native-localize";
const resources={en:{translation:{login_title:"Sign in",phone_placeholder:"Phone number",get_code:"Get Code",input_code:"Enter verification code",confirm:"Confirm",home:"Home",explore:"Explore",trials:"Trials",mine:"Mine",welcome:"Welcome to Chain Game",wallet:"Wallet",notice:"Announcement · Tap to view"}},zh:{translation:{login_title:"手机号登录",phone_placeholder:"请输入手机号",get_code:"获取验证码",input_code:"输入验证码",confirm:"确认",home:"首页",explore:"探索",trials:"试炼",mine:"我的",welcome:"欢迎来到链游",wallet:"钱包",notice:"公告 · 点击查看"}}};
const lng = RNLocalize.getLocales()?.[0]?.languageCode?.startsWith("zh") ? "zh" : "en";
i18n.use(initReactI18next).init({resources,lng,fallbackLng:"en",compatibilityJSON:"v3",interpolation:{escapeValue:false}});
export default i18n;

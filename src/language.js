import React, {createContext, useContext, useEffect, useState} from "react";
import * as vi from "./portfolio";
import * as en from "./portfolio.en";

const contents = {vi, en};
const Content = createContext(vi);

// Lần đầu vào trang: người dùng tiếng Việt hoặc đang ở Việt Nam thấy tiếng
// Việt, còn lại thấy tiếng Anh. Đã bấm nút đổi thì theo lựa chọn đó.
function firstLanguage() {
  try {
    const saved = window.localStorage.getItem("language");
    if (contents[saved]) return saved;
  } catch (error) {
    // Trình duyệt chặn lưu thì đoán như lần đầu.
  }
  const languages = navigator.languages || [navigator.language || ""];
  const {timeZone} = Intl.DateTimeFormat().resolvedOptions();
  const inVietnam = ["Asia/Ho_Chi_Minh", "Asia/Saigon"].includes(timeZone);
  return inVietnam || languages.some(name => /^vi\b/i.test(name)) ? "vi" : "en";
}

export function LanguageProvider({children}) {
  const [language, setLanguage] = useState(firstLanguage);
  const {ui} = contents[language];

  useEffect(() => {
    document.documentElement.lang = ui.language;
    document.title = ui.pageTitle;
    const description = document.querySelector('meta[name="description"]');
    if (description) description.content = ui.pageDescription;
  }, [ui]);

  function toggleLanguage() {
    const next = language === "vi" ? "en" : "vi";
    setLanguage(next);
    try {
      window.localStorage.setItem("language", next);
    } catch (error) {
      // Chữ vẫn đổi, chỉ không nhớ cho lần sau.
    }
  }

  return (
    <Content.Provider value={{...contents[language], toggleLanguage}}>
      {children}
    </Content.Provider>
  );
}

// Các phần của trang lấy chữ ở đây thay vì đọc thẳng portfolio.js.
export const useContent = () => useContext(Content);

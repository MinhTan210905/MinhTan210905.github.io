import {useEffect, useState} from "react";

// index.html đã chọn nền trước khi trang hiện ra, nên ở đây chỉ đọc lại.
export default function useTheme() {
  const page = document.documentElement;
  const [isDark, setIsDark] = useState(() => page.dataset.theme === "dark");

  // Màu của cả trang đổi theo thuộc tính data-theme trên thẻ <html>.
  useEffect(() => {
    page.dataset.theme = isDark ? "dark" : "light";
  }, [page, isDark]);

  function toggle() {
    setIsDark(!isDark);
    try {
      window.localStorage.setItem("isDark", String(!isDark));
    } catch (error) {
      // Trình duyệt chặn lưu thì nền vẫn đổi, chỉ không nhớ cho lần sau.
    }
  }

  return [isDark, toggle];
}

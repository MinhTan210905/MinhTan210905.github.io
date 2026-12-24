import React from "react";
import ReactDOM from "react-dom";
import {act} from "react-dom/test-utils";
import App from "./App";
import {linksOf} from "./components/Projects";
import * as vi from "./portfolio";
import * as en from "./portfolio.en";

let root;

const linksIn = ({ui, projects}) =>
  [...projects.featured, ...projects.others]
    .flatMap(project => linksOf(project, ui))
    .map(item => item.link);

// Chỉ giữ tên các mục, bỏ chữ, để so hai bản có thiếu mục nào không.
function shape(value) {
  if (Array.isArray(value)) return value.map(shape);
  if (value === null || typeof value !== "object") return typeof value;
  return Object.fromEntries(
    Object.keys(value)
      .filter(key => key !== "cityNames")
      .sort()
      .map(key => [key, shape(value[key])])
  );
}

beforeEach(() => {
  window.localStorage.clear();
  window.localStorage.setItem("language", "vi");
  document.documentElement.dataset.theme = "light";
  root = document.createElement("div");
  document.body.appendChild(root);
  act(() => {
    ReactDOM.render(<App />, root);
  });
});

afterEach(() => {
  ReactDOM.unmountComponentAtNode(root);
  root.remove();
});

it("hiện tên và đủ các dự án", () => {
  expect(root.querySelector("h1").textContent).toBe(vi.profile.name);
  linksIn(vi).forEach(link => {
    expect(root.querySelector(`a[href="${link}"]`)).not.toBeNull();
  });
});

it("bản tiếng Anh có đủ mục và đúng các link như bản tiếng Việt", () => {
  expect(shape(en)).toEqual(shape(vi));
  expect(linksIn(en)).toEqual(linksIn(vi));
});

it("nút đổi ngôn ngữ chuyển cả trang và nhớ lựa chọn", () => {
  const button = root.querySelector("#language");
  act(() => {
    button.dispatchEvent(new MouseEvent("click", {bubbles: true}));
  });
  expect(document.documentElement.lang).toBe("en");
  expect(document.title).toBe(en.ui.pageTitle);
  expect(root.querySelector("#du-an h2").textContent).toBe(en.projects.title);
  expect(window.localStorage.getItem("language")).toBe("en");
});

it("mỗi mục trên thanh menu dẫn tới một phần có thật", () => {
  root.querySelectorAll("nav a").forEach(link => {
    const id = link.getAttribute("href").slice(1);
    expect(document.getElementById(id)).not.toBeNull();
  });
});

it("nút đổi nền chuyển sáng sang tối và nhớ lựa chọn", () => {
  const button = root.querySelector("#theme");
  expect(document.documentElement.dataset.theme).toBe("light");
  act(() => {
    button.dispatchEvent(new MouseEvent("click", {bubbles: true}));
  });
  expect(document.documentElement.dataset.theme).toBe("dark");
  expect(window.localStorage.getItem("isDark")).toBe("true");
});

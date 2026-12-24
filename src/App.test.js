import React from "react";
import ReactDOM from "react-dom";
import {act} from "react-dom/test-utils";
import App from "./App";
import {linksOf} from "./components/Projects";
import {profile, projects} from "./portfolio";

let root;

beforeEach(() => {
  window.localStorage.clear();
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
  expect(root.querySelector("h1").textContent).toBe(profile.name);
  [...projects.featured, ...projects.others].flatMap(linksOf).forEach(item => {
    expect(root.querySelector(`a[href="${item.link}"]`)).not.toBeNull();
  });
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

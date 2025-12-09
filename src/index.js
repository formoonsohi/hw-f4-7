import { products } from "../data.js";

async function loadTemplate() {
  try {
    const response = await fetch("src/template.hbs");
    const templateSource = await response.text();

    const template = Handlebars.compile(templateSource);

    const html = template({ products });

    document.getElementById("app").innerHTML = html;

    console.log("✅ Данные успешно загружены и отрендерены:", products);
  } catch (error) {
    console.error("❌ Ошибка при загрузке шаблона:", error);
    document.getElementById("app").innerHTML =
      '<p style="color: red; text-align: center;">Ошибка при загрузке данных</p>';
  }
}

window.addEventListener("DOMContentLoaded", loadTemplate);

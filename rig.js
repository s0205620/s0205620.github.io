/*jslint browser*/
window.addEventListener("DOMContentLoaded", function () {
    "use strict";
    const menuButton = document.getElementById("menu-button");
    const menu = document.getElementById("menu");
    const dropdown = document.querySelector(".dropdown");
    const dropdownButton = dropdown.querySelector("button");
    menuButton.addEventListener("click", function () {
        const opened = menu.classList.toggle("open");
        menuButton.setAttribute("aria-expanded", String(opened));
    });
    dropdownButton.addEventListener("click", function () {
        const opened = dropdown.classList.toggle("active");
        dropdownButton.setAttribute("aria-expanded", String(opened));
    });
    menu.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
            menu.classList.remove("open");
            dropdown.classList.remove("active");
            menuButton.setAttribute("aria-expanded", "false");
            dropdownButton.setAttribute("aria-expanded", "false");
        });
    });

    // Галерея: на компьютере три изображения, на телефоне одно.
    const slider = document.getElementById("slider");
    const pager = document.getElementById("pager");
    const count = document.getElementById("slide-count");
    let page = 0;
    let perPage = 1;
    let pages = 6;
    function showPage() {
        const width = slider.children[0].offsetWidth + 16;
        slider.scrollLeft = page * perPage * width;
        count.textContent = String(page + 1) + " / " + String(pages);
        Array.from(pager.children).forEach(function (button, index) {
            button.classList.toggle("active", index === page);
            button.setAttribute("aria-current", index === page ? "true" : "false");
        });
    }
    function setupGallery() {
        perPage = window.innerWidth >= 768 ? 3 : 1;
        pages = Math.ceil(slider.children.length / perPage);
        page = 0;
        pager.replaceChildren();
        for (let i = 0; i < pages; i += 1) {
            const button = document.createElement("button");
            button.type = "button";
            button.setAttribute("aria-label", "Страница " + String(i + 1));
            button.addEventListener("click", function () {
                page = i;
                showPage();
            });
            pager.appendChild(button);
        }
        showPage();
    }
    document.getElementById("prev").addEventListener("click", function () {
        page = (page + pages - 1) % pages;
        showPage();
    });
    document.getElementById("next").addEventListener("click", function () {
        page = (page + 1) % pages;
        showPage();
    });
    window.addEventListener("resize", setupGallery);
    setupGallery();

    // Проверка и отправка формы без перезагрузки.
    const form = document.getElementById("contact-form");
    const fio = document.getElementById("fio");
    const phone = document.getElementById("phone");
    const email = document.getElementById("email");
    const msg = document.getElementById("msg");
    const submit = document.getElementById("submit");
    const status = document.getElementById("status");
    function checkForm() {
        const name = /^[А-ЯЁ][а-яё]+(?:-[А-ЯЁ][а-яё]+)?(?:\s+[А-ЯЁ][а-яё]+(?:-[А-ЯЁ][а-яё]+)?){2}$/;
        const number = phone.value.trim().replace(/[ ()-]/g, "");
        const mail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        fio.setCustomValidity(name.test(fio.value.trim()) ? "" : "Введите три слова с большой буквы, без цифр.");
        phone.setCustomValidity(/^(?:\+7)?[0-9]{10}$/.test(number) ? "" : "Введите 10 цифр или +7 и 10 цифр.");
        email.setCustomValidity(mail.test(email.value.trim()) ? "" : "Введите корректный E-mail.");
        msg.setCustomValidity(msg.value.trim().length >= 5 ? "" : "Комментарий должен содержать минимум 5 символов.");
    }
    form.addEventListener("input", checkForm);
    document.querySelectorAll(".choice").forEach(function (link) {
        link.addEventListener("click", function () {
            msg.value = "Интересует сборка " + link.dataset.build;
            checkForm();
        });
    });
    form.addEventListener("submit", function (event) {
        event.preventDefault();
        checkForm();
        if (!form.reportValidity()) {
            return;
        }
        submit.disabled = true;
        status.textContent = "Отправляем заявку...";
        const data = new FormData(form);
        data.set("fio", fio.value.trim().replace(/\s+/g, " "));
        data.set("phone", "+7" + phone.value.trim().replace(/[ ()-]/g, "").replace(/^\+7/, ""));
        data.set("email", email.value.trim());
        data.set("msg", msg.value.trim());
        data.set("project", "RIG LAB");
        fetch(form.action, {
            method: "POST",
            headers: {"Accept": "application/json"},
            body: data
        }).then(function (response) {
            if (!response.ok) {
                throw new Error("Ошибка отправки");
            }
            status.textContent = "Заявка отправлена!";
            form.reset();
            [fio, phone, email, msg].forEach(function (field) {
                field.setCustomValidity("");
            });
        }).catch(function () {
            status.textContent = "Ошибка отправки. Попробуйте ещё раз.";
        }).finally(function () {
            submit.disabled = false;
        });
    });
});

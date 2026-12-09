/*jslint browser*/
window.addEventListener("DOMContentLoaded", function () {
    "use strict";
    // Мобильное меню
    let menu = document.getElementById("menu");
    let menuButton = document.querySelector(".menu-button");
    menuButton.addEventListener("click", function () {
        let opened = menu.classList.toggle("open");
        menuButton.setAttribute("aria-expanded", String(opened));
    });
    document.querySelectorAll(".menu a").forEach(function (link) {
        link.addEventListener("click", function () {
            menu.classList.remove("open");
            menuButton.setAttribute("aria-expanded", "false");
        });
    });
    document.querySelectorAll(".dropdown-button").forEach(function (button) {
        button.addEventListener("click", function () {
            let opened = button.parentElement.classList.toggle("active");
            button.setAttribute("aria-expanded", String(opened));
        });
    });
    // Слайдер отзывов. Тексты остальных отзывов не предоставлены в задании.
    let logos = ["logo_0.png", "logo.png", "logo_2.png", "farbors_ru.jpg", "logo-estee.png", "cableman_ru.png", "nashagazeta_ch.png", "lpcma_rus_v4.jpg"];
    let firstText = document.getElementById("review-text").textContent;
    let current = 0;
    function showReview() {
        document.getElementById("review-logo").src = "img/" + logos[current];
        document.getElementById("review-count").textContent = "0" + (current + 1) + " / 08";
        document.getElementById("review-text").textContent = current === 0 ? firstText : "Отзыв клиента (текст не предоставлен в учебном макете).";
        document.getElementById("review-author").textContent = current === 0 ? "Си Эль парфюм" : "Клиент " + (current + 1);
    }
    document.getElementById("prev").addEventListener("click", function () {
        current = (current + logos.length - 1) % logos.length;
        showReview();
    });
    document.getElementById("next").addEventListener("click", function () {
        current = (current + 1) % logos.length;
        showReview();
    });
    // FAQ: открываем только один ответ
    document.querySelectorAll(".faq details").forEach(function (item) {
        item.addEventListener("toggle", function () {
            if (item.open) {
                document.querySelectorAll(".faq details").forEach(function (other) {
                    if (other !== item) {
                        other.open = false;
                    }
                });
            }
        });
    });
    // Отправка формы на тот же сервис, что и в лабораторной 8
    let form = document.getElementById("contact-form");
    let status = document.getElementById("status");
    let submit = form.querySelector("button");
    form.addEventListener("submit", function (event) {
        event.preventDefault();
        submit.disabled = true;
        status.textContent = "Отправка...";
        fetch(form.action, {
            method: "POST",
            headers: {"Accept": "application/json"},
            body: new FormData(form)
        }).then(function (response) {
            if (response.ok) {
                status.textContent = "Успешно отправлено!";
                form.reset();
            } else {
                status.textContent = "Ошибка отправки. Попробуйте ещё раз.";
            }
        }).catch(function () {
            status.textContent = "Сетевая ошибка. Попробуйте ещё раз.";
        }).finally(function () {
            submit.disabled = false;
        });
    });
});

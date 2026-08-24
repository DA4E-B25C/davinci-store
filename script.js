document.addEventListener("DOMContentLoaded", function () {

    // زر القلب
    document.querySelectorAll(".heart").forEach(function (heart) {

        heart.addEventListener("click", function () {

            if (heart.textContent === "♡") {
                heart.textContent = "♥";
                heart.style.color = "red";
            } else {
                heart.textContent = "♡";
                heart.style.color = "";
            }

        });

    });


    // زر تصفح المنتجات
    const browseButton = document.querySelector(".secondary-btn");

    if (browseButton) {

        browseButton.addEventListener("click", function () {

            document
                .getElementById("featured")
                .scrollIntoView({
                    behavior: "smooth"
                });

        });

    }


    // زر تسجيل الدخول
    const loginButton = document.querySelector(".login-btn");

    if (loginButton) {

        loginButton.addEventListener("click", function () {

            alert("تسجيل الدخول يشتغل 🔐");

        });

    }


    // زر البحث
    const searchButton = document.querySelector(".search-box button");
    const searchInput = document.querySelector(".search-box input");

    if (searchButton) {

        searchButton.addEventListener("click", function () {

            if (searchInput.value.trim() === "") {

                alert("اكتب اسم المنتج أولاً 🔍");

            } else {

                alert(
                    "أنت تبحث عن: " +
                    searchInput.value
                );

            }

        });

    }

});
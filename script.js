/* =========================================
   QE3DET MOBDE3EEN
   LITERARY SERVICES WEBSITE
   SCRIPT.JS
========================================= */


/* =========================================
   01. SELECT ELEMENTS
========================================= */

const menuToggle = document.getElementById("menuToggle");

const mainNav = document.getElementById("mainNav");

const serviceRequestForm = document.getElementById("serviceRequestForm");

const formMessage = document.getElementById("formMessage");

const serviceType = document.getElementById("serviceType");

const currentYear = document.getElementById("currentYear");


/* =========================================
   02. MOBILE NAVIGATION
========================================= */

if (menuToggle && mainNav) {

    menuToggle.addEventListener("click", () => {

        const isOpen = mainNav.classList.toggle("active");

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.innerHTML = isOpen
            ? '<i class="fa-solid fa-xmark"></i>'
            : '<i class="fa-solid fa-bars"></i>';

    });


    // Close menu when clicking a navigation link

    const navLinks = mainNav.querySelectorAll("a");

    navLinks.forEach(link => {

        link.addEventListener("click", () => {

            mainNav.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';

        });

    });


    // Close menu when clicking outside

    document.addEventListener("click", (event) => {

        const clickedInsideMenu = mainNav.contains(event.target);

        const clickedToggle = menuToggle.contains(event.target);

        if (
            !clickedInsideMenu &&
            !clickedToggle &&
            mainNav.classList.contains("active")
        ) {

            mainNav.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';

        }

    });

}


/* =========================================
   03. FAQ ACCORDION
========================================= */

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {

    const question = item.querySelector(".faq-question");

    const answer = item.querySelector(".faq-answer");

    if (!question || !answer) return;


    question.setAttribute("aria-expanded", "false");


    question.addEventListener("click", () => {

        const isActive = item.classList.contains("active");


        // Close all FAQ items

        faqItems.forEach(otherItem => {

            otherItem.classList.remove("active");

            const otherAnswer = otherItem.querySelector(".faq-answer");

            const otherQuestion = otherItem.querySelector(".faq-question");

            if (otherAnswer) {

                otherAnswer.style.maxHeight = null;

            }

            if (otherQuestion) {

                otherQuestion.setAttribute("aria-expanded", "false");

            }

        });


        // Open clicked item

        if (!isActive) {

            item.classList.add("active");

            question.setAttribute("aria-expanded", "true");

            answer.style.maxHeight = answer.scrollHeight + "px";

        }

    });

});


/* =========================================
   04. SERVICE SELECTION
========================================= */

const serviceButtons = document.querySelectorAll("[data-service]");

serviceButtons.forEach(button => {

    button.addEventListener("click", () => {

        const selectedService = button.dataset.service;

        if (serviceType) {

            serviceType.value = selectedService;

        }

    });

});


/* =========================================
   05. FORM VALIDATION HELPERS
========================================= */

function showFormMessage(message, type) {

    if (!formMessage) return;

    formMessage.textContent = message;

    formMessage.className = "form-message " + type;

    formMessage.style.display = "block";

}


function hideFormMessage() {

    if (!formMessage) return;

    formMessage.textContent = "";

    formMessage.className = "form-message";

    formMessage.style.display = "none";

}


function isValidEmail(email) {

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return emailPattern.test(email);

}


function getFormValue(form, fieldName) {

    const field = form.elements.namedItem(fieldName);

    return field ? field.value.trim() : "";

}


/* =========================================
   06. SERVICE REQUEST FORM
========================================= */

if (serviceRequestForm) {

    serviceRequestForm.addEventListener("submit", (event) => {

        event.preventDefault();

        hideFormMessage();


        // Get form data

        const clientName = getFormValue(
            serviceRequestForm,
            "clientName"
        );

        const clientEmail = getFormValue(
            serviceRequestForm,
            "clientEmail"
        );

        const clientPhone = getFormValue(
            serviceRequestForm,
            "clientPhone"
        );

        const selectedService = getFormValue(
            serviceRequestForm,
            "serviceType"
        );

        const requestDetails = getFormValue(
            serviceRequestForm,
            "requestDetails"
        );


        const privacyConsent = document.getElementById("privacyConsent");


        // Validate name

        if (clientName.length < 3) {

            showFormMessage(
                "يرجى إدخال الاسم بصورة صحيحة.",
                "error"
            );

            return;

        }


        // Validate email

        if (!isValidEmail(clientEmail)) {

            showFormMessage(
                "يرجى إدخال بريد إلكتروني صحيح.",
                "error"
            );

            return;

        }


        // Validate phone if provided

        if (clientPhone && !/^[+\d\s()-]{7,20}$/.test(clientPhone)) {

            showFormMessage(
                "يرجى التأكد من صحة رقم الهاتف.",
                "error"
            );

            return;

        }


        // Validate service selection

        if (!selectedService) {

            showFormMessage(
                "يرجى اختيار الخدمة المطلوبة.",
                "error"
            );

            return;

        }


        // Validate request details

        if (requestDetails.length < 15) {

            showFormMessage(
                "يرجى كتابة تفاصيل أكثر عن طلبك.",
                "error"
            );

            return;

        }


        // Validate consent

        if (!privacyConsent || !privacyConsent.checked) {

            showFormMessage(
                "يرجى الموافقة على استخدام البيانات لمراجعة الطلب.",
                "error"
            );

            return;

        }


        /*
           IMPORTANT:

           This is a front-end prototype only.

           No customer data is sent to a server,
           stored in a database, or transmitted by email.

           Real submission will be implemented
           after connecting a secure backend.
        */


        showFormMessage(
            "تم التحقق من البيانات بنجاح. هذه نسخة تجريبية؛ لم يتم إرسال طلبك فعليًا بعد.",
            "success"
        );

    });

}


/* =========================================
   07. FORM INPUT INTERACTIONS
========================================= */

const formInputs = document.querySelectorAll(
    ".request-form input, .request-form textarea, .request-form select"
);


formInputs.forEach(input => {

    input.addEventListener("input", () => {

        if (formMessage) {

            hideFormMessage();

        }

    });

    input.addEventListener("change", () => {

        if (formMessage) {

            hideFormMessage();

        }

    });

});


/* =========================================
   08. CURRENT YEAR
========================================= */

if (currentYear) {

    currentYear.textContent = new Date().getFullYear();

}


/* =========================================
   09. ACTIVE NAVIGATION
========================================= */

const sections = document.querySelectorAll("main section[id]");

const navigationLinks = document.querySelectorAll(
    '.main-nav a[href^="#"]'
);


function updateActiveNavigation() {

    let currentSection = "";

    const scrollPosition = window.scrollY + 150;


    sections.forEach(section => {

        const sectionTop = section.offsetTop;

        const sectionHeight = section.offsetHeight;

        if (
            scrollPosition >= sectionTop &&
            scrollPosition < sectionTop + sectionHeight
        ) {

            currentSection = section.getAttribute("id");

        }

    });


    navigationLinks.forEach(link => {

        link.classList.remove("active");

        const target = link.getAttribute("href");

        if (target === "#" + currentSection) {

            link.classList.add("active");

        }

    });

}


window.addEventListener(
    "scroll",
    updateActiveNavigation,
    { passive: true }
);


/* =========================================
   10. SCROLL REVEAL ANIMATIONS
========================================= */

const revealElements = document.querySelectorAll(
    ".service-card, .process-item, .standard-item, .audience-item, .value-item"
);


if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("revealed");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12
        }
    );


    revealElements.forEach(element => {

        element.classList.add("reveal-element");

        revealObserver.observe(element);

    });

}


/* =========================================
   11. SMOOTH SCROLL
========================================= */

const internalLinks = document.querySelectorAll('a[href^="#"]');


internalLinks.forEach(link => {

    link.addEventListener("click", function (event) {

        const targetId = this.getAttribute("href");

        if (!targetId || targetId === "#") {

            event.preventDefault();

            return;

        }


        const targetElement = document.querySelector(targetId);

        if (targetElement) {

            event.preventDefault();

            targetElement.scrollIntoView({

                behavior: "smooth",

                block: "start"

            });

        }

    });

});


/* =========================================
   12. CONSOLE BRAND MESSAGE
========================================= */

console.log(
    "%cقعدة مبدعين | الخدمات الأدبية",
    "color: #B99A62; font-size: 20px; font-weight: bold;"
);

console.log(
    "%cمساحة متخصصة لدعم الكُتّاب وتطوير أعمالهم.",
    "color: #172333; font-size: 12px;"
);


/* =========================================
   END OF SCRIPT
========================================= */
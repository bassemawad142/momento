
// ==========================================
// 1. بيانات التواصل
// ==========================================

const PHONE_DISPLAY = "+966594765036";
const PHONE_LINK = "+966594765036";
const WHATSAPP_NUMBER = "966594765036";

const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}`;

const phoneLink = document.getElementById("phoneLink");

if (phoneLink) {
    phoneLink.textContent = PHONE_DISPLAY;
    phoneLink.href = `tel:${PHONE_LINK}`;
}

["whatsappTextLink", "floatingWhatsapp"].forEach(id => {
    const link = document.getElementById(id);
    if (link) link.href = whatsappUrl;
});


// ==========================================
// 2. السلايدر الرئيسي HERO SLIDER
// ==========================================

const slides = [...document.querySelectorAll(".hero-slide")];
const dotsContainer = document.getElementById("sliderDots");

let currentSlide = 0;
let sliderTimer;

if (slides.length && dotsContainer) {

    slides.forEach((_, index) => {

        const dot = document.createElement("button");

        dot.type = "button";
        dot.setAttribute("aria-label", `عرض الصورة ${index + 1}`);

        dot.addEventListener("click", () => showHeroSlide(index));

        dotsContainer.appendChild(dot);

    });

    const heroDots = [...dotsContainer.querySelectorAll("button")];

    function showHeroSlide(index) {

        currentSlide = (index + slides.length) % slides.length;

        slides.forEach((slide, i) => {
            slide.classList.toggle("active", i === currentSlide);
        });

        heroDots.forEach((dot, i) => {
            dot.classList.toggle("active", i === currentSlide);
        });

        clearInterval(sliderTimer);

        sliderTimer = setInterval(() => {
            showHeroSlide(currentSlide + 1);
        }, 5000);
    }

    document.getElementById("prevSlide")?.addEventListener("click", () => {
        showHeroSlide(currentSlide - 1);
    });

    document.getElementById("nextSlide")?.addEventListener("click", () => {
        showHeroSlide(currentSlide + 1);
    });

    showHeroSlide(0);
}


// ==========================================
// 3. قائمة الهاتف MOBILE MENU
// ==========================================

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {

    menuToggle.addEventListener("click", () => {

        const open = mainNav.classList.toggle("open");

        menuToggle.setAttribute("aria-expanded", String(open));

    });

    mainNav.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            mainNav.classList.remove("open");

            menuToggle.setAttribute("aria-expanded", "false");

        });

    });

}


// ==========================================
// 4. سلايدر صور الخدمات SERVICE GALLERIES
// ==========================================

document.querySelectorAll(".service-gallery").forEach(gallery => {

    const image = gallery.querySelector(".gallery-image");
    const dotsWrap = gallery.querySelector(".gallery-dots");

    const prevButton = gallery.querySelector(".gallery-prev");
    const nextButton = gallery.querySelector(".gallery-next");

    const paths = (gallery.dataset.images || "")
        .split("|")
        .map(path => path.trim())
        .filter(Boolean);

    // تحميل الصور والتأكد من وجودها
    Promise.all(paths.map(path => {

        return new Promise(resolve => {

            const test = new Image();

            test.onload = () => resolve(path);
            test.onerror = () => resolve(null);

            test.src = path;

        });

    })).then(results => {

        const valid = results.filter(Boolean);

        if (!valid.length) {
            gallery.classList.add("single-image");
            return;
        }

        let index = 0;
        let autoSlide;
        let fadeTimer;

        // إنشاء نقاط التنقل
        const dots = valid.map((_, i) => {

            const dot = document.createElement("button");

            dot.type = "button";

            dot.setAttribute(
                "aria-label",
                `عرض الصورة ${i + 1}`
            );

            dot.addEventListener("click", () => {
                show(i);
            });

            dotsWrap.appendChild(dot);

            return dot;

        });


        // تحديث نقاط التنقل
        function updateDots() {

            dots.forEach((dot, i) => {

                dot.classList.toggle("active", i === index);

            });

        }


        // تغيير الصورة مع تأثير FADE
        function show(nextIndex, animate = true) {

            index = (nextIndex + valid.length) % valid.length;

            clearTimeout(fadeTimer);

            if (!animate) {

                image.src = valid[index];

                updateDots();

                return;
            }

            // إخفاء الصورة تدريجياً
            image.classList.add("fade-out");

            fadeTimer = setTimeout(() => {

                // تغيير الصورة
                image.src = valid[index];

                updateDots();

                // إظهار الصورة الجديدة تدريجياً
                requestAnimationFrame(() => {

                    image.classList.remove("fade-out");

                });

            }, 700);

            // إعادة تشغيل عداد الصور
            restartAutoSlide();

        }


        // تشغيل التغيير التلقائي كل 5 ثوانٍ
        function restartAutoSlide() {

            clearInterval(autoSlide);

            if (valid.length > 1) {

                autoSlide = setInterval(() => {

                    show(index + 1);

                }, 5000);

            }

        }


        // زر الصورة السابقة
        if (prevButton) {

            prevButton.addEventListener("click", () => {

                show(index - 1);

            });

        }


        // زر الصورة التالية
        if (nextButton) {

            nextButton.addEventListener("click", () => {

                show(index + 1);

            });

        }


        // عرض الصورة الأولى بدون تأثير اختفاء
        show(0, false);

        // تشغيل السلايدر التلقائي
        restartAutoSlide();

        // إخفاء أدوات التنقل إذا كانت هناك صورة واحدة فقط
        gallery.classList.toggle("single-image", valid.length < 2);

    });

});


// ==========================================
// 5. تحديث السنة في الفوتر
// ==========================================

const year = document.getElementById("year");

if (year) {

    year.textContent = new Date().getFullYear();

}

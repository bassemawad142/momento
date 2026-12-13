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


// ==========================================
// 6. ARABIC / ENGLISH LANGUAGE SWITCH
// ==========================================
const translations = {"ar":{"brand":"مومنتو","nav_home":"الرئيسية","nav_about":"من أنا","nav_services":"خدماتنا","nav_contact":"تواصل معنا","header_cta":"احجز مناسبتك","hero_eyebrow":"نحوّل مناسبتك إلى ذكرى","hero_title":"تفاصيل صغيرة…<br><em>وفرحة كبيرة</em>","hero_desc":"تنسيق حفلات وبالونات وديكورات للمناسبات، بتصميم يناسب ذوقك ويخلّي يومك استثنائي.","hero_primary":"اطلب تنسيق مناسبتك","hero_secondary":"اكتشف خدماتنا","hero_note":"نصنع أجواءً تشبه فرحتك <span>♡</span>","about_image":"تجهيز احتفال وديكورات مناسبة","stamp_title":"كل فرحة","stamp_subtitle":"لها لمستها","about_eyebrow":"أهلاً بك في عالم الفرح","about_title":"منسّق مناسبات،<br><em>وشغفي أصنع لحظات مميزة</em>","about_desc":"أهتم بتفاصيل مناسبتك من أول فكرة إلى آخر لمسة. أقدّم تنسيقات بالونات وديكورات وتجهيزات تناسب طبيعة المناسبة وميزانيتك، عشان تعيش اللحظة وتستمتع بفرحتك بدون قلق.","about_point1":"تصميمات حسب ذوقك وألوانك المفضلة","about_point2":"اهتمام بالتفاصيل وترتيب المكان","about_point3":"تنسيقات تناسب مختلف المناسبات والميزانيات","about_link":"خلّينا نخطط لفرحتك <span>←</span>","services_eyebrow":"خدماتنا","services_title":"مناسبتك تستاهل <em>أجمل تنسيق</em>","services_desc":"اختار المناسبة، وسيب علينا مهمة تحويل المكان لأجواء مليانة بهجة.","service1_title":"أعياد الميلاد","service1_desc":"ديكورات وبالونات وثيمات مميزة للكبار والصغار.","service2_title":"حفلات التخرج","service2_desc":"احتفل بإنجازك مع تنسيق يعكس فرحتك وفخرك.","service3_title":"الخطوبة والمناسبات","service3_desc":"لمسات أنيقة وأجواء جميلة للحظاتكم الخاصة.","service4_title":"تنسيق البالونات","service4_desc":"أقواس وخلفيات وباقات بالونات بألوان تختارها.","service5_title":"طاولات الضيافة","service5_desc":"تنسيق طاولات الحلويات والضيافة بشكل جذاب.","service6_title":"افتتاحات وفعاليات","service6_desc":"تجهيزات استقبال وديكورات تناسب علامتك وفعاليتك.","quote_text":"أنت عليك تختار المناسبة…<br><strong>وعلينا نخليها ما تتنسيش.</strong>","quote_button":"ابدأ الحجز","footer_brand":"<span class=\"brand-mark\">✦</span><span>مومنتو</span>","footer_text":"نرتّب التفاصيل… لتبقى الذكريات.","whatsapp_label":"تواصل معنا عبر واتساب"},"en":{"brand":"Momento","nav_home":"Home","nav_about":"About","nav_services":"Services","nav_contact":"Contact","header_cta":"Book Your Event","hero_eyebrow":"Turning your moments into memories","hero_title":"Little details…<br><em>Big celebrations</em>","hero_desc":"Event planning, balloon styling and beautiful decorations designed around your taste and your special day.","hero_primary":"Plan Your Event","hero_secondary":"Explore Services","hero_note":"Creating an atmosphere as special as your celebration <span>♡</span>","about_image":"Beautifully styled celebration setup","stamp_title":"Every moment","stamp_subtitle":"deserves a touch","about_eyebrow":"Welcome to the world of celebrations","about_title":"Your event planner,<br><em>passionate about memorable moments</em>","about_desc":"I take care of every detail, from the first idea to the final touch. I create balloon arrangements, decorations and event setups tailored to your occasion, style and budget—so you can enjoy every moment without the stress.","about_point1":"Designs tailored to your style and favorite colors","about_point2":"Careful attention to every detail and the venue","about_point3":"Packages for different occasions and budgets","about_link":"Let’s plan your celebration <span>→</span>","services_eyebrow":"What We Do","services_title":"Your occasion deserves <em>a beautiful setup</em>","services_desc":"Choose your occasion and let us transform the space into a joyful celebration.","service1_title":"Birthday Parties","service1_desc":"Creative decorations, balloons and themes for all ages.","service2_title":"Graduation Parties","service2_desc":"Celebrate your achievement with a setup that reflects your pride.","service3_title":"Engagements & Special Events","service3_desc":"Elegant touches and beautiful styling for your special moments.","service4_title":"Balloon Decorations","service4_desc":"Balloon arches, backdrops and bouquets in colors of your choice.","service5_title":"Dessert & Guest Tables","service5_desc":"Beautiful styling for dessert tables and hospitality setups.","service6_title":"Openings & Events","service6_desc":"Welcoming setups and decorations tailored to your brand and event.","quote_text":"You choose the occasion…<br><strong>We make it unforgettable.</strong>","quote_button":"Start Booking","footer_brand":"<span class=\"brand-mark\">✦</span><span>Momento</span>","footer_text":"We style the details… you keep the memories.","whatsapp_label":"Contact us on WhatsApp"}};

function setLanguage(language) {
    const lang = language === "en" ? "en" : "ar";
    const dictionary = translations[lang];

    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.body.classList.toggle("english", lang === "en");

    document.querySelectorAll("[data-i18n]").forEach(element => {
        const key = element.dataset.i18n;
        if (dictionary[key] !== undefined) {
            if (element.tagName === "IMG") {
                element.alt = dictionary[key];
            } else if (key === "brand" && element.firstChild && element.firstChild.nodeType === Node.TEXT_NODE) {
                // Update the brand text without removing its decorative <b> element.
                element.firstChild.textContent = dictionary[key] + " ";
            } else {
                element.textContent = dictionary[key];
            }
        }
    });

    document.querySelectorAll("[data-i18n-html]").forEach(element => {
        const key = element.dataset.i18nHtml;
        if (dictionary[key] !== undefined) element.innerHTML = dictionary[key];
    });

    const toggle = document.getElementById("languageToggle");
    if (toggle) {
        toggle.textContent = lang === "ar" ? "EN" : "عربي";
        toggle.setAttribute("aria-label", lang === "ar" ? "Switch to English" : "التبديل إلى العربية");
    }

    document.title = lang === "ar" ? "مومنتو | تنسيق حفلات ومناسبات" : "Momento | Event Planning & Decoration";
    const description = document.querySelector('meta[name="description"]');
    if (description) description.content = lang === "ar"
        ? "تنسيق حفلات ومناسبات، بالونات، أعياد ميلاد، تخرج وافتتاحات بتفاصيل تصنع ذكرى جميلة."
        : "Event planning, balloon decorations, birthdays, graduations and special celebrations styled with care.";

    // Translate image descriptions and accessible controls.
    document.querySelectorAll(".gallery-prev").forEach(el => el.setAttribute("aria-label", lang === "ar" ? "الصورة السابقة" : "Previous image"));
    document.querySelectorAll(".gallery-next").forEach(el => el.setAttribute("aria-label", lang === "ar" ? "الصورة التالية" : "Next image"));
    document.querySelectorAll(".gallery-dots button").forEach((el, i) => el.setAttribute("aria-label", lang === "ar" ? `عرض الصورة ${i+1}` : `Show image ${i+1}`));
    document.querySelectorAll(".slider-dots button").forEach((el, i) => el.setAttribute("aria-label", lang === "ar" ? `عرض الصورة ${i+1}` : `Show slide ${i+1}`));

    try { localStorage.setItem("momento-language", lang); } catch (error) {}
}

const languageToggle = document.getElementById("languageToggle");
if (languageToggle) {
    languageToggle.addEventListener("click", () => {
        const nextLanguage = document.documentElement.lang === "ar" ? "en" : "ar";
        setLanguage(nextLanguage);
    });
}

let savedLanguage = "ar";
try { savedLanguage = localStorage.getItem("momento-language") || "ar"; } catch (error) {}
setLanguage(savedLanguage);



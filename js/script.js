document.addEventListener("DOMContentLoaded", () => {
    // ==================== 1. БУРГЕР-МЕНЮ ====================
    const burgerToggle = document.getElementById("burgerToggle");
    const navMenu = document.getElementById("navMenu");
    const navLinks = document.querySelectorAll(".navigation a");

    if (burgerToggle && navMenu) {
        burgerToggle.addEventListener("click", (e) => {
            e.stopPropagation();
            burgerToggle.classList.toggle("active");
            navMenu.classList.toggle("active");
            document.body.classList.toggle("no-scroll");
        });

        navLinks.forEach(link => {
            link.addEventListener("click", () => {
                burgerToggle.classList.remove("active");
                navMenu.classList.remove("active");
                document.body.classList.remove("no-scroll");
            });
        });

        document.addEventListener("click", (e) => {
            if (!navMenu.contains(e.target) && !burgerToggle.contains(e.target)) {
                burgerToggle.classList.remove("active");
                navMenu.classList.remove("active");
                document.body.classList.remove("no-scroll");
            }
        });
    }

    // ==================== 2. FAQ АКОРДЕОН ====================
    const faqQuestions = document.querySelectorAll(".faq-question");

    faqQuestions.forEach(question => {
        question.addEventListener("click", () => {
            const faqItem = question.parentElement;
            document.querySelectorAll(".faq-item").forEach(item => {
                if (item !== faqItem) item.classList.remove("active");
            });
            faqItem.classList.toggle("active");
        });
    });

    // ==================== 3. ДАНІ ПРО 4 ТУРИ ====================
    const allToursData = {
        dolomites: {
            day: "5 Днів / 4 Ночі",
            title: "Доломіти на всі чотири сторони",
            subtitle: "Автомобільна пригода найгарнішими куточками Альп",
            coverImg: "img/IMG_5050.jpg",
            days: [
                {
                    dayNum: "День 1",
                    title: "Старт туру & озеро Eibsee",
                    photo: "img/IMG_5050.jpg",
                    desc: "Нічний виїзд з Франкфурта (02:00) через Нюрнберг та Мюнхен. Зустрічаємо магічний світанок на озері Eibsee з гарячою кавою під вершиною Zugspitze. Облаштовуємо наш табір у кемпінгу та затишно знайомимося за BBQ-вечерею."
                },
                {
                    dayNum: "День 2",
                    title: "Seceda & Val di Funes",
                    photo: "img/Seceda.jpg",
                    desc: "Піднімаємося на Seceda — одну з найвідоміших і найкрасивіших панорам у Доломітах. Відвідуємо долину Val di Funes та знамениту церкву Santa Magdalena. Увечері на нас чекатиме Aperol, BBQ та кіно просто неба."
                },
                {
                    dayNum: "День 3",
                    title: "Lago di Braies & Antholzer See",
                    photo: "img/IMG_5345.JPG",
                    desc: "Прогулянка біля кришталевого озера Lago di Braies. Далі вирушаємо до озера Antholzer See, де будемо плавати на сапбордах та купатися серед гірських пейзажів."
                },
                {
                    dayNum: "День 4",
                    title: "Tre Cime di Lavaredo",
                    photo: "img/IMG_4937.JPG",
                    desc: "Незабутній хайкінг навколо легендарних трьох піків Tre Cime di Lavaredo, зйомка з дрона та оглядовий майданчик Cadini di Misurina."
                },
                {
                    dayNum: "День 5",
                    title: "Passo Giau & Повернення",
                    photo: "img/IMG_4437.jpg",
                    desc: "Збираємо табір та вирушаємо до перевалу Passo Giau. Насолоджуємося останніми панорамними видами Доломітів та вирушаємо додому."
                }
            ]
        },
        madeira: {
            day: "7 Днів / 6 Ночей",
            title: "Мадейра на 360 градусів",
            subtitle: "Острів вічної весни в Атлантичному океані",
            coverImg: "img/IMG_5345.JPG",
            days: [
                {
                    dayNum: "День 1",
                    title: "Прибуття у Фуншал",
                    photo: "img/IMG_5345.JPG",
                    desc: "Зустріч в аеропорту, поселення та перше знайомство з океаном і тропічною атмосферою острова."
                },
                {
                    dayNum: "День 2",
                    title: "Левади та водоспади",
                    photo: "img/IMG_5050.jpg",
                    desc: "Похід магічними левадами крізь релікти та смарагдові водоспади."
                }
            ]
        },
        switzerland: {
            day: "6 Днів / 5 Ночей",
            title: "Швейцарія зверху вниз",
            subtitle: "Альпійські вершини, дзеркальні озера та затишні містечка",
            coverImg: "img/S1.PNG",
            days: [
                {
                    dayNum: "День 1",
                    title: "Церматт & Матергорн",
                    photo: "img/S1.PNG",
                    desc: "Приїзд до казкового селища Церматт та перші краєвиди легендарної піраміди Матергорн."
                },
                {
                    dayNum: "День 2",
                    title: "Інтерлакен та озера",
                    photo: "img/S3.JPG",
                    desc: "Прогулянка біля озер Тун і Бріенц, катання на каяках та гірські панорами."
                }
            ]
        },
        norway: {
            day: "7 Днів / 6 Ночей",
            title: "Норвегія між водою і небом",
            subtitle: "Величні фйорди, льодовики та північна дика природа",
            coverImg: "img/S3.JPG",
            days: [
                {
                    dayNum: "День 1",
                    title: "Берген & Набережна Брюгген",
                    photo: "img/S3.JPG",
                    desc: "Прибуття у ворота фйордів — місто Берген, знайомство з кольоровими дерев'яними будиночками."
                }
            ]
        }
    };

    // ==================== 4. ПОВНОЕКРАННЕ ВІКНО ТУРУ ====================
    const modal = document.getElementById("programModal");
    const modalClose = document.getElementById("modalClose");
    const modalDay = document.getElementById("modalDay");
    const modalTitle = document.getElementById("modalTitle");
    const modalSubtitle = document.getElementById("modalSubtitle");
    const modalHeroBg = document.getElementById("modalHeroBg");
    const modalDaysContainer = document.getElementById("modalDaysContainer");
    const modalBookBtn = document.getElementById("modalBookBtn");

    function openFullPageTour(tourData) {
        if (!tourData || !modal) return;

        if (modalDay) modalDay.textContent = tourData.day;
        if (modalTitle) modalTitle.textContent = tourData.title;
        if (modalSubtitle) modalSubtitle.textContent = tourData.subtitle || "";
        if (modalHeroBg) modalHeroBg.style.backgroundImage = `url('${tourData.coverImg}')`;

        if (modalDaysContainer && tourData.days) {
            modalDaysContainer.innerHTML = tourData.days.map(d => `
                <div class="day-card-item">
                    <img src="${d.photo}" alt="${d.title}" class="day-card-img">
                    <div class="day-card-content">
                        <span class="day-badge-number">${d.dayNum}</span>
                        <h4>${d.title}</h4>
                        <p>${d.desc}</p>
                    </div>
                </div>
            `).join("");
        }

        modal.classList.add("open");
        document.body.classList.add("no-scroll");
    }

    document.querySelectorAll(".photo-tour-card").forEach(card => {
        card.addEventListener("click", () => {
            const tourId = card.getAttribute("data-tour-id");
            if (allToursData[tourId]) {
                openFullPageTour(allToursData[tourId]);
            }
        });
    });

    if (modalClose) {
        modalClose.addEventListener("click", () => {
            modal.classList.remove("open");
            document.body.classList.remove("no-scroll");
        });
    }

    if (modalBookBtn) {
        modalBookBtn.addEventListener("click", () => {
            modal.classList.remove("open");
            document.body.classList.remove("no-scroll");
        });
    }
});

document.addEventListener("DOMContentLoaded", () => {
    // 1. БУРГЕР-МЕНЮ
    const burgerToggle = document.getElementById("burgerToggle");
    const navMenu = document.getElementById("navMenu");
    const navLinks = document.querySelectorAll(".navigation a");

    const closeMenu = () => {
        burgerToggle?.classList.remove("active");
        navMenu?.classList.remove("active");
        document.body.classList.remove("no-scroll");
    };

    if (burgerToggle && navMenu) {
        burgerToggle.addEventListener("click", (e) => {
            e.stopPropagation();
            burgerToggle.classList.toggle("active");
            navMenu.classList.toggle("active");
            document.body.classList.toggle("no-scroll");
        });

        navLinks.forEach(link => link.addEventListener("click", closeMenu));

        document.addEventListener("click", (e) => {
            if (!navMenu.contains(e.target) && !burgerToggle.contains(e.target)) {
                closeMenu();
            }
        });
    }

    // 2. FAQ АКОРДЕОН
    document.querySelectorAll(".faq-question").forEach(question => {
        question.addEventListener("click", () => {
            const faqItem = question.parentElement;
            document.querySelectorAll(".faq-item").forEach(item => {
                if (item !== faqItem) item.classList.remove("active");
            });
            faqItem.classList.toggle("active");
        });
    });

    // 3. ДАНІ ПРО ТУРИ
    const allToursData = {
        dolomites: {
            day: "5 Днів / 4 Ночі",
            title: "Доломіти на всі чотири сторони",
            subtitle: "Автомобільна пригода найгарнішими куточками Альп",
            coverImg: "img/IMG_5050.jpg",
            days: [
                {
                    dayNum: "День 1",
                    title: "Старт та озеро Eibsee",
                    photo: "img/IMG_5050.jpg",
                    desc: "Нічний виїзд із Франкфурта (02:00) через Нюрнберг і Мюнхен. Світанок із кавою на озері Eibsee під Zugspitze, заселення в кемпінг і BBQ-вечеря."
                },
                {
                    dayNum: "День 2",
                    title: "Seceda & Val di Funes",
                    photo: "img/Seceda.jpg",
                    desc: "Панорама Seceda та знаменита долина Val di Funes із церквою Santa Magdalena. Увечері — Aperol, BBQ та кіно просто неба."
                },
                {
                    dayNum: "День 3",
                    title: "Lago di Braies & Antholzer See",
                    photo: "img/IMG_5345.JPG",
                    desc: "Прогулянка біля Lago di Braies та сапборди й купання на озері Antholzer See серед гір."
                },
                {
                    dayNum: "День 4",
                    title: "Tre Cime di Lavaredo",
                    photo: "img/IMG_4937.JPG",
                    desc: "Хайкінг навколо трьох піків Tre Cime, зйомка з дрона та оглядовий майданчик Cadini di Misurina."
                },
                {
                    dayNum: "День 5",
                    title: "Passo Giau та повернення",
                    photo: "img/IMG_4437.jpg",
                    desc: "Збираємо табір, заїжджаємо на перевал Passo Giau за фінальними краєвидами та вирушаємо додому."
                }
            ]
        },
        madeira: {
            day: "7 Днів / 6 Ночей",
            title: "Мадейра на 360°",
            subtitle: "Острів вічної весни в Атлантичному океані",
            coverImg: "img/IMG_5345.JPG",
            days: [
                {
                    dayNum: "День 1",
                    title: "Прибуття у Фуншал",
                    photo: "img/IMG_5345.JPG",
                    desc: "Зустріч в аеропорту, поселення та перше знайомство з океаном і тропічною атмосферою."
                },
                {
                    dayNum: "День 2",
                    title: "Левади та водоспади",
                    photo: "img/IMG_5050.jpg",
                    desc: "Похід магічними левадами крізь реліктові ліси до смарагдових водоспадів."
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
                    desc: "Приїзд до казкового Церматта та перші краєвиди легендарної вершини Матергорн."
                },
                {
                    dayNum: "День 2",
                    title: "Інтерлакен та озера",
                    photo: "img/S3.JPG",
                    desc: "Озера Тун і Бріенц, катання на каяках та альпійські панорами."
                }
            ]
        },
        norway: {
            day: "7 Днів / 6 Ночей",
            title: "Норвегія між водою і небом",
            subtitle: "Величні фйорди, льодовики та північна природа",
            coverImg: "img/S3.JPG",
            days: [
                {
                    dayNum: "День 1",
                    title: "Берген & Брюгген",
                    photo: "img/S3.JPG",
                    desc: "Ворота фйордів — місто Берген та легендарна кольорова набережна Брюгген."
                }
            ]
        }
    };

    // 4. МОДАЛЬНЕ ВІКНО ТУРУ
    const modal = document.getElementById("programModal");
    const modalClose = document.getElementById("modalClose");
    const modalDay = document.getElementById("modalDay");
    const modalTitle = document.getElementById("modalTitle");
    const modalSubtitle = document.getElementById("modalSubtitle");
    const modalHeroBg = document.getElementById("modalHeroBg");
    const modalDaysContainer = document.getElementById("modalDaysContainer");
    const modalBookBtn = document.getElementById("modalBookBtn");

    const closeModal = () => {
        modal?.classList.remove("open");
        document.body.classList.remove("no-scroll");
    };

    function openFullPageTour(tourData) {
        if (!tourData || !modal) return;
        modalDay.textContent = tourData.day;
        modalTitle.textContent = tourData.title;
        modalSubtitle.textContent = tourData.subtitle || "";
        modalHeroBg.style.backgroundImage = `url('${tourData.coverImg}')`;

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

        modal.classList.add("open");
        document.body.classList.add("no-scroll");
    }

    document.querySelectorAll(".photo-tour-card").forEach(card => {
        card.addEventListener("click", () => {
            const tourId = card.getAttribute("data-tour-id");
            if (allToursData[tourId]) openFullPageTour(allToursData[tourId]);
        });
    });

    modalClose?.addEventListener("click", closeModal);
    modalBookBtn?.addEventListener("click", closeModal);
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") closeModal();
    });
});

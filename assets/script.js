document.addEventListener('DOMContentLoaded', () => {
    // Mobile menu toggle
    const burgerBtn = document.getElementById('burgerBtn');
    const navMenu = document.getElementById('navMenu');

    if (burgerBtn && navMenu) {
        burgerBtn.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }

    // Translations dictionary
    const translations = {
        uk: {
            nav_home: "Головна",
            nav_about: "Про нас",
            nav_services: "Меню та послуги",
            nav_gallery: "Галерея",
            nav_contacts: "Контакти",
            hero_badge: "Кафе та суші-бар у Карпатах",
            hero_title: "Кафе та суші-бар Barberry у Яремчі",
            hero_desc: "Затишне місце у серці Карпат, де гармонійно поєднуються смачна кава, ніжні десерти та вишукані страви японської та європейської кухні.",
            btn_menu: "Переглянути меню",
            btn_contacts: "Зв'язатися з нами",
            features_title: "Чому обирають Barberry",
            features_subtitle: "Все для вашого комфорту та гастрономічного задоволення в Яремчі",
            feat_1_title: "Чудова кавова карта",
            feat_1_desc: "Ароматне капучино, лате та інші улюблені напої для бадьорого ранку чи затишного вечора.",
            feat_2_title: "Свіжі суші та роли",
            feat_2_desc: "Вишукані класичні роли, Філадельфія та великі сети на будь-який смак.",
            feat_3_title: "Серце Карпат",
            feat_3_desc: "Зручне розташування в Яремчі за адресою вул. Володимира Івасюка, 3.",
            prev_badge: "Якість та смак",
            prev_title: "Страви японської та європейської кухні",
            prev_desc: "Заклад пропонує приємну атмосферу для сімейних обідів, дружніх зустрічей чи романтичних вечорів. Привітний персонал та висока якість обслуговування зроблять ваше перебування незабутнім.",
            btn_about_more: "Дізнатися більше про нас",
            footer_desc: "Затишне кафе та суші-бар у серці Карпат.",
            footer_nav_title: "Навігація",
            footer_contacts_title: "Контакти",
            footer_hours: "Пн-Нд: 10:00 - 21:00",
            footer_rights: "Всі права захищені.",
            about_page_title: "Про заведение Barberry",
            about_page_subtitle: "Затишок, смак та комфорт у живописному місті Яремче",
            about_h2: "Ваш улюблений куточок у Карпатах",
            about_p1: "Затишне кафе та суші-бар «Barberry» розташоване у мальовничому місті Яремче за адресою вулиця Володимира Івасюка, 3. Це популярне місце серед мешканців та гостей міста, де гармонійно поєднуються смачна кава, ніжні десерти та вишукані страви японської та європейської кухні, зокрема широкий асортимент свіжих суші та ролів.",
            about_p2: "Заклад пропонує приємну атмосферу для сімейних обідів, дружніх зустрічей чи романтичних вечорів у серці Карпат. Привітний персонал, висока якість обслуговування та затишний інтер'єр роблять перебування в кафе максимально комфортним та незабутнім для кожного відвідувача.",
            about_p3: "Окрім чудової кавової карти та десертів, «Barberry» славиться своєю увагою до деталей, пропонуючи зручні умови як для поціновувачів класичної європейської кухні, так і для любителів екзотичних азійських страв. Це ідеальна локація, щоб насолодитися відпочинком під час подорожі Карпатами.",
            services_page_title: "Наше меню",
            services_page_subtitle: "Кава, суші, роли та десерти у Яремчі",
            cat_drinks: "Напої",
            cat_sushi: "Суші та роли",
            cat_desserts: "Десерти",
            item_cappuccino: "Капучино",
            item_latte: "Лате",
            item_philadelphia: "Філадельфія класична",
            item_california: "Рол Каліфорнія з лососем",
            item_fridy: "Фріді-десерт",
            gallery_page_title: "Фотогалерея",
            gallery_page_subtitle: "Атмосфера, інтер'єр та страви нашого закладу",
            contacts_page_title: "Контакти",
            contacts_page_subtitle: "Чекаємо на вас у нашому кафе та суші-барі",
            contacts_h2: "Як нас знайти",
            contact_addr_title: "Адреса",
            contact_phone_title: "Телефон",
            contact_hours_title: "Графік роботи",
            contact_hours_val: "Пн-Нд: 10:00 - 21:00",
            contact_social_title: "Соціальні мережі",
            btn_map: "Відкрити у Google Maps",
            map_box_title: "Barberry у Яремче",
            btn_map_route: "Прокласти маршрут",
            cap_photo_01: "Суші на білій тарілці з фірмовою коробкою на дерев'яному столі",
            cap_photo_02: "Рис з начинкою в паніровці на темній тарілці",
            cap_photo_03: "Суші з червоною ікрою на паличках",
            cap_photo_04: "Затишний інтер'єр кафе з дерев'яними столами та м'якими стільцями",
            cap_photo_05: "Капучино у білій чашці та тістечко у формі кавового зерна на білому блюдці",
            cap_photo_06: "Великий сет суші на темній тарілці з різними начинками",
            cap_photo_07: "Різноманітні суші та роли на дерев'яній дошці з імбиром",
            cap_photo_08: "Просторі столи, неонове освітлення та декоративна стеля в залі кафе"
        },
        ru: {
            nav_home: "Главная",
            nav_about: "О нас",
            nav_services: "Меню и услуги",
            nav_gallery: "Галерея",
            nav_contacts: "Контакты",
            hero_badge: "Кафе и суши-бар в Карпатах",
            hero_title: "Кафе и суши-бар Barberry в Яремче",
            hero_desc: "Уютное место в сердце Карпат, где гармонично сочетаются вкусный кофе, нежные десерты и изысканные блюда японской и европейской кухни.",
            btn_menu: "Посмотреть меню",
            btn_contacts: "Связаться с нами",
            features_title: "Почему выбирают Barberry",
            features_subtitle: "Всё для вашего комфорта и гастрономического удовольствия в Яремче",
            feat_1_title: "Великолепная кофейная карта",
            feat_1_desc: "Ароматный капучино, латте и другие любимые напитки для бодрого утра или уютного вечера.",
            feat_2_title: "Свежие суши и роллы",
            feat_2_desc: "Изысканные классические роллы, Филадельфия и большие сетти на любой вкус.",
            feat_3_title: "Сердце Карпат",
            feat_3_desc: "Удобное расположение в Яремче по адресу ул. Владимира Ивасюка, 3.",
            prev_badge: "Качество и вкус",
            prev_title: "Блюда японской и европейской кухни",
            prev_desc: "Заведение предлагает приятную атмосферу для семейных обедов, дружеских встреч или романтических вечеров. Приветливый персонал и высокое качество обслуживания сделают ваше пребывание незабываемым.",
            btn_about_more: "Узнать больше о нас",
            footer_desc: "Уютное кафе и суши-бар в сердце Карпат.",
            footer_nav_title: "Навигация",
            footer_contacts_title: "Контакты",
            footer_hours: "Пн-Вс: 10:00 - 21:00",
            footer_rights: "Все права защищены.",
            about_page_title: "О заведении Barberry",
            about_page_subtitle: "Уют, вкус и комфорт в живописном городе Яремче",
            about_h2: "Ваш любимый уголок в Карпатах",
            about_p1: "Уютное кафе и суши-бар «Barberry» расположено в живописном городе Яремче по адресу улица Владимира Ивасюка, 3. Это популярное место среди жителей и гостей города, где гармонично сочетаются вкусный кофе, нежные десерты и изысканные блюда японской и европейской кухни, в частности широкий ассортимент свежих суши и роллов.",
            about_p2: "Заведение предлагает приятную атмосферу для семейных обедов, дружеских встреч или романтических вечеров в сердце Карпат. Приветливый персонал, высокое качество обслуживания и уютный интерьер делают пребывание в кафе максимально комфортным и незабываемым для каждого посетителя.",
            about_p3: "Помимо великолепной кофейной карты и десертов, «Barberry» славится своим вниманием к деталям, предлагая удобные условия как для ценителей классической европейской кухни, так и для любителей экзотических азиатских блюд. Это идеальная локация, чтобы насладиться отдыхом во время путешествия по Карпатам.",
            services_page_title: "Наше меню",
            services_page_subtitle: "Кофе, суши, роллы и десерты в Яремче",
            cat_drinks: "Напитки",
            cat_sushi: "Суши и роллы",
            cat_desserts: "Десерты",
            item_cappuccino: "Капучино",
            item_latte: "Латте",
            item_philadelphia: "Филадельфия классическая",
            item_california: "Ролл Калифорния с лососем",
            item_fridy: "Фриди-десерт",
            gallery_page_title: "Фотогалерея",
            gallery_page_subtitle: "Атмосфера, интерьер и блюда нашего заведения",
            contacts_page_title: "Контакты",
            contacts_page_subtitle: "Ждем вас в нашем кафе и суши-баре",
            contacts_h2: "Как нас найти",
            contact_addr_title: "Адрес",
            contact_phone_title: "Телефон",
            contact_hours_title: "График работы",
            contact_hours_val: "Пн-Вс: 10:00 - 21:00",
            contact_social_title: "Социальные сети",
            btn_map: "Открыть в Google Maps",
            map_box_title: "Barberry в Яремче",
            btn_map_route: "Проложить маршрут",
            cap_photo_01: "Суши на белой тарелке с фирменной коробкой на деревянном столе",
            cap_photo_02: "Рис с начинкой в панировке на темной тарелке",
            cap_photo_03: "Суши с красной икрой на палочках",
            cap_photo_04: "Уютный интерьер кафе с деревянными столами и мягкими стульями",
            cap_photo_05: "Капучино в белой чашке и пирожное в форме кофейного зерна на белом блюдце",
            cap_photo_06: "Большой сет суши на темной тарелке с разными начинками",
            cap_photo_07: "Разнообразные суши и роллы на деревянной доске с имбирем",
            cap_photo_08: "Просторные столы, неоновое освещение и декоративный потолок в зале кафе"
        },
        en: {
            nav_home: "Home",
            nav_about: "About Us",
            nav_services: "Menu & Services",
            nav_gallery: "Gallery",
            nav_contacts: "Contacts",
            hero_badge: "Cafe & Sushi Bar in the Carpathians",
            hero_title: "Barberry Cafe & Sushi Bar in Yaremche",
            hero_desc: "A cozy place in the heart of the Carpathians combining delicious coffee, delicate desserts, and exquisite Japanese and European dishes.",
            btn_menu: "View Menu",
            btn_contacts: "Contact Us",
            features_title: "Why Choose Barberry",
            features_subtitle: "Everything for your comfort and gastronomic pleasure in Yaremche",
            feat_1_title: "Wonderful Coffee",
            feat_1_desc: "Aromatic cappuccino, latte and other favorite drinks for a brisk morning or cozy evening.",
            feat_2_title: "Fresh Sushi & Rolls",
            feat_2_desc: "Exquisite classical rolls, Philadelphia and large sets for every taste.",
            feat_3_title: "Heart of the Carpathians",
            feat_3_desc: "Convenient location in Yaremche at 3 Volodymyra Ivasiuka St.",
            prev_badge: "Quality & Taste",
            prev_title: "Japanese & European Cuisine",
            prev_desc: "The venue offers a pleasant atmosphere for family dinners, friendly meetings or romantic evenings. Friendly staff and high service quality will make your stay unforgettable.",
            btn_about_more: "Learn More About Us",
            footer_desc: "A cozy cafe and sushi bar in the heart of the Carpathians.",
            footer_nav_title: "Navigation",
            footer_contacts_title: "Contacts",
            footer_hours: "Mon-Sun: 10:00 - 21:00",
            footer_rights: "All rights reserved.",
            about_page_title: "About Barberry",
            about_page_subtitle: "Cozy atmosphere, taste and comfort in scenic Yaremche",
            about_h2: "Your Favorite Corner in the Carpathians",
            about_p1: "The cozy cafe and sushi bar 'Barberry' is located in the picturesque town of Yaremche at 3 Volodymyra Ivasiuka Street. It is a popular spot among locals and visitors, harmoniously combining delicious coffee, delicate desserts and exquisite Japanese and European cuisine, including a wide assortment of fresh sushi and rolls.",
            about_p2: "The establishment offers a pleasant atmosphere for family lunches, friendly gatherings, or romantic evenings in the heart of the Carpathians. Friendly staff, high-quality service, and a cozy interior make your stay as comfortable and unforgettable as possible.",
            about_p3: "In addition to an excellent coffee list and desserts, 'Barberry' is famous for its attention to detail, offering comfortable conditions for both lovers of classical European cuisine and fans of exotic Asian dishes. This is an ideal location to enjoy your holiday while traveling through the Carpathians.",
            services_page_title: "Our Menu",
            services_page_subtitle: "Coffee, sushi, rolls and desserts in Yaremche",
            cat_drinks: "Drinks",
            cat_sushi: "Sushi & Rolls",
            cat_desserts: "Desserts",
            item_cappuccino: "Cappuccino",
            item_latte: "Latte",
            item_philadelphia: "Philadelphia Classic",
            item_california: "California Roll with Salmon",
            item_fridy: "Fridy Dessert",
            gallery_page_title: "Photo Gallery",
            gallery_page_subtitle: "Atmosphere, interior and dishes of our venue",
            contacts_page_title: "Contacts",
            contacts_page_subtitle: "We are waiting for you at our cafe and sushi bar",
            contacts_h2: "How to Find Us",
            contact_addr_title: "Address",
            contact_phone_title: "Phone",
            contact_hours_title: "Working Hours",
            contact_hours_val: "Mon-Sun: 10:00 - 21:00",
            contact_social_title: "Social Media",
            btn_map: "Open in Google Maps",
            map_box_title: "Barberry in Yaremche",
            btn_map_route: "Get Directions",
            cap_photo_01: "Sushi on a white plate with branded box on a wooden table",
            cap_photo_02: "Breaded filling rice on a dark plate",
            cap_photo_03: "Sushi with red caviar on chopsticks",
            cap_photo_04: "Cozy cafe interior with wooden tables and soft chairs",
            cap_photo_05: "Cappuccino in a white cup and coffee bean shaped pastry on a white saucer",
            cap_photo_06: "Large sushi set on a dark plate with various fillings",
            cap_photo_07: "Various sushi and rolls on a wooden board with ginger",
            cap_photo_08: "Spacious tables, neon lighting and decorative ceiling in the cafe hall"
        }
    };

    function setLanguage(lang) {
        if (!translations[lang]) return;

        localStorage.setItem('barberry_lang', lang);

        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[lang][key]) {
                el.textContent = translations[lang][key];
            }
        });

        document.querySelectorAll('.lang-btn').forEach(btn => {
            if (btn.getAttribute('data-lang') === lang) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });

        document.documentElement.setAttribute('lang', lang);
    }

    // Lang buttons event listeners
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const lang = btn.getAttribute('data-lang');
            setLanguage(lang);
        });
    });

    // Initial language setup
    const savedLang = localStorage.getItem('barberry_lang') || 'uk';
    setLanguage(savedLang);
});
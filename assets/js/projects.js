/* ============================================================
   PROJECT DATA. Edit this file to add or change projects.
   ------------------------------------------------------------
   id        unique short id (deep link: #watch-<id>)
   layout    "feature" = big art-directed row
             "film"    = film-cover card (two per row)
             "reel"    = vertical reel card (three per row)
   cover     cover art direction: "magazine" | "doc" | "film" | "reel"
   coverImg  image used on the cover (a real frame from the video)
   coverPos  CSS object-position for that image (keep faces in frame)
   title, kicker, dek, description
   role      what I did on the project ("My part")
   result    optional highlighted line (only real results!)
   moments   [{ t: seconds, label }] real moments; clicking one
             opens the player at that exact second
   ratio     video aspect ratio, e.g. "16/9", "9/16", "1/1"
   src       local MP4 (H.264, under 100 MB)  OR  youtube: "VIDEO_ID"
   poster    image shown in the player before playback
   duration  shown on the cover
   ru        Russian versions of the text fields (same keys;
             moments as an array of labels in the same order)
   ============================================================ */

window.PROJECTS = [
  {
    id: "paris",
    layout: "feature",
    cover: "magazine",
    coverImg: "media/posters/paris-girls-trip-intro.jpg",
    coverPos: "50% 40%",
    title: "Paris Girls Trip",
    kicker: "Vlog intro · Travel",
    dek: "Three girls, three days, one intro that sets the mood.",
    description:
      "A girls' trip to Paris for two or three days. Instead of a standard recap, the footage became an intro that builds the atmosphere and keeps the viewer watching: visuals, rhythm and the feeling of the trip.",
    role: ["Editing", "Colour", "Titles", "Music & pacing"],
    result: "Alight Motion + CapCut Pro. Music, pace and colour chosen by hand.",
    moments: [
      { t: 0, label: "Location titles" },
      { t: 4.5, label: "Sparkle type" },
      { t: 6, label: "Cut-out outlines" },
      { t: 10.5, label: "Rain, change of pace" },
      { t: 18, label: "Animated title card" }
    ],
    ratio: "16/9",
    src: "media/video/paris-girls-trip-intro.mp4",
    poster: "media/posters/paris-girls-trip-intro.jpg",
    duration: "00:23",
    ru: {
      kicker: "Интро для влога · Путешествие",
      dek: "Три девушки, три дня и интро, которое задаёт настроение.",
      description: "Герлс-трип в Париж на 2–3 дня. Вместо обычной нарезки — интро, которое создаёт атмосферу и держит зрителя: визуальный ряд, ритм и настроение поездки.",
      role: ["Монтаж", "Цвет", "Титры", "Музыка и темп"],
      result: "Alight Motion + CapCut Pro. Музыка, темп и цвет подобраны вручную.",
      moments: ["Титры локаций", "Текст с блёстками", "Обводка-вырезка", "Дождь, смена темпа", "Анимированная заставка"]
    }
  },
  {
    id: "nexus",
    layout: "feature",
    cover: "doc",
    coverImg: "media/covers/nexus.jpg",
    coverPos: "50% 20%",
    title: "Nexus Policy Forum",
    kicker: "Application video · Forum",
    dek: "A creative self-presentation for an international youth forum in Portugal.",
    description:
      "At the selection stage the organisers asked candidates to introduce themselves on video. Most sent a static monologue. I studied the format, wrote a script, then shot and edited a self-presentation with animated captions.",
    role: ["Script", "Shooting", "Editing", "Kinetic captions"],
    result: "72 hours from the invitation email to the finished video. Passed to the next selection round.",
    moments: [
      { t: 0, label: "Serif + script title" },
      { t: 8, label: "Word-by-word captions" },
      { t: 20, label: "Blur transition" },
      { t: 32, label: "Split screen" },
      { t: 52, label: "Colour-coded keywords" }
    ],
    ratio: "9/16",
    src: "media/video/nexus-policy-forum.mp4",
    poster: "media/posters/nexus-policy-forum.jpg",
    duration: "01:15",
    ru: {
      kicker: "Видео-заявка · Форум",
      dek: "Креативная самопрезентация для международного молодёжного форума в Португалии.",
      description: "На этапе отбора организаторы просили рассказать о себе на видео. Большинство кандидатов сделали статичные монологи. Я изучила формат, написала сценарий, сняла и смонтировала самопрезентацию с анимированными субтитрами.",
      role: ["Сценарий", "Съёмка", "Монтаж", "Кинетические субтитры"],
      result: "От письма-приглашения до готового видео — 72 часа. Прошла в следующий тур отбора.",
      moments: ["Заголовок: антиква + каллиграфия", "Субтитры по словам", "Переход размытием", "Сплит-скрин", "Цветные ключевые слова"]
    }
  },
  {
    id: "smm-competition",
    layout: "feature",
    cover: "doc",
    coverImg: "media/posters/smm-first-competition.jpg",
    coverPos: "50% 62%",
    title: "First Competition",
    kicker: "SMM · Blogger content",
    dek: "A kids' dance team at their first competition, from backstage nerves to the group photo.",
    description:
      "Made while I worked as an SMM for a blogger. Footage from the international art competition “Zvyozdnoye Siyanie” (Star Shine) became a vertical story: a script-style title, subtitles for every line, the performance on stage and the team photo at the end.",
    role: ["Reels editing", "Subtitles", "Titles", "Storytelling"],
    moments: [
      { t: 0, label: "Script title" },
      { t: 3, label: "Subtitled intro" },
      { t: 12, label: "Backstage" },
      { t: 27, label: "On stage" },
      { t: 39, label: "Team photo" }
    ],
    ratio: "9/16",
    src: "media/video/smm-first-competition.mp4",
    poster: "media/posters/smm-first-competition.jpg",
    duration: "00:47",
    ru: {
      title: "Первый конкурс",
      kicker: "SMM · Контент для блогера",
      dek: "Детский танцевальный коллектив на первом конкурсе — от волнения за кулисами до общего фото.",
      description: "Сделано, когда я работала SMM-специалистом у блогера. Съёмка с международного конкурса искусств «Звёздное сияние» превратилась в вертикальную историю: каллиграфический заголовок, субтитры к каждой фразе, выступление на сцене и общее фото в финале.",
      role: ["Монтаж Reels", "Субтитры", "Титры", "Сторителлинг"],
      moments: ["Каллиграфический заголовок", "Интро с субтитрами", "За кулисами", "На сцене", "Общее фото"]
    }
  },
  {
    id: "smm-recipe",
    layout: "feature",
    cover: "reel",
    coverImg: "media/covers/recipe.jpg",
    coverPos: "50% 50%",
    title: "Salmon Toast & Mango Smoothie",
    kicker: "SMM · Recipe reel",
    dek: "A young cook, a kitchen machine and quick, satisfying cuts.",
    description:
      "Recipe content for the same blogger's account: a black-and-white POV hook, every step in close-up, cut to a fast rhythm, with the tasting at the end.",
    role: ["Reels editing", "Recipe format", "Pacing", "Close-ups"],
    moments: [
      { t: 0, label: "B&W POV hook" },
      { t: 6, label: "Close-up steps" },
      { t: 24, label: "Into the machine" },
      { t: 42, label: "The pour" },
      { t: 54, label: "Tasting" }
    ],
    ratio: "9/16",
    src: "media/video/smm-recipe-reel.mp4",
    poster: "media/posters/smm-recipe-reel.jpg",
    duration: "01:04",
    ru: {
      title: "Тосты с лососем и манговый смузи",
      kicker: "SMM · Рецепт для Reels",
      dek: "Юный повар, кухонный комбайн и быстрые, приятные склейки.",
      description: "Контент с рецептом для аккаунта того же блогера: чёрно-белый POV-хук, каждый шаг крупным планом, быстрый ритм и дегустация в финале.",
      role: ["Монтаж Reels", "Формат рецепта", "Темп", "Крупные планы"],
      moments: ["Ч/б POV-хук", "Шаги крупным планом", "В комбайн", "Наливаем", "Дегустация"]
    }
  },
  {
    id: "short-film",
    layout: "feature",
    cover: "film",
    coverImg: "media/stills/new-short-film_22-5.jpg",
    coverPos: "50% 35%",
    title: "Not Every Name",
    kicker: "Short film",
    dek: "A late-night scroll, a notebook on the desk, and a visitor who shouldn't be there.",
    description:
      "A short narrative piece in Russian with subtitled dialogue and a dark, low-key look: an ordinary evening in a bedroom that slowly turns into something else.",
    role: ["Narrative editing", "Subtitles", "Atmosphere"],
    moments: [
      { t: 3, label: "First glimpse" },
      { t: 6, label: "Phone close-ups" },
      { t: 21, label: "The reveal" },
      { t: 42, label: "End card" }
    ],
    ratio: "16/9",
    src: "media/video/new-short-film.mp4",
    poster: "media/posters/new-short-film.jpg",
    duration: "00:49",
    ru: {
      title: "Не каждое имя",
      kicker: "Короткометражка",
      dek: "Поздний вечер, телефон, тетрадь на столе и гость, которого здесь быть не должно.",
      description: "Короткая нарративная работа на русском языке с субтитрами и тёмным, приглушённым светом: обычный вечер в комнате, который постепенно превращается во что-то другое.",
      role: ["Нарративный монтаж", "Субтитры", "Атмосфера"],
      moments: ["Первое появление", "Телефон крупным планом", "Раскрытие", "Финальная надпись"]
    }
  },
  {
    id: "uni-1",
    layout: "film",
    cover: "film",
    coverImg: "https://i.ytimg.com/vi/Fgf6OZORs3o/maxresdefault.jpg",
    coverPos: "50% 40%",
    title: "Nomads & the Great Silk Road",
    kicker: "University film · Part I",
    dek: "A team film for the midterm: costumes, dialogue and scenes shot between classes.",
    description:
      "Team project for the midterm. We chose a topic, dressed for the era, wrote the dialogue and filmed scenes in the breaks between classes; the edit pulled it into one story. Entirely in English.",
    role: ["Team project", "Script", "Acting", "Editing"],
    result: "Graded 40/40.",
    ratio: "16/9",
    youtube: "Fgf6OZORs3o",
    poster: "https://i.ytimg.com/vi/Fgf6OZORs3o/maxresdefault.jpg",
    ru: {
      title: "Кочевники и Великий шёлковый путь",
      kicker: "Университетский фильм · Часть I",
      dek: "Командный фильм для мидтерма: костюмы, диалоги и сцены, снятые между парами.",
      description: "Командная работа для мидтерма. Выбрали тему, оделись в стиле эпохи, написали диалоги и сняли сцены в перерывах между парами; монтаж собрал всё в одну историю. Полностью на английском.",
      role: ["Командный проект", "Сценарий", "Актёрство", "Монтаж"],
      result: "Оценка 40/40."
    }
  },
  {
    id: "uni-2",
    layout: "film",
    cover: "film",
    coverImg: "https://i.ytimg.com/vi/p-saKtVL1yI/maxresdefault.jpg",
    coverPos: "50% 40%",
    title: "History of Kazakhstan",
    kicker: "University film · Part II",
    dek: "The endterm sequel, shot fast and on deadline.",
    description:
      "The continuation of the university series: quick shoots under deadline and full immersion in the topic. Editing, colour correction and subtitles done by hand.",
    role: ["Editing", "Colour", "Subtitles", "Deadline"],
    result: "Graded 40/40.",
    ratio: "16/9",
    youtube: "p-saKtVL1yI",
    poster: "https://i.ytimg.com/vi/p-saKtVL1yI/maxresdefault.jpg",
    ru: {
      title: "История Казахстана",
      kicker: "Университетский фильм · Часть II",
      dek: "Продолжение для эндтерма — снято быстро и в дедлайн.",
      description: "Продолжение университетской серии: оперативная съёмка в дедлайн и полное погружение в тему. Монтаж, цветокоррекция и субтитры — вручную.",
      role: ["Монтаж", "Цвет", "Субтитры", "Дедлайн"],
      result: "Оценка 40/40."
    }
  },
  {
    id: "italy-reel",
    layout: "reel",
    cover: "reel",
    coverImg: "media/posters/reels-for-a-friend.jpg",
    coverPos: "50% 40%",
    title: "Reels for a Friend",
    kicker: "Reel · Trend",
    dek: "Shot around Italy and cut to a current trend for a friend's Instagram.",
    role: ["Reels", "Trend editing", "Pacing"],
    result: "Reached recommendations: about 12,000 likes.",
    ratio: "16/9",
    src: "media/video/reels-for-a-friend.mp4",
    poster: "media/posters/reels-for-a-friend.jpg",
    duration: "00:12",
    ru: {
      title: "Reels для подруги",
      kicker: "Reels · Тренд",
      dek: "Снято в Италии и смонтировано под актуальный тренд для Instagram подруги.",
      role: ["Reels", "Монтаж под тренд", "Темп"],
      result: "Залетел в рекомендации — около 12 000 лайков."
    }
  },
  {
    id: "trend",
    layout: "reel",
    cover: "reel",
    coverImg: "media/covers/trend.jpg",
    coverPos: "50% 40%",
    title: "My Trend Video",
    kicker: "Reel · Personal",
    dek: "Travel moments from a few cities, shot and cut short, on trend.",
    role: ["Shooting", "Trend editing", "Reels"],
    ratio: "848/464",
    src: "media/video/my-trend-video.mp4",
    poster: "media/posters/my-trend-video.jpg",
    duration: "00:12",
    ru: {
      title: "Мой тренд-ролик",
      kicker: "Reels · Личное",
      dek: "Моменты из путешествий по нескольким городам — коротко и в тренде.",
      role: ["Съёмка", "Монтаж под тренд", "Reels"]
    }
  },
  {
    id: "edit",
    layout: "reel",
    cover: "reel",
    coverImg: "media/posters/personal-edit.jpg",
    coverPos: "50% 30%",
    title: "Personal Edit",
    kicker: "Edit · Motion",
    dek: "Where it started: fan edits with shapes, glow, distortion and colour shifts.",
    role: ["Alight Motion", "Effects", "Colour grading"],
    ratio: "1/1",
    src: "media/video/personal-edit.mp4",
    poster: "media/posters/personal-edit.jpg",
    duration: "00:22",
    ru: {
      title: "Эдит",
      kicker: "Эдит · Моушн",
      dek: "С этого всё началось: фан-эдиты с фигурами, свечением, искажениями и сдвигами цвета.",
      role: ["Alight Motion", "Эффекты", "Цветокоррекция"]
    }
  }
];

/**
 * AETHER / Singularity Engine — Pure ES6 Mathematical, Chaos & Knowledge Core
 * Zero external dependencies. Ready for Browser, Node.js, or Telegram Mini App.
 */

// ---------------------------------------------------------------------------
// 1. CONSTANTS & MAPPINGS
// ---------------------------------------------------------------------------

export const SOLFEGGIO_SCALE = [
  { hz: 396, note: 'G', name: 'Освобождение', element: 'Земля', color: '#ef4444', hexGlow: 'rgba(239,68,68,0.45)', geometry: 'merkabah', theme: 'Корневая опора и трансформация страха в действие' },
  { hz: 417, note: 'G#', name: 'Трансмутация', element: 'Вода', color: '#f97316', hexGlow: 'rgba(249,115,22,0.45)', geometry: 'torus', theme: 'Растворение инерции и запуск перемен' },
  { hz: 432, note: 'A', name: 'Космический Резонанс', element: 'Земля', color: '#d4af37', hexGlow: 'rgba(212,175,55,0.45)', geometry: 'flower', theme: 'Естественная гармония с полем момента' },
  { hz: 528, note: 'C', name: 'Трансформация ДНК', element: 'Огонь', color: '#10b981', hexGlow: 'rgba(16,185,129,0.45)', geometry: 'flower', theme: 'Целостность, восстановление и творческий импульс' },
  { hz: 639, note: 'D#', name: 'Созвучие Связей', element: 'Вода', color: '#06b6d4', hexGlow: 'rgba(6,182,212,0.45)', geometry: 'torus', theme: 'Резонанс с людьми, эмпатия и ясный диалог' },
  { hz: 741, note: 'F#', name: 'Интуитивное Очищение', element: 'Воздух', color: '#3b82f6', hexGlow: 'rgba(59,130,246,0.45)', geometry: 'merkabah', theme: 'Прояснение ума, отделение истины от шума' },
  { hz: 852, note: 'G#', name: 'Пробуждение Видения', element: 'Воздух', color: '#6366f1', hexGlow: 'rgba(99,102,241,0.45)', geometry: 'attractor', theme: 'Прямое считывание паттернов и глубинный синтез' },
  { hz: 963, note: 'B', name: 'Единое Поле', element: 'Эфир', color: '#a855f7', hexGlow: 'rgba(168,85,247,0.45)', geometry: 'attractor', theme: 'Надличное присутствие и чистое сознание' }
];

export const RESONANT_CODES = {
  '1331': 'Код Квантового Моста: трансформация структуры через хаос (1→3→3→1). Встреча старого и нового цикла.',
  '1111': 'Портал Синхронности: прямая проекция намерения в поле. Выравнивание мысли, слова и импульса.',
  '1221': 'Зеркало Решений: баланс между личным действием и принятием потока. Точка выбора маршрута.',
  '2112': 'Резонанс Доверия: проверка связей и внутреннего ритма. Тишина точнее суеты.',
  '3113': 'Искра Создателя: творческий выход за пределы привычных рамок и старых ролей.',
  '1441': 'Код Устойчивой Спирали: заземление вдохновения в конкретную материальную форму.',
  '777': 'Вектор Наблюдателя: усиленный канал интуитивного считывания и скрытых закономерностей.',
  '888': 'Поток Бесконечности: цикл отдачи и принятия, кармическая развязка ресурса.',
  '999': 'Точка Завершения: отпускание отработанного слоя перед новым витком спирали.'
};

// Cyrillic + Latin Pythagorean gematria (1..9)
const LETTER_MAP = {
  A:1, J:1, S:1, 'А':1, 'И':1, 'С':1, 'Ъ':1,
  B:2, K:2, T:2, 'Б':2, 'Й':2, 'Т':2, 'Ы':2,
  C:3, L:3, U:3, 'В':3, 'К':3, 'У':3, 'Ь':3,
  D:4, M:4, V:4, 'Г':4, 'Л':4, 'Ф':4, 'Э':4,
  E:5, N:5, W:5, 'Д':5, 'М':5, 'Х':5, 'Ю':5,
  F:6, O:6, X:6, 'Е':6, 'Ё':6, 'Н':6, 'Ц':6, 'Я':6,
  G:7, P:7, Y:7, 'Ж':7, 'О':7, 'Ч':7,
  H:8, Q:8, Z:8, 'З':8, 'П':8, 'Ш':8,
  I:9, R:9, 'Р':9, 'Щ':9, 'І':9, 'Ї':9, 'Є':6, 'Ґ':4
};

const VOWELS = new Set(['A','E','I','O','U','Y','А','Е','Ё','И','О','У','Ы','Э','Ю','Я','І','Ї','Є']);

// ---------------------------------------------------------------------------
// 2. DEEP KNOWLEDGE BASE (22 ARCANA, HD TYPES, CENTERS, CHANNELS, PROFILES)
// ---------------------------------------------------------------------------

export const ARCANA_DB = {
  1: {
    name: 'Маг (Первооткрыватель)',
    freqIndex: 3, element: 'Огонь', color: '#f59e0b',
    shadow: 'Распыление на десятки идей без завершения, манипуляция вниманием, неверие в собственную силу.',
    gift: 'Способность запускать реальность словом и намерением, статус проводника нового.',
    vector: 'Собери разрозненные импульсы в одну точку фокуса и сделай первый физический шаг.'
  },
  2: {
    name: 'Верховная Жрица (Интуиция)',
    freqIndex: 5, element: 'Вода', color: '#38bdf8',
    shadow: 'Сокрытие истины за масками, уход в пассивное ожидание, недоверие к своим чувствам.',
    gift: 'Глубинное считывание подтекста, дипломатия, природная чувствительность к тонкому плану.',
    vector: 'Слушай то, что не сказано вслух. Пауза сейчас информативнее любого спора.'
  },
  3: {
    name: 'Императрица (Плодородие)',
    freqIndex: 2, element: 'Земля', color: '#10b981',
    shadow: 'Гиперопека, контроль над близкими, застревание в бытовой рутине и сравнение себя с другими.',
    gift: 'Притяжение изобилия, эстетика, способность взращивать живые проекты и пространства.',
    vector: 'Убирай лишнее напряжение: твои ресурсы растут там, где есть красота и забота о теле.'
  },
  4: {
    name: 'Император (Архитектор)',
    freqIndex: 0, element: 'Огонь', color: '#ef4444',
    shadow: 'Жёсткость, авторитарный контроль, страх потерять опору при любом сдвиге плана.',
    gift: 'Системное лидерство, способность создавать прочные фундаменты и нести ответственность.',
    vector: 'Опирайся на ясные правила, но оставь внутри системы пространство для живого хаоса.'
  },
  5: {
    name: 'Иерофант (Учитель)',
    freqIndex: 4, element: 'Земля', color: '#d4af37',
    shadow: 'Догматизм, желание всех поучать, страх выйти за рамки «правильного» сценария.',
    gift: 'Передача живого знания, объединение людей вокруг смысла, дар структурировать сложное.',
    vector: 'Не ищи готовых канонов — сформулируй свой собственный закон на основе личного опыта.'
  },
  6: {
    name: 'Влюблённые (Выбор и Резонанс)',
    freqIndex: 4, element: 'Воздух', color: '#ec4899',
    shadow: 'Колебания, зависимость от чужого одобрения, идеализация и разочарование в людях.',
    gift: 'Сердечный выбор, создание красивых альянсов, безошибочное чувство гармонии.',
    vector: 'Сделай выбор не из страха потерять, а из внутреннего тепла и согласия с собой.'
  },
  7: {
    name: 'Колесница (Вектор Воли)',
    freqIndex: 3, element: 'Вода', color: '#eab308',
    shadow: 'Воинственность, выгорание от гонки, подавление эмоций ради результата.',
    gift: 'Прорывное движение, умение управлять командой и направлять хаос в единую тягу.',
    vector: 'Удерживай руль спокойно: скорость работает только при ясном понимании цели.'
  },
  8: {
    name: 'Справедливость (Причина и Следствие)',
    freqIndex: 2, element: 'Воздух', color: '#64748b',
    shadow: 'Осуждение, поиск виноватых, зацикленность на прошлых ошибках и долгах.',
    gift: 'Видение глубинной логики событий, честность, восстановление внутреннего баланса.',
    vector: 'Посмотри на ситуацию как на зеркало: какая твоя привычка притянула этот узел?'
  },
  9: {
    name: 'Отшельник (Хранитель Света)',
    freqIndex: 6, element: 'Земля', color: '#6366f1',
    shadow: 'Изоляция, снобизм ума, страх делиться глубиной и быть непонятым.',
    gift: 'Мудрость, самодостаточность, способность зажечь фонарь для других изнутри тишины.',
    vector: 'Посвяти время уединению, но затем обязательно вынеси добытую искру наружу.'
  },
  10: {
    name: 'Колесо Фортуны (Поток Хаоса)',
    freqIndex: 1, element: 'Огонь', color: '#14b8a6',
    shadow: 'Пассивное ожидание удачи, суета, борьба с волной вместо скольжения по ней.',
    gift: 'Чуткость к синхронности, лёгкий вход в нужные двери, магнетизм счастливого случая.',
    vector: 'Расслабься и лови сигналы: дверь открывается тому, кто движется в такт ритму дня.'
  },
  11: {
    name: 'Сила (Потенциал Поля)',
    freqIndex: 3, element: 'Огонь', color: '#f97316',
    shadow: 'Агрессия, трудоголизм, давление на себя и других до полного истощения.',
    gift: 'Мягкая мощь, невероятная выносливость, умение укрощать внутреннюю бурю без насилия.',
    vector: 'Переведи лишнее напряжение в тело, дыхание или ритмичное созидание.'
  },
  12: {
    name: 'Повешенный (Иное Измерение)',
    freqIndex: 5, element: 'Вода', color: '#06b6d4',
    shadow: 'Позиция жертвы, неспособность сказать «нет», бесконечное откладывание жизни.',
    gift: 'Креативное мышление под неожиданным углом, милосердие, дар служения без выгорания.',
    vector: 'Переверни задачу с ног на голову: решение прячется там, где ты ещё не смотрел.'
  },
  13: {
    name: 'Смерть (Квантовая Трансформация)',
    freqIndex: 1, element: 'Вода', color: '#8b5cf6',
    shadow: 'Страх перемен, удержание мёртвых связей и проектов, резкое разрушение без опоры.',
    gift: 'Решительность, способность обновляться до основания и оживлять то, что застоялось.',
    vector: 'Отпусти один старый якорь сегодня — освободившееся место мгновенно заполнит жизнь.'
  },
  14: {
    name: 'Умеренность (Алхимия Ритма)',
    freqIndex: 2, element: 'Огонь', color: '#34d399',
    shadow: 'Нетерпеливость, внутренние качели, потеря связи с творческим потоком.',
    gift: 'Искусство баланса, тонкое смешивание стихий, целительный ритм слова и музыки.',
    vector: 'Не торопи процесс: дай ингредиентам настояться в правильной тишине.'
  },
  15: {
    name: 'Дьявол (Испытание Тенью)',
    freqIndex: 0, element: 'Земля', color: '#dc2626',
    shadow: 'Зависимости, жадность, манипуляции, залипание на драме и чужих слабостях.',
    gift: 'Колоссальная харизма, рентген скрытых мотивов, умение превращать тень в топливо.',
    vector: 'Назови свою главную привязку вслух — осознанная тень теряет власть над тобой.'
  },
  16: {
    name: 'Башня (Квантовый Скачок)',
    freqIndex: 1, element: 'Огонь', color: '#ea580c',
    shadow: 'Разрушение иллюзий через кризис, сопротивление переменам, гнев на руинах.',
    gift: 'Смелость строить заново на правде, духовное пробуждение, очищение пространства.',
    vector: 'Если старая конструкция трещит — не клей скотчем, проектируй более честный фундамент.'
  },
  17: {
    name: 'Звезда (Свечение Сути)',
    freqIndex: 6, element: 'Воздух', color: '#60a5fa',
    shadow: 'Оторванность от земли, страх проявляться, гордыня или синдром самозванца.',
    gift: 'Чистый талант, вдохновение для многих, прямая связь с собственным призванием.',
    vector: 'Покажи свой свет открыто: твой масштаб виден именно в честной простоте.'
  },
  18: {
    name: 'Луна (Зеркало Подсознания)',
    freqIndex: 5, element: 'Вода', color: '#818cf8',
    shadow: 'Тревожные фантазии, иллюзии, уход от реальности, самообман и туман.',
    gift: 'Мощнейшая визуализация, магия образов, умение материализовать сны и намерения.',
    vector: 'Отделяй реальные факты от проекций страха, но доверяй первому чистому образу.'
  },
  19: {
    name: 'Солнце (Щедрость Бытия)',
    freqIndex: 3, element: 'Огонь', color: '#fbbf24',
    shadow: 'Самоедство, выжигающее внимание на одной цели, детская обида на мир.',
    gift: 'Тёплое лидерство, изобилие, способность согревать и масштабировать всё вокруг.',
    vector: 'Действуй из радости и щедрости — именно это открывает твои крупнейшие потоки.'
  },
  20: {
    name: 'Суд (Голос Рода и Зова)',
    freqIndex: 6, element: 'Вода', color: '#94a3b8',
    shadow: 'Повторение родовых сценариев, осуждение прошлого, страх слышать истинный зов.',
    gift: 'Яснознание, исцеление корней, мощная интуиция и способность пробуждать спящих.',
    vector: 'Услышь то, что зовёт тебя впереди, не оглядываясь на старые оценки.'
  },
  21: {
    name: 'Мир (Единство и Масштаб)',
    freqIndex: 7, element: 'Эфир', color: '#2dd4bf',
    shadow: 'Узкие границы мышления, страх большого мира, нетерпимость к инаковости.',
    gift: 'Глобальное мышление, свобода перемещений, синтез культур и больших систем.',
    vector: 'Мысли шире привычной комнаты: твоя задача уже переросла прежний формат.'
  },
  22: {
    name: 'Шут (Свободный Странник)',
    freqIndex: 7, element: 'Воздух', color: '#a855f7',
    shadow: 'Инфантилизм, бегство от обязательств, хаос без вектора и саморазрушение.',
    gift: 'Лёгкость духа, нулевая привязанность к догмам, смелость начинать игру с чистого листа.',
    vector: 'Сделай шаг в неизвестность с доверием, сохраняя ясность внутреннего наблюдателя.'
  }
};

export const HD_TYPES_DB = {
  'Манифестор': {
    strategy: 'Информировать перед действием',
    signature: 'Покой',
    notSelf: 'Гнев',
    shadow: 'Сопротивление мира из-за скрытых шагов или попытка втиснуться в чужой ритм.',
    gift: 'Сверхбыстрый запуск новых циклов, независимый импульс, способность открывать двери.',
    vector: 'Проговори намерение вслух, чтобы снять трение, и двигайся в своём темпе.'
  },
  'Генератор': {
    strategy: 'Откликаться на жизнь',
    signature: 'Удовлетворение',
    notSelf: 'Фрустрация',
    shadow: 'Действия «из ума» и чужих ожиданий, ведущие к истощению и тупику.',
    gift: 'Неиссякаемый мотор созидания, мастерство в любимом деле, магнит для правильных возможностей.',
    vector: 'Не выдумывай путь из головы — жди физического телесного «да» на конкретный сигнал.'
  },
  'Манифестирующий Генератор': {
    strategy: 'Откликаться и информировать',
    signature: 'Удовлетворение и Покой',
    notSelf: 'Фрустрация и Гнев',
    shadow: 'Перескакивание важных шагов, распыление на шум и нетерпение к более медленным людям.',
    gift: 'Квантовая скорость реализации, мультипотенциальность, способность находить короткий путь.',
    vector: 'Проверяй каждый импульс сакральным откликом, а перед рывком кратко информируй окружение.'
  },
  'Проектор': {
    strategy: 'Ждать приглашения и признания',
    signature: 'Успех',
    notSelf: 'Горечь',
    shadow: 'Непрошенные советы, попытка работать в ритме генераторов, истощение от доказательства ценности.',
    gift: 'Лазерное видение систем и людей, мудрое направление энергии без лишней траты сил.',
    vector: 'Береги энергию, углубляй своё мастерство и говори только туда, где тебя действительно слышат.'
  },
  'Рефлектор': {
    strategy: 'Ждать лунный цикл (28 дней)',
    signature: 'Восторг / Удивление',
    notSelf: 'Разочарование',
    shadow: 'Отождествление с чужими эмоциями и хаосом среды, поспешные решения под давлением.',
    gift: 'Чистое зеркало коллективного поля, тончайшая диагностика пространства и людей.',
    vector: 'Сначала выбери чистое окружение, а для больших решений дай себе целый лунный ритм.'
  }
};

export const HD_PROFILES_DB = {
  '1/3': 'Исследователь / Мученик — прочный фундамент через личные эксперименты и ошибки.',
  '1/4': 'Исследователь / Оппортунист — глубина знаний, которая расцветает через тёплую сеть связей.',
  '2/4': 'Отшельник / Оппортунист — природный талант, нуждающийся в тишине и зове своих людей.',
  '2/5': 'Отшельник / Еретик — естественный дар, на который мир проецирует роль спасителя.',
  '3/5': 'Мученик / Еретик — живой практик, превращающий хаос проб и ошибок в рабочие решения.',
  '3/6': 'Мученик / Ролевая Модель — путь от бурных опытов юности к зрелой мудрости наблюдателя.',
  '4/6': 'Оппортунист / Ролевая Модель — доверие, дружба и пример целостной жизни для окружения.',
  '4/1': 'Оппортунист / Исследователь — редкий мост между твёрдым знанием и устойчивыми союзами.',
  '5/1': 'Еретик / Исследователь — практик кризисов, опирающийся на проверенную глубину фактов.',
  '5/2': 'Еретик / Отшельник — притягательный лидер с острой потребностью в личной тишине.',
  '6/2': 'Ролевая Модель / Отшельник — мудрец на крыше, которого зовут, когда нужен живой ориентир.',
  '6/3': 'Ролевая Модель / Мученик — вечный исследователь жизни, сохраняющий честность через перемены.'
};

export const HD_CENTERS_DB = {
  Head: {
    name: 'Теменной (Голова)',
    motor: false,
    defined: 'Свой постоянный поток вопросов, идей и ментального давления вдохновлять.',
    undefined: 'Зеркало чужих мыслей: важно различать, какие вопросы действительно твои.'
  },
  Ajna: {
    name: 'Аджна (Ум)',
    motor: false,
    defined: 'Устойчивый способ анализа, концептуализации и обработки информации.',
    undefined: 'Гибкий разум, способный видеть множество перспектив без жёсткой привязки к догмам.'
  },
  Throat: {
    name: 'Горловой Центр',
    motor: false,
    defined: 'Последовательный голос и предсказуемый способ манифестации в мир.',
    undefined: 'Речь звучит особенно сильно, когда её приглашают; не торопись заполнять паузы.'
  },
  G: {
    name: 'Центр G (Самоидентичность)',
    motor: false,
    defined: 'Встроенный компас направления, любви и ощущения собственного «Я».',
    undefined: 'Чувствительность к качеству места: правильное пространство открывает правильных людей.'
  },
  Heart: {
    name: 'Сердечный (Эго / Воля)',
    motor: true,
    defined: 'Устойчивый ресурс воли, ценности и умения держать материальные обещания.',
    undefined: 'Не нужно никому ничего доказывать — твоя ценность безусловна и не требует надрыва.'
  },
  Sacral: {
    name: 'Сакральный Центр',
    motor: true,
    defined: 'Мощный генератор жизненной энергии, сексуальности и телесного отклика.',
    undefined: 'Энергия непостоянна: важно вовремя останавливаться и отдыхать до истощения.'
  },
  Spleen: {
    name: 'Селезёночный Центр',
    motor: false,
    defined: 'Постоянная интуиция безопасности, здоровья и мгновенного чутья «здесь и сейчас».',
    undefined: 'Чуткость к чужим страхам и здоровью среды; не держись за то, что уже небезопасно.'
  },
  SolarPlexus: {
    name: 'Солнечное Сплетение',
    motor: true,
    defined: 'Собственная эмоциональная волна: истина раскрывается не в моменте, а во времени.',
    undefined: 'Эмпатический усилитель чужих эмоций — проверяй, твоя ли это буря.'
  },
  Root: {
    name: 'Корневой Центр',
    motor: true,
    defined: 'Фиксированный ритм адреналина и способность работать под давлением.',
    undefined: 'Склонность торопиться, чтобы сбросить чужое напряжение. Дыши глубже.'
  }
};

// All 36 Authentic Human Design Channels: [gateA, gateB, name, centerA, centerB]
export const HD_CHANNELS = [
  [1, 8, 'Вдохновения', 'G', 'Throat'],
  [2, 14, 'Биения (Алхимии)', 'G', 'Sacral'],
  [3, 60, 'Мутации', 'Sacral', 'Root'],
  [4, 63, 'Логики', 'Ajna', 'Head'],
  [5, 15, 'Ритма', 'Sacral', 'G'],
  [6, 59, 'Спаривания (Интимности)', 'SolarPlexus', 'Sacral'],
  [7, 31, 'Альфы (Лидерства)', 'G', 'Throat'],
  [9, 52, 'Концентрации', 'Sacral', 'Root'],
  [10, 20, 'Пробуждения', 'G', 'Throat'],
  [10, 34, 'Исследования', 'G', 'Sacral'],
  [10, 57, 'Совершенной Формы', 'G', 'Spleen'],
  [11, 56, 'Любознательности', 'Ajna', 'Throat'],
  [12, 22, 'Открытости', 'Throat', 'SolarPlexus'],
  [13, 33, 'Блудного Сына (Свидетеля)', 'G', 'Throat'],
  [16, 48, 'Длины Волны (Таланта)', 'Throat', 'Spleen'],
  [17, 62, 'Принятия (Организации)', 'Ajna', 'Throat'],
  [18, 58, 'Суждения (Совершенства)', 'Spleen', 'Root'],
  [19, 49, 'Синтеза (Чувствительности)', 'Root', 'SolarPlexus'],
  [20, 34, 'Харизмы', 'Throat', 'Sacral'],
  [20, 57, 'Озарения (Ясности)', 'Throat', 'Spleen'],
  [21, 45, 'Денежной Линии', 'Heart', 'Throat'],
  [23, 43, 'Структурирования (Гения)', 'Throat', 'Ajna'],
  [24, 61, 'Осознанности', 'Ajna', 'Head'],
  [25, 51, 'Инициации', 'G', 'Heart'],
  [26, 44, 'Сдачи (Передатчика)', 'Heart', 'Spleen'],
  [27, 50, 'Сохранения (Заботы)', 'Sacral', 'Spleen'],
  [28, 38, 'Борьбы (Смысла)', 'Spleen', 'Root'],
  [29, 46, 'Открытия', 'Sacral', 'G'],
  [30, 41, 'Признания', 'SolarPlexus', 'Root'],
  [32, 54, 'Трансформации', 'Spleen', 'Root'],
  [34, 57, 'Силы (Архетипа)', 'Sacral', 'Spleen'],
  [35, 36, 'Мимолётности', 'Throat', 'SolarPlexus'],
  [37, 40, 'Сообщества', 'SolarPlexus', 'Heart'],
  [39, 55, 'Эмоций (Духа)', 'Root', 'SolarPlexus'],
  [42, 53, 'Созревания', 'Sacral', 'Root'],
  [47, 64, 'Абстракции', 'Ajna', 'Head']
];

// Authentic Rave Mandala sequence of 64 gates starting at 302.0° ecliptic longitude (2°00' Aquarius)
export const MANDALA_GATES = [
  41, 19, 13, 49, 30, 55, 37, 63, 22, 36, 25, 17, 21, 51, 42, 3,
  27, 24, 2, 23, 8, 20, 16, 35, 45, 12, 15, 52, 39, 53, 62, 56,
  31, 33, 7, 4, 29, 59, 40, 64, 47, 6, 46, 18, 48, 57, 32, 50,
  28, 44, 1, 43, 14, 34, 9, 5, 26, 11, 10, 58, 38, 54, 61, 60
];

// ---------------------------------------------------------------------------
// 3. CHAOS & ENTROPY ENGINE (LORENZ ATTRACTOR + NOISE + HASH SEED)
// ---------------------------------------------------------------------------

export function mixHash(str) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  h ^= h >>> 16;
  h = Math.imul(h, 0x85ebca6b) >>> 0;
  h ^= h >>> 13;
  h = Math.imul(h, 0xc2b2ae35) >>> 0;
  h ^= h >>> 16;
  return h >>> 0;
}

export class ChaosEngine {
  constructor() {
    this.x = 0.1;
    this.y = 0.0;
    this.z = 0.0;
    this.sigma = 10;
    this.rho = 28;
    this.beta = 8 / 3;

    this.pointerX = 0.5;
    this.pointerY = 0.5;
    this.velocity = 0;
    this.tiltAlpha = 0;
    this.tiltBeta = 0;
    this.tiltGamma = 0;
    this.micEnergy = 0;
    this.entropyLevel = 0.25;
    this.currentSeed = 0;
    this.currentHashHex = '00000000';
    this.trail = [];
    this.refreshSeed();
  }

  updatePointer(nx, ny, speed) {
    this.pointerX = Math.max(0, Math.min(1, nx));
    this.pointerY = Math.max(0, Math.min(1, ny));
    this.velocity = Math.min(100, this.velocity * 0.8 + speed * 0.35);
    this.entropyLevel = Math.min(1, 0.18 + (this.velocity / 100) * 0.55 + this.micEnergy * 0.35);
  }

  updateOrientation(alpha, beta, gamma) {
    this.tiltAlpha = alpha || 0;
    this.tiltBeta = beta || 0;
    this.tiltGamma = gamma || 0;
  }

  updateMicEnergy(energy) {
    this.micEnergy = Math.max(0, Math.min(1, energy));
  }

  stepLorenz(dt = 0.008) {
    const dx = this.sigma * (this.y - this.x);
    const dy = this.x * (this.rho - this.z) - this.y;
    const dz = this.x * this.y - this.beta * this.z;
    this.x += dx * dt;
    this.y += dy * dt;
    this.z += dz * dt;
    this.velocity *= 0.96;
    this.entropyLevel = Math.max(0.12, Math.min(1,
      0.16 +
      Math.min(0.55, this.velocity * 0.015) +
      this.micEnergy * 0.3 +
      (Math.abs(Math.sin(this.x * 0.15)) * 0.14)
    ));
    this.trail.push({ x: this.x, y: this.y, z: this.z });
    if (this.trail.length > 260) this.trail.shift();
    return { x: this.x, y: this.y, z: this.z };
  }

  refreshSeed(extra = '') {
    const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
    const raw = [
      Date.now(),
      now.toFixed(4),
      this.pointerX.toFixed(5),
      this.pointerY.toFixed(5),
      this.velocity.toFixed(3),
      this.tiltAlpha.toFixed(2),
      this.tiltBeta.toFixed(2),
      this.tiltGamma.toFixed(2),
      this.micEnergy.toFixed(4),
      this.x.toFixed(4),
      this.y.toFixed(4),
      this.z.toFixed(4),
      extra
    ].join('|');
    this.currentSeed = mixHash(raw);
    this.currentHashHex = this.currentSeed.toString(16).toUpperCase().padStart(8, '0');
    return { seed: this.currentSeed, hex: this.currentHashHex, entropy: this.entropyLevel };
  }

  // Smooth deterministic pseudo-noise for organic 3D vertex turbulence
  valueNoise3(x, y, z) {
    const s = Math.sin(x * 12.9898 + y * 78.233 + z * 37.719) * 43758.5453;
    return (s - Math.floor(s)) * 2 - 1;
  }

  randomUnit(salt = 0) {
    const h = mixHash(`${this.currentSeed}:${salt}:${Date.now() % 9973}`);
    return h / 4294967295;
  }
}

// ---------------------------------------------------------------------------
// 4. NUMEROLOGY, PSYCHOMATRIX & DESTINY MATRIX
// ---------------------------------------------------------------------------

export function reduceMaster(num, keepMasters = true) {
  let n = Math.abs(Math.trunc(num));
  while (n > 9) {
    if (keepMasters && (n === 11 || n === 22 || n === 33)) return n;
    n = String(n).split('').reduce((acc, d) => acc + Number(d), 0);
  }
  return n;
}

export function reduceArcana(num) {
  let n = Math.abs(Math.trunc(num));
  if (n === 0) return 22;
  while (n > 22) {
    n = String(n).split('').reduce((acc, d) => acc + Number(d), 0);
  }
  return n === 0 ? 22 : n;
}

export function sumDigits(str) {
  return String(str).replace(/\D/g, '').split('').reduce((a, b) => a + Number(b), 0);
}

export function parseBirthDate(dateStr) {
  const parts = (dateStr || '1990-01-01').split('-').map(Number);
  const year = parts[0] || 1990;
  const month = parts[1] || 1;
  const day = parts[2] || 1;
  return { year, month, day };
}

export function detectResonantCodes(inputStr) {
  const clean = String(inputStr).replace(/[^0-9]/g, '');
  const found = [];
  for (const [code, desc] of Object.entries(RESONANT_CODES)) {
    if (clean.includes(code)) found.push({ code, desc });
  }
  if (clean.length === 4 && clean[0] === clean[3] && clean[1] === clean[2] && !found.some(f => f.code === clean)) {
    found.push({ code: clean, desc: `Зеркальный код ${clean}: момент симметрии между внутренним намерением и внешним отражением.` });
  }
  return found;
}

export function calculateNumerology(fullName, birthDateStr) {
  const { year, month, day } = parseBirthDate(birthDateStr);
  const rawDateStr = `${String(day).padStart(2,'0')}${String(month).padStart(2,'0')}${year}`;
  const lpSum = sumDigits(rawDateStr);
  const lifePath = reduceMaster(lpSum, true);

  const upperName = (fullName || 'AETHER').toUpperCase();
  let destinySum = 0;
  let soulSum = 0;
  let personalitySum = 0;

  for (const ch of upperName) {
    const val = LETTER_MAP[ch];
    if (!val) continue;
    destinySum += val;
    if (VOWELS.has(ch)) soulSum += val;
    else personalitySum += val;
  }

  const destiny = reduceMaster(destinySum || lifePath, true);
  const soul = reduceMaster(soulSum || day, true);
  const personality = reduceMaster(personalitySum || month, true);

  const resonantCodes = detectResonantCodes(`${day}${month}${year}${rawDateStr}`);
  const matrix = calculatePsychomatrix(day, month, year);
  const destinyMatrix = calculateDestinyMatrix(day, month, year);
  const cycles = calculatePersonalCycles(day, month, new Date());

  return {
    lifePath,
    destiny,
    soul,
    personality,
    resonantCodes,
    psychomatrix: matrix,
    destinyMatrix,
    cycles
  };
}

export function calculatePsychomatrix(day, month, year) {
  const dateDigits = `${day}${month}${year}`.split('').map(Number);
  const n1 = dateDigits.reduce((a, b) => a + b, 0);
  const n2 = String(n1).split('').reduce((a, b) => a + Number(b), 0);
  const firstNonZero = Number(String(day)[0]) || 1;
  const n3 = Math.abs(n1 - 2 * firstNonZero);
  const n4 = String(n3).split('').reduce((a, b) => a + Number(b), 0);

  const allDigits = [...dateDigits, ...`${n1}${n2}${n3}${n4}`.split('').map(Number)].filter(d => d >= 1 && d <= 9);
  const counts = { 1:0, 2:0, 3:0, 4:0, 5:0, 6:0, 7:0, 8:0, 9:0 };
  for (const d of allDigits) counts[d]++;

  const labels = {
    1: 'Характер / Воля',
    2: 'Энергия / Биополе',
    3: 'Интерес / Поток',
    4: 'Здоровье / Форма',
    5: 'Логика / Интуиция',
    6: 'Труд / Материя',
    7: 'Удача / Сигнал',
    8: 'Долг / Ответств.',
    9: 'Память / Смысл'
  };

  const rows = [
    { name: 'Цель (1-4-7)', value: counts[1] + counts[4] + counts[7] },
    { name: 'Семья (2-5-8)', value: counts[2] + counts[5] + counts[8] },
    { name: 'Привычки (3-6-9)', value: counts[3] + counts[6] + counts[9] }
  ];
  const cols = [
    { name: 'Самооценка (1-2-3)', value: counts[1] + counts[2] + counts[3] },
    { name: 'Финансы (4-5-6)', value: counts[4] + counts[5] + counts[6] },
    { name: 'Талант (7-8-9)', value: counts[7] + counts[8] + counts[9] }
  ];
  const diagonals = [
    { name: 'Духовность (1-5-9)', value: counts[1] + counts[5] + counts[9] },
    { name: 'Темперамент (3-5-7)', value: counts[3] + counts[5] + counts[7] }
  ];

  // Determine dominant sector
  let dominantDigit = 1;
  let maxCount = -1;
  for (let d = 1; d <= 9; d++) {
    if (counts[d] > maxCount) {
      maxCount = counts[d];
      dominantDigit = d;
    }
  }

  return {
    workingNumbers: [n1, n2, n3, n4],
    counts,
    labels,
    rows,
    cols,
    diagonals,
    dominantDigit
  };
}

export function calculateDestinyMatrix(day, month, year) {
  // Outer corners (Personal Square): A(left=day), B(top=month), C(right=year), D(bottom=A+B+C)
  const A = reduceArcana(day);
  const B = reduceArcana(month);
  const C = reduceArcana(sumDigits(year));
  const D = reduceArcana(A + B + C);
  // Center (Comfort Zone)
  const E = reduceArcana(A + B + C + D);

  // Ancestral Square (diagonals)
  const F = reduceArcana(A + B); // Top-left
  const G = reduceArcana(B + C); // Top-right
  const H = reduceArcana(C + D); // Bottom-right
  const I = reduceArcana(D + A); // Bottom-left

  // Inner channel entry points
  const A1 = reduceArcana(A + E);
  const B1 = reduceArcana(B + E);
  const C1 = reduceArcana(C + E);
  const D1 = reduceArcana(D + E);

  // Karmic Tail (bottom axis: D2 - D1 - D)
  const D2 = reduceArcana(D + D1);
  const karmicTail = [D2, D1, D];

  // Money & Relationship Bridge
  const balance = reduceArcana(C1 + D1);
  const relationship = reduceArcana(D1 + balance);
  const money = reduceArcana(C1 + balance);

  return {
    nodes: { A, B, C, D, E, F, G, H, I, A1, B1, C1, D1, D2, balance, relationship, money },
    comfortZone: E,
    karmicTail,
    relationshipLine: [D1, relationship, balance],
    moneyLine: [balance, money, C1]
  };
}

export function calculatePersonalCycles(day, month, refDate = new Date()) {
  const cy = refDate.getFullYear();
  const cm = refDate.getMonth() + 1;
  const cd = refDate.getDate();

  const personalYear = reduceMaster(reduceArcana(day) + reduceArcana(month) + sumDigits(cy), false);
  const personalMonth = reduceMaster(personalYear + cm, false);
  const personalDay = reduceMaster(personalMonth + cd, false);

  return { personalYear, personalMonth, personalDay, refDate: refDate.toISOString().slice(0, 10) };
}

// ---------------------------------------------------------------------------
// 5. HUMAN DESIGN ASTRONOMICAL ENGINE (REAL SOLAR ARC -88°)
// ---------------------------------------------------------------------------

function toJulianDay(date) {
  return date.getTime() / 86400000 + 2440587.5;
}

function norm360(deg) {
  let d = deg % 360;
  return d < 0 ? d + 360 : d;
}

// Meeus-based solar ecliptic longitude (accuracy ~0.01 deg)
function getSunLongitude(jd) {
  const T = (jd - 2451545.0) / 36525.0;
  const L0 = norm360(280.46646 + 36000.76983 * T + 0.0003032 * T * T);
  const M = norm360(357.52911 + 35999.05029 * T - 0.0001537 * T * T);
  const Mrad = M * Math.PI / 180;
  const C = (1.914602 - 0.004817 * T - 0.000014 * T * T) * Math.sin(Mrad)
          + (0.019993 - 0.000101 * T) * Math.sin(2 * Mrad)
          + 0.000289 * Math.sin(3 * Mrad);
  return norm360(L0 + C);
}

// Approximate ecliptic longitudes for other bodies (for authentic full-chart channel diversity)
function getPlanetLongitudes(jd) {
  const T = (jd - 2451545.0) / 36525.0;
  const sun = getSunLongitude(jd);
  const earth = norm360(sun + 180);
  const moon = norm360(218.3164 + 481267.8812 * T + 6.2886 * Math.sin(norm360(134.963 + 477198.867 * T) * Math.PI / 180));
  const node = norm360(125.04452 - 1934.136261 * T);
  const southNode = norm360(node + 180);
  const mercury = norm360(sun + 22.8 * Math.sin((252.2509 + 149472.6746 * T - sun) * Math.PI / 180));
  const venus = norm360(sun + 46.2 * Math.sin((181.9798 + 58517.8157 * T - sun) * Math.PI / 180));
  const mars = norm360(355.433 + 19140.2993 * T + 10.69 * Math.sin((19.373 + 19139.485 * T) * Math.PI / 180));
  const jupiter = norm360(34.3515 + 3034.9057 * T + 5.55 * Math.sin((20.02 + 3034.696 * T) * Math.PI / 180));
  const saturn = norm360(50.0774 + 1222.1138 * T + 6.40 * Math.sin((317.02 + 1221.551 * T) * Math.PI / 180));
  const uranus = norm360(314.055 + 428.4669 * T);
  const neptune = norm360(304.348 + 218.4862 * T);
  const pluto = norm360(238.929 + 145.1781 * T);
  return {
    Sun: sun, Earth: earth, Moon: moon, NorthNode: node, SouthNode: southNode,
    Mercury: mercury, Venus: venus, Mars: mars, Jupiter: jupiter,
    Saturn: saturn, Uranus: uranus, Neptune: neptune, Pluto: pluto
  };
}

// Find exact Julian Day where Sun is -88 degrees prior to birth Sun longitude
function findDesignJulianDay(birthJd) {
  const birthSun = getSunLongitude(birthJd);
  const target = norm360(birthSun - 88.0);
  let jd = birthJd - 88.7;
  for (let i = 0; i < 12; i++) {
    const cur = getSunLongitude(jd);
    let diff = target - cur;
    if (diff > 180) diff -= 360;
    if (diff < -180) diff += 360;
    jd += diff / 0.985647;
    if (Math.abs(diff) < 0.0005) break;
  }
  return jd;
}

export function longitudeToGateLine(deg) {
  // Mandala begins at 302.0° (2° Aquarius = Gate 41)
  const offset = norm360(deg - 302.0);
  const gateSize = 360 / 64; // 5.625°
  const gateIndex = Math.floor(offset / gateSize);
  const withinGate = offset - gateIndex * gateSize;
  const line = Math.floor(withinGate / (gateSize / 6)) + 1;
  return {
    gate: MANDALA_GATES[gateIndex % 64],
    line: Math.min(6, Math.max(1, line)),
    deg: Number(deg.toFixed(2))
  };
}

export function calculateHumanDesign(birthDateStr, birthTimeStr = '12:00', tzOffsetHours = 2) {
  const { year, month, day } = parseBirthDate(birthDateStr);
  const [hh, mm] = (birthTimeStr || '12:00').split(':').map(n => Number(n) || 0);
  const utcMs = Date.UTC(year, month - 1, day, hh, mm) - tzOffsetHours * 3600 * 1000;
  const birthDate = new Date(utcMs);
  const pJd = toJulianDay(birthDate);
  const dJd = findDesignJulianDay(pJd);

  const pLongs = getPlanetLongitudes(pJd);
  const dLongs = getPlanetLongitudes(dJd);

  const personality = {};
  const design = {};
  const activeGates = new Set();

  for (const body of Object.keys(pLongs)) {
    personality[body] = longitudeToGateLine(pLongs[body]);
    design[body] = longitudeToGateLine(dLongs[body]);
    activeGates.add(personality[body].gate);
    activeGates.add(design[body].gate);
  }

  // Active channels & defined centers
  const definedCenters = new Set();
  const activeChannels = [];
  const adj = {};
  const addEdge = (a, b) => {
    if (!adj[a]) adj[a] = new Set();
    if (!adj[b]) adj[b] = new Set();
    adj[a].add(b);
    adj[b].add(a);
  };

  for (const [gA, gB, name, cA, cB] of HD_CHANNELS) {
    if (activeGates.has(gA) && activeGates.has(gB)) {
      activeChannels.push({ gates: [gA, gB], label: `${gA}-${gB}`, name, centers: [cA, cB] });
      definedCenters.add(cA);
      definedCenters.add(cB);
      addEdge(cA, cB);
    }
  }

  // BFS check if any motor center reaches Throat
  const isConnected = (start, target) => {
    if (!adj[start]) return false;
    const visited = new Set([start]);
    const q = [start];
    while (q.length) {
      const cur = q.shift();
      if (cur === target) return true;
      for (const nxt of adj[cur] || []) {
        if (!visited.has(nxt)) {
          visited.add(nxt);
          q.push(nxt);
        }
      }
    }
    return false;
  };

  const hasSacral = definedCenters.has('Sacral');
  const motors = ['Sacral', 'Heart', 'SolarPlexus', 'Root'];
  const motorToThroat = motors.some(m => definedCenters.has(m) && isConnected(m, 'Throat'));

  let type = 'Рефлектор';
  if (definedCenters.size === 0) {
    type = 'Рефлектор';
  } else if (hasSacral) {
    type = motorToThroat ? 'Манифестирующий Генератор' : 'Генератор';
  } else if (motorToThroat) {
    type = 'Манифестор';
  } else {
    type = 'Проектор';
  }

  let authority = 'Лунный (28 дней)';
  if (definedCenters.has('SolarPlexus')) authority = 'Эмоциональный (Волна)';
  else if (hasSacral) authority = 'Сакральный (Отклик)';
  else if (definedCenters.has('Spleen')) authority = 'Селезёночный (Инстинкт)';
  else if (definedCenters.has('Heart') && type !== 'Рефлектор') authority = 'Эго (Воля)';
  else if (definedCenters.has('G')) authority = 'Самопроецируемый (Голос G)';
  else if (definedCenters.has('Ajna') || definedCenters.has('Head')) authority = 'Ментальный (Внешний диалог)';

  const profile = `${personality.Sun.line}/${design.Sun.line}`;
  const cross = `${personality.Sun.gate}/${personality.Earth.gate} | ${design.Sun.gate}/${design.Earth.gate}`;

  return {
    type,
    authority,
    profile,
    profileDesc: HD_PROFILES_DB[profile] || 'Индивидуальная траектория гармонии линий.',
    incarnationCross: cross,
    strategy: HD_TYPES_DB[type].strategy,
    signature: HD_TYPES_DB[type].signature,
    notSelf: HD_TYPES_DB[type].notSelf,
    definedCenters: Array.from(definedCenters),
    allCenters: Object.keys(HD_CENTERS_DB),
    activeGates: Array.from(activeGates).sort((a, b) => a - b),
    activeChannels,
    personality,
    design
  };
}

// ---------------------------------------------------------------------------
// 6. QUANTUM SYNTHESIS & MIRROR OF REALITY ORACLE
// ---------------------------------------------------------------------------

export function mapToSolfeggio(value) {
  const idx = Math.abs(Math.trunc(value)) % SOLFEGGIO_SCALE.length;
  return SOLFEGGIO_SCALE[idx];
}

export function synthesizeQuantumProfile(userInput, chaosEngine) {
  const numerology = calculateNumerology(userInput.name, userInput.birthDate);
  const hd = calculateHumanDesign(userInput.birthDate, userInput.birthTime, userInput.tzOffset ?? 2);
  const comfort = numerology.destinyMatrix.comfortZone;
  const comfortArcana = ARCANA_DB[comfort] || ARCANA_DB[10];
  const hdMeta = HD_TYPES_DB[hd.type];
  const entropyState = chaosEngine.refreshSeed(`${userInput.name}:${userInput.birthDate}`);

  // Cross-synthesis dominant frequency
  const freqSeed = (numerology.lifePath + comfort + numerology.psychomatrix.dominantDigit + hd.personality.Sun.gate) % SOLFEGGIO_SCALE.length;
  const dominantFreq = SOLFEGGIO_SCALE[freqSeed];

  // Quantum Code (compact signature)
  const lpLabel = String(numerology.lifePath).padStart(2, '0');
  const arcLabel = String(comfort).padStart(2, '0');
  const typeLetter = hd.type === 'Манифестирующий Генератор' ? 'MG' :
                     hd.type === 'Генератор' ? 'G' :
                     hd.type === 'Проектор' ? 'P' :
                     hd.type === 'Манифестор' ? 'M' : 'R';
  const quantumCode = `${typeLetter}-${lpLabel}.${arcLabel}-${hd.profile.replace('/', '')} · ${entropyState.hex.slice(0, 4)}`;

  // 3 Synthesis Layers (zero fluff)
  const layers = {
    shadow: `${hdMeta.shadow} Через Аркан ${comfort} (${comfortArcana.name}) это усиливается как: ${comfortArcana.shadow}`,
    gift: `${hdMeta.gift} В опоре на Число Жизненного Пути ${numerology.lifePath} и ${comfort} Аркан: ${comfortArcana.gift}`,
    vector: `Стратегия «${hd.strategy}» + частота ${dominantFreq.hz} Гц (${dominantFreq.element}). ${comfortArcana.vector}`
  };

  // Daily calibration
  const dayCycle = numerology.cycles.personalDay;
  const dayArcana = ARCANA_DB[reduceArcana(dayCycle + comfort)] || ARCANA_DB[1];
  const dailyPractice = {
    focus: `${dayArcana.name} (Личный день ${dayCycle})`,
    hz: mapToSolfeggio(dayCycle + entropyState.seed).hz,
    duration: `${3 + (dayCycle % 5)} мин`,
    instruction: `Включи ${dominantFreq.hz} Гц, закрой глаза и удерживай внимание на дыхании. ${dayArcana.vector} Наблюдай, какой образ придёт первым без оценки ума.`
  };

  return {
    user: userInput,
    numerology,
    hd,
    comfortArcana,
    dominantFreq,
    entropyState,
    quantumCode,
    layers,
    dailyPractice
  };
}

export function decodeMirrorSign(inputText, profile, chaosEngine) {
  const clean = (inputText || '').trim();
  if (!clean) return null;

  const digitsOnly = clean.replace(/\D/g, '');
  const numericVal = digitsOnly
    ? digitsOnly.split('').reduce((a, b) => a + Number(b), 0)
    : clean.toUpperCase().split('').reduce((a, ch) => a + (LETTER_MAP[ch] || 0), 0);

  const entropy = chaosEngine.refreshSeed(clean);
  const resonant = detectResonantCodes(clean);
  const signArcanaNum = reduceArcana(numericVal + (entropy.seed % 22));
  const arcana = ARCANA_DB[signArcanaNum];
  const freq = mapToSolfeggio(numericVal + profile.numerology.lifePath);

  const resonancePct = Math.round(52 + ((mixHash(`${clean}:${profile.quantumCode}:${entropy.seed}`) % 47)));

  return {
    query: clean,
    vibration: reduceMaster(numericVal || 9, true),
    arcanaNum: signArcanaNum,
    arcanaName: arcana.name,
    freq,
    resonancePct,
    resonantCodes: resonant,
    seedHex: entropy.hex,
    layers: {
      shadow: arcana.shadow,
      gift: arcana.gift,
      vector: resonant.length
        ? `${resonant[0].desc} ${arcana.vector}`
        : `Через твой профиль ${profile.hd.type} (${profile.hd.profile}): ${arcana.vector}`
    }
  };
}

// ---------------------------------------------------------------------------
// 7. INTUITION LOOP (PERSISTED CALIBRATION)
// ---------------------------------------------------------------------------

export const QUANTUM_SYMBOLS = [
  { id: 'spiral', glyph: '◈', name: 'Спираль Порядка', polarity: 'order', color: '#d4af37', meaning: 'Структура, ясность, вызревание формы.' },
  { id: 'wave', glyph: '∿', name: 'Волна Хаоса', polarity: 'chaos', color: '#10b981', meaning: 'Спонтанный сдвиг, открытый канал момента.' },
  { id: 'gate', glyph: '△', name: 'Портал Импульса', polarity: 'order', color: '#6366f1', meaning: 'Решительное действие, новый цикл.' },
  { id: 'void', glyph: '◎', name: 'Око Пустоты', polarity: 'chaos', color: '#a855f7', meaning: 'Тишина, наблюдение, скрытый знак.' }
];

const STORAGE_KEY_INTUITION = 'aether_intuition_stats_v1';

export function loadIntuitionStats() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_INTUITION);
    if (raw) return JSON.parse(raw);
  } catch (e) { /* sandbox safe */ }
  return { total: 0, symbolHits: 0, polarityHits: 0, streak: 0, bestStreak: 0, history: [] };
}

export function saveIntuitionStats(stats) {
  try {
    localStorage.setItem(STORAGE_KEY_INTUITION, JSON.stringify(stats));
  } catch (e) { /* sandbox safe */ }
}

export function evaluateIntuitionRound(choiceId, choicePolarity, premonitionText, chaosEngine) {
  const entropy = chaosEngine.refreshSeed(`${choiceId}:${premonitionText}`);
  const targetIdx = entropy.seed % QUANTUM_SYMBOLS.length;
  const target = QUANTUM_SYMBOLS[targetIdx];

  const symbolHit = choiceId === target.id;
  const polarityHit = choicePolarity === target.polarity;

  const stats = loadIntuitionStats();
  stats.total += 1;
  if (symbolHit) stats.symbolHits += 1;
  if (polarityHit) stats.polarityHits += 1;
  if (symbolHit || polarityHit) {
    stats.streak += 1;
    if (stats.streak > stats.bestStreak) stats.bestStreak = stats.streak;
  } else {
    stats.streak = 0;
  }

  const entry = {
    ts: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    choiceId,
    targetId: target.id,
    symbolHit,
    polarityHit,
    entropyHex: entropy.hex.slice(0, 4),
    note: (premonitionText || '').slice(0, 60)
  };
  stats.history.unshift(entry);
  if (stats.history.length > 20) stats.history.pop();
  saveIntuitionStats(stats);

  const resonanceIndex = stats.total === 0
    ? 0
    : Math.round(((stats.symbolHits * 1.6 + stats.polarityHits * 0.7) / (stats.total * 1.6)) * 100);

  return {
    target,
    symbolHit,
    polarityHit,
    entropy,
    resonanceIndex: Math.min(100, resonanceIndex),
    stats
  };
}
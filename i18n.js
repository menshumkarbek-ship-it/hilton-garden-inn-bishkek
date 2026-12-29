// Languages: the page is written in English; other languages are looked up here by the English text.
const TRANSLATIONS = {
  ru: {
    'Skip to content': 'Перейти к содержанию',
    'Open navigation': 'Открыть меню',
    'Close navigation': 'Закрыть меню',
    'Rooms': 'Номера',
    'Dining': 'Ресторан',
    'Meetings & events': 'Мероприятия',
    'Amenities': 'Удобства',
    'Location': 'Адрес',
    'Explore': 'Окрестности',
    'Restaurant menu': 'Меню ресторана',
    'View the menu': 'Открыть меню',
    'Our menu': 'Наше меню',
    'Scan the code with your phone to see every dish with photos and prices.': 'Наведите камеру телефона на код, чтобы увидеть все блюда с фото и ценами.',
    'Back to the hotel website': 'На сайт отеля',
    'som': 'сом',
    'WELCOME TO': 'ДОБРО ПОЖАЛОВАТЬ В',
    'A perfect stay in the heart of Bishkek, with breathtaking mountain views.': 'Идеальный отдых в самом сердце Бишкека с захватывающим видом на горы.',
    'Scroll to explore': 'Листайте вниз',
    'STAY IN COMFORT': 'КОМФОРТНОЕ ПРОЖИВАНИЕ',
    'Modern Rooms': 'Современные номера',
    'Relax in our stylish and comfortable rooms, designed for both business and leisure travelers.': 'Отдыхайте в стильных и удобных номерах, созданных для деловых поездок и отпуска.',
    'Explore rooms': 'Смотреть номера',
    'Spacious rooms': 'Просторные номера',
    'Free Wi-Fi': 'Бесплатный Wi-Fi',
    'Fitness center': 'Фитнес-центр',
    'Free parking': 'Бесплатная парковка',
    'Together&Co restaurant': 'Ресторан Together&Co',
    'Meeting rooms and event space': 'Залы для встреч и мероприятий',
    'Prime location in Bishkek': 'Удобное расположение в Бишкеке',
    'Stunning mountain views': 'Великолепный вид на горы',
    'A WELCOMING ADDRESS': 'ГОСТЕПРИИМНЫЙ АДРЕС',
    'Feel at ease.': 'Чувствуйте себя',
    'Feel connected.': 'как дома.',
    'Set on Isa Akhunbaev Street, Hilton Garden Inn Bishkek Akhunbaeva offers a comfortable base for discovering the city or getting down to business.': 'Отель Hilton Garden Inn Bishkek Akhunbaeva расположен на улице Исы Ахунбаева. Отсюда удобно знакомиться с городом и ездить на деловые встречи.',
    'Enjoy convenient access to Bishkek’s main routes, thoughtful amenities and the hospitality you need to make the most of your stay.': 'Вас ждут удобный выезд на главные улицы Бишкека, продуманные удобства и искреннее гостеприимство.',
    'Discover the hotel': 'Подробнее об отеле',
    'YOUR STAY, YOUR WAY': 'ОТДЫХ ПО-ВАШЕМУ',
    'Comfort for': 'Комфорт',
    'every kind of trip.': 'в любой поездке.',
    'Whether you are visiting for work or taking time to explore Bishkek, find the essentials for a relaxed and convenient stay.': 'Приезжаете ли вы по работе или хотите познакомиться с Бишкеком, здесь есть всё необходимое для спокойного и удобного проживания.',
    'REST & RECHARGE': 'ОТДЫХ И ВОССТАНОВЛЕНИЕ',
    'Room to unwind.': 'Место для отдыха.',
    'View room options': 'Все варианты номеров',
    'King Guest Room': 'Номер с кроватью King',
    'One king bed, a work desk and a window seat.': 'Кровать King, рабочий стол и диван у окна.',
    'Twin Guest Room': 'Номер Twin',
    'Two beds, a sofa corner and a work desk.': 'Две кровати, уголок с диваном и рабочий стол.',
    'King Deluxe Room': 'Номер Делюкс King',
    'A king bed and a wall of tall windows over the city.': 'Кровать King и высокие окна с видом на город.',
    'Twin Deluxe Room': 'Номер Делюкс Twin',
    'Two beds, extra space and wide city views.': 'Две кровати, больше пространства и широкий вид на город.',
    'King Accessible Room': 'Доступный номер King',
    'A spacious king room with an accessible bathroom.': 'Просторный номер с ванной комнатой для гостей с ограниченными возможностями.',
    'Connecting Rooms': 'Смежные номера',
    'Two rooms joined by an inner door, for families and groups.': 'Два номера с внутренней дверью для семей и компаний.',
    'guest rooms in total': 'номеров в отеле',
    'THE LITTLE EXTRAS': 'ПРИЯТНЫЕ МЕЛОЧИ',
    'Made for a smoother stay.': 'Всё для удобства гостей.',
    'The essentials, thoughtfully covered.': 'Мы позаботились о главном.',
    'Complimentary Wi-Fi': 'Бесплатный Wi-Fi',
    'Stay connected in your room and around the hotel.': 'Оставайтесь на связи в номере и по всему отелю.',
    'Make time for your routine while you travel.': 'Не пропускайте тренировки в поездке.',
    'Complimentary self-parking for hotel guests.': 'Бесплатная самостоятельная парковка для гостей отеля.',
    'Digital Key': 'Цифровой ключ',
    'Enjoy the convenience of Hilton digital services.': 'Пользуйтесь цифровыми услугами Hilton.',
    'Reception and bar': 'Стойка регистрации и бар',
    'In-room coffee and tea': 'Кофе и чай в номере',
    "Amenities shown are based on the hotel's published Hilton information. Availability and terms may apply.": 'Список удобств основан на информации об отеле, опубликованной Hilton. Наличие и условия могут меняться.',
    'FOOD & DRINK': 'ЕДА И НАПИТКИ',
    'A good meal': 'Вкусная еда',
    'brings us together.': 'объединяет нас.',
    'Discover Together&Co, the hotel’s on-site restaurant, serving local and international cuisine in a welcoming setting for meals, business lunches and networking dinners.': 'Together&Co — ресторан отеля с местной и международной кухней. Уютное место для обедов, бизнес-ланчей и деловых ужинов.',
    'MEETINGS & EVENTS': 'ВСТРЕЧИ И МЕРОПРИЯТИЯ',
    'Bring people': 'Собирайтесь',
    'together.': 'вместе.',
    'Two conference halls, Archa and Burana, for meetings, training, presentations and celebrations. Book one hall, or open the dividing wall and use both as one space.': 'Два конференц-зала, «Арча» и «Бурана», для встреч, тренингов, презентаций и торжеств. Можно выбрать один зал или открыть перегородку и объединить оба.',
    'CONFERENCE HALLS': 'КОНФЕРЕНЦ-ЗАЛА',
    'Conference halls': 'Конференц-залы',
    'Email us about an event': 'Написать о мероприятии',
    'Archa': 'Арча',
    '75 m², up to 52 guests. Natural light from windows along one side.': '75 м², до 52 гостей. Естественный свет: окна вдоль одной стороны.',
    'Burana': 'Бурана',
    '127 m², up to 88 guests. Our larger hall for conferences and banquets.': '127 м², до 88 гостей. Большой зал для конференций и банкетов.',
    'Archa + Burana': 'Арча + Бурана',
    '202 m², up to 140 guests. The dividing wall opens to create one large space.': '202 м², до 140 гостей. Перегородка открывается, и получается одно большое пространство.',
    'Hall sizes and capacity': 'Размеры и вместимость залов',
    'Both halls': 'Оба зала',
    'Area, m²': 'Площадь, м²',
    'Dimensions, m': 'Размеры, м',
    '13.38 × 5.68': '13,38 × 5,68',
    '12.15 × 11.38': '12,15 × 11,38',
    '17.95 × 13.38': '17,95 × 13,38',
    'Reception, guests': 'Фуршет, гостей',
    'Theatre, guests': 'Театр, гостей',
    'Banquet, guests': 'Банкет, гостей',
    'Classroom, guests': 'Класс, гостей',
    'Conference, guests': 'Переговоры, гостей',
    'U-shape, guests': 'П-образно, гостей',
    'm²': 'м²',
    'TOTAL EVENT SPACE': 'ОБЩАЯ ПЛОЩАДЬ',
    'FIND YOUR WAY': 'КАК НАС НАЙТИ',
    'Well placed': 'Удобно расположен',
    'in Bishkek.': 'в Бишкеке.',
    'Find us at 171, Isa Akhunbaev Street, Bishkek, 720020, Kyrgyzstan.': 'Наш адрес: ул. Исы Ахунбаева, 171, Бишкек, 720020, Кыргызстан.',
    '171, Isa Akhunbaev Street, Bishkek, 720020, Kyrgyzstan': 'ул. Исы Ахунбаева, 171, Бишкек, 720020, Кыргызстан',
    'CHECK-IN': 'ЗАЕЗД',
    'CHECK-OUT': 'ВЫЕЗД',
    '3:00 PM': '15:00',
    '12:00 PM': '12:00',
    'Get directions': 'Проложить маршрут',
    'BEYOND THE HOTEL': 'ЗА ПРЕДЕЛАМИ ОТЕЛЯ',
    'Explore Kyrgyzstan.': 'Откройте Кыргызстан.',
    'The city': 'Город',
    'Mountains line the horizon beyond the rooftops.': 'Горы на горизонте за крышами домов.',
    'The mountains': 'Горы',
    'Forested slopes and snowy peaks.': 'Лесистые склоны и снежные вершины.',
    'The open country': 'Просторы',
    'Wide pastures where horses graze.': 'Широкие пастбища, где пасутся лошади.',
    'YOUR BISHKEK STAY STARTS HERE': 'ВАШ ОТДЫХ В БИШКЕКЕ НАЧИНАЕТСЯ ЗДЕСЬ',
    'We look forward': 'Мы будем рады',
    'to welcoming you.': 'видеть вас.',
    'Call the hotel': 'Позвонить в отель',
    'Back to top ↑': 'Наверх ↑',
    'Independent concept website · Subject to brand approval': 'Независимый концепт сайта · Требует одобрения бренда'
  }
};

let currentLang = 'en';
const translate = text => (TRANSLATIONS[currentLang] || {})[text] || text;

// Remember each piece of English text once, so switching back is exact.
const textItems = [];
const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, node =>
  node.parentElement.closest('script,style,.lang-switch') || !node.data.trim() ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT);
while (walker.nextNode()) {
  const [, before, core, after] = walker.currentNode.data.match(/^(\s*)([\s\S]*?)(\s*)$/);
  textItems.push({ node: walker.currentNode, before, core: core.replace(/\s+/g, ' '), after });
}

const setLanguage = lang => {
  currentLang = TRANSLATIONS[lang] ? lang : 'en';
  document.documentElement.lang = currentLang;
  textItems.forEach(item => { item.node.data = item.before + translate(item.core) + item.after; });
  document.querySelectorAll('.lang-switch button').forEach(button =>
    button.setAttribute('aria-pressed', String(button.dataset.lang === currentLang)));
};

const savedLang = () => { try { return localStorage.getItem('lang'); } catch { return null; } };
document.querySelectorAll('.lang-switch button').forEach(button => button.addEventListener('click', () => {
  setLanguage(button.dataset.lang);
  try { localStorage.setItem('lang', currentLang); } catch { /* private browsing */ }
}));

// The menu page (opened from the QR code) starts in Russian on Russian and Kyrgyz phones.
const phoneLang = () => 'autoLang' in document.documentElement.dataset && /^(ru|ky)/.test(navigator.language) ? 'ru' : 'en';

// A link ending in ?lang=ru opens the Russian version directly.
setLanguage(new URLSearchParams(location.search).get('lang') || savedLang() || phoneLang());

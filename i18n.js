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
    'Book a room': 'Забронировать',
    'WELCOME TO': 'ДОБРО ПОЖАЛОВАТЬ В',
    'A perfect stay in the heart of Bishkek, with breathtaking mountain views.': 'Идеальный отдых в самом сердце Бишкека с захватывающим видом на горы.',
    'Check in': 'Заезд',
    'Check out': 'Выезд',
    'Guests': 'Гости',
    '1 adult': '1 взрослый',
    '2 adults': '2 взрослых',
    '3 adults': '3 взрослых',
    '4 adults': '4 взрослых',
    'Check availability': 'Проверить наличие',
    'Reservations are completed securely on Hilton.com.': 'Бронирование безопасно оформляется на сайте Hilton.com.',
    'Please choose a valid check-in and check-out date.': 'Пожалуйста, выберите правильные даты заезда и выезда.',
    'Hilton.com has opened in a new tab. Please check your dates there before you book.': 'Сайт Hilton.com открыт в новой вкладке. Проверьте даты перед бронированием.',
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
    'guest rooms in total. See room details, rates and availability on Hilton’s reservation website.': 'номеров в отеле. Подробности, цены и наличие смотрите на сайте бронирования Hilton.',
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
    'Dining information': 'О ресторане',
    'MEETINGS & EVENTS': 'ВСТРЕЧИ И МЕРОПРИЯТИЯ',
    'Bring people': 'Собирайтесь',
    'together.': 'вместе.',
    'Host your next gathering at the hotel. The property lists two meeting rooms and 202 square metres of total event space.': 'Проведите следующую встречу в отеле: два зала и 202 квадратных метра для мероприятий.',
    'MEETING ROOMS': 'ЗАЛА',
    'm²': 'м²',
    'TOTAL EVENT SPACE': 'ОБЩАЯ ПЛОЩАДЬ',
    'Enquire about events': 'Узнать о мероприятиях',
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
    'Book your stay': 'Забронировать',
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

// Change an element's message; pass the English text and it follows the chosen language.
const setText = (element, english) => {
  const item = textItems.find(entry => element.contains(entry.node));
  item.core = english;
  item.node.data = translate(english);
};

const savedLang = () => { try { return localStorage.getItem('lang'); } catch { return null; } };
document.querySelectorAll('.lang-switch button').forEach(button => button.addEventListener('click', () => {
  setLanguage(button.dataset.lang);
  try { localStorage.setItem('lang', currentLang); } catch { /* private browsing */ }
}));

// A link ending in ?lang=ru opens the Russian version directly.
setLanguage(new URLSearchParams(location.search).get('lang') || savedLang() || 'en');

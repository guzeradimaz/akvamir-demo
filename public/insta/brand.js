/* Brand data for the direct-automation emulator (insta/index.html).
   To reuse the emulator for another business: replace this file and ../tokens.css. */
window.BRAND = {
  name: 'AKVAMIR',
  handle: 'akvamir.minsk',
  initials: 'AK',
  category: 'Автомойка · Шиномонтаж',
  city: 'Шабаны',
  address: 'Минск, ул. Селицкого 39Б (Шабаны)',
  phone: '+375 29 399-60-00',
  phoneTel: '+375293996000',
  rating: '1 000+ подписчиков',
  hours: { text: 'ежедневно 8:00–21:00', open: 8, close: 21 },
  masters: ['администратор'],
  masterOnDuty: 'Администратор',
  currency: 'BYN',
  priceNote: 'Цены условные, для демо, кроме «мойка от 18 BYN» из профиля.',

  links: {
    booking: '../site/#book',
    bot: '../bot/',
    back: '../'
  },

  classes: [
    { t: 'Седан', short: 'Седан', keys: ['седан', 'хэтч', 'универс', 'легков', 'малень'] },
    { t: 'Кроссовер', short: 'Кросс.', keys: ['кросс', 'паркет', 'тигуан', 'rav'] },
    { t: 'Внедорожник / минивэн', short: 'Внед.', keys: ['внедор', 'джип', 'suv', 'больш', 'минивэн', 'бус', 'микроавт'] }
  ],

  services: [
    { id: 'wash', name: 'Комплексная мойка', short: 'Мойка', keys: ['мойк', 'помыть', 'мыть', 'помой', 'комплекс'], p: [18, 22, 26], dur: '~40 минут' },
    { id: 'hydro', name: 'Мойка + Hydro Shine', short: 'Hydro Shine', keys: ['hydro', 'гидро', 'полимер', 'блеск'], p: [33, 40, 48], dur: '~1 час' },
    { id: 'nano', name: 'Наномойка', short: 'Наномойка', keys: ['нано'], p: [28, 33, 38], dur: '~1 час' },
    { id: 'dry', name: 'Химчистка салона', short: 'Химчистка', keys: ['химчист', 'салон', 'сидень', 'потол'], p: [180, 210, 240], dur: '5–6 часов' },
    { id: 'polish', name: 'Полировка кузова', short: 'Полировка', keys: ['полиров', 'царапин', 'кузов'], p: [250, 300, 350], dur: 'рабочий день' },
    { id: 'tires', name: 'Шиномонтаж (переобувка)', short: 'Шиномонтаж', keys: ['шин', 'резин', 'переобу', 'колес', 'диск'], p: [50, 60, 75], dur: '~45 минут' }
  ],

  times: ['08:00', '09:30', '11:00', '12:30', '14:00', '15:30', '17:00', '18:30', '20:00'],

  quick: ['Сколько стоит мойка?', 'Записаться на шиномонтаж', 'Где вы находитесь?', 'Фото работ'],

  works: [
    { src: '../img/interior-dirty.jpg', tag: 'ДО', cap: 'Коврик при приёмке: песок и грязь' },
    { src: '../img/mat-clean.jpg', tag: 'ПОСЛЕ', cap: 'Тот же коврик после химчистки' },
    { src: '../img/pink-foam.jpg', cap: 'Комплексная мойка' },
    { src: '../img/foam-glass.jpg', cap: 'Hydro Shine: вода скатывается' }
  ],

  story: {
    img: '../img/pink-foam.jpg',
    text: 'Мойка + Hydro Shine · блеск и защита на зиму',
    service: 'hydro',
    reply: 'А на кроссовер сколько с этим покрытием?',
    cls: 1
  },

  post: {
    img: '../img/brush-wash.jpg',
    caption: 'Зимой реагенты съедают лак. Hydro Shine после мойки: блеск и защита. Записывайтесь в директ.',
    likes: 86,
    comments: [{ u: 'vlad.shabany', t: 'Всегда тут моюсь, рекомендую' }],
    comment: 'цена?',
    service: 'hydro'
  },

  demo: {
    start: '23:47',
    client: { name: 'Марина', handle: 'marina.drive', initials: 'М', phone: '+375 29 615-48-20' }
  },

  leads: [
    { name: 'Андрей', handle: 'andrei.octavia', initials: 'А', src: 'direct', time: '23:12', svc: 'tires', cls: 0, day: 1, at: '09:30',
      phone: '+375 29 703-11-58', status: 'new', quote: 'Переобуться на зиму завтра утром можно?' },
    { name: 'Ольга', handle: 'olga.mnsk', initials: 'О', src: 'comment', time: '22:16', svc: 'hydro', cls: 1,
      status: 'new', quote: 'цена?', note: 'Получила прайс в директ, пока без записи' },
    { name: 'Сергей', handle: 'serg_x5', initials: 'С', src: 'story', time: '21:34', svc: 'dry', cls: 2, day: 2, at: '11:00',
      phone: '+375 44 582-90-17', status: 'ok', quote: 'Химчистку на субботу можно?' },
    { name: 'Игорь', handle: 'igor.passat', initials: 'И', src: 'direct', time: '21:08', svc: 'wash', cls: 0, day: 1, at: '18:30',
      phone: '+375 33 240-66-91', status: 'no', quote: 'Помоете завтра вечером?', note: 'Клиент отменил: уехал в командировку' }
  ]
};

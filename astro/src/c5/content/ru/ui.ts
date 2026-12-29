import UI_DICT from './ui-dict.json'
import STRINGS from './strings.json'
// Russian UI strings.
//  RU_UI      – the keyed dictionary of c5/i18n.ts (same keys as the Hebrew / English ones).
//  RU_STRINGS – page-level texts: the key is the ENGLISH text used in tx(hebrew, english) calls, the value its Russian.
//  A missing entry falls back to the English text (the leak audit lists them).
export const RU_UI: Record<string, string> = {
  ...(UI_DICT as Record<string, string>),
    'chat.open': 'Напишите нам', 'chat.title': 'Чем мы можем помочь вам сегодня?', 'chat.lang': 'Язык', 'chat.close': 'Закрыть',
    'chat.inputLabel': 'Введите вопрос', 'chat.placeholder': 'Напишите вопрос…', 'chat.send': 'Отправить',
    'chat.toProduct': 'Страница продукта', 'chat.expand': 'Увеличить окно', 'chat.shrink': 'Уменьшить окно',
    'chat.steps': 'Читаю вопрос|Ищу в информации о продуктах|Проверяю источники|Готовлю ответ|Проверяю еще раз перед отправкой', 'chat.working': 'Готовлю ответ',
    'chat.productHi': 'Здравствуйте! Вы пришли со страницы продукта **{name}**. Что вы хотели бы узнать о нем — состав, способ применения, кашрут или где его купить? А если у вас другой вопрос, задайте его здесь.',
    'chat.productCtx': 'Я на странице продукта {name} ({url}). Мои следующие вопросы касаются этого продукта, если я не укажу иное.',
    'chat.productPlaceholder': 'Вопрос о {name}…',
    'chat.error': 'Что-то пошло не так. Попробуйте еще раз чуть позже.', 'chat.unavailable': 'Чат сейчас недоступен.', 'chat.rateLimited': 'Слишком много вопросов за короткое время. Попробуйте снова через несколько минут.',
    'chat.menu': 'Меню бесед',
    'chat.menuClose': 'Закрыть меню',
    'chat.new': 'Новая беседа',
    'chat.mine': 'Мои беседы',
    'chat.mineEmpty': 'Сохраненных бесед пока нет.',
    'chat.know': 'Полезно знать о наших продуктах',
    'chat.know1': 'Пищевые добавки, которые работают!',
    'chat.know2': 'Основаны на исследованиях и инновационных технологиях.',
    'chat.know3': 'Сочетают сложные формулы, основанные на механизмах действия в организме.',
    'chat.know4': 'Разработаны с приверженностью честности, справедливости и прозрачности.',
    'chat.know5': 'Отличаются стабильностью и долгим сроком хранения.',
    'chat.noneTitle': 'По вашему запросу ничего не найдено',
    'chat.noneSub': 'Попробуйте другие слова для поиска или обратитесь к нам, и мы поможем найти то, что вы искали.',
    'chat.noneChat': 'Есть вопрос? Мы здесь для вас.',
    'chat.noneWa': 'Напишите нам в WhatsApp',
    'chat.attach': 'Прикрепить файл',
    'chat.fileRemove': 'Удалить файл',
    'chat.fileBig': 'Файл слишком большой. Можно прикрепить файл до 3 МБ.',
    'chat.fileType': 'Можно прикрепить изображение, PDF или текстовый файл.',
    'chat.fileAsk': 'Что написано в прикрепленном файле?',
    'chat.fileTag': 'Прикрепленный файл',
    'chat.mic': 'Задать вопрос голосом',
    'chat.micStop': 'Остановить запись',
    'chat.listening': 'Слушаю… говорите',
    'chat.micNo': 'Этот браузер не поддерживает голосовой ввод. Вы можете напечатать вопрос.',
    'chat.micDenied': 'Доступ к микрофону не предоставлен.',
    'chat.aiNote': 'Беседу ведет искусственный интеллект. Представленная информация носит общий характер и не является медицинской консультацией или заменой консультации специалиста.',
    'chat.untitled': 'Беседа',
}
export const RU_STRINGS: Record<string, string> = STRINGS

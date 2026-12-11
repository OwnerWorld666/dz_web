# ДЗ2 — оформление страниц с помощью CSS

Доработка двух HTML-страниц из `dz1` на тему «Я — студент ВШЭ». Исходная версия ДЗ1 сохранена в своей папке. В `dz2` находятся самостоятельная копия страниц, общий CSS, JavaScript и все используемые медиафайлы.

- [Главная страница](https://ownerworld666.github.io/dz_web/dz2/)
- [Обратная связь](https://ownerworld666.github.io/dz_web/dz2/feedback.html)

## Проверка требований задания

| Требование | Где посмотреть |
| --- | --- |
| Внешний файл CSS через `link` | Обе страницы: `<link rel="stylesheet" href="style.css">`; основная часть оформления в `style.css` |
| Несколько внутренних определений в `style` | `index.html`: `mark`, `.hero-tag`, `#about .chapter-mark`; `feedback.html`: `.page-intro .eyebrow`, `#form-title`, `.form-layout > .note` |
| Несколько inline-стилей | На обеих страницах: `style` у вступительной подписи и у поясняющего абзаца |
| `!important` | `a.button { color: white !important; }` сохраняет белую надпись у посещённой ссылки-кнопки |
| Элементный селектор | `body`, `p`, `table`, `fieldset` |
| Селектор класса | `.hero`, `.note`, `.study-steps` |
| Селектор идентификатора | `#rating`; внутренние стили `#form-title`, `#about` |
| Атрибутные селекторы | `a[target]`, `[aria-current="page"]`, `[rel~="noopener"]`, `html[lang\|="ru"]`, `input[type="radio"]`, `input[required]` |
| Псевдоклассы | `:link`, `:visited`, `:hover`, `:active`, `:focus`, `:focus-visible`, `:first-child`, `:nth-child(even)`, `:checked`, `:disabled`, `:empty`, `:lang(en)` |
| Псевдоэлементы | `::first-letter`, `::first-line`, `::after`, `::marker`, `::selection`, `::placeholder`, `::backdrop` |
| Комбинации селекторов | Потомок `.hero .quiet`; ребёнок `nav > a`; соседний `h2 + p`; общий соседний `.practice h3 ~ p`; элемент + класс `a.button`; группировка `h1, h2, h3, h4, h5, h6` |
| Flexbox | `.site-header`, `nav`, `.hero`, `.columns`, `.form-layout`, `.choices`, `.actions`: направление, перенос, выравнивание, gap, flex-grow/shrink/basis |
| Position | `main` — static; `.hero-art` — relative; `.hero-tag` — absolute; `.back-top` — fixed; используются top/right/bottom/left и z-index |
| `@media` | До 760 и 380 px; режим уменьшенной анимации; версия для печати |

## Свойства из лекции CSS

- **Текст и шрифты:** `font-family`, `font-size`, `font-weight`, `font-style`, `font-variant`, сокращение `font`, `color`, `line-height`, `text-align`, `text-indent`, `text-decoration`, `text-transform`, `letter-spacing`, `word-spacing`, `white-space`, `vertical-align`.
- **Фон:** `background`, `background-color`, `background-image`, `background-repeat`, `background-position`, `background-size`. Точечный фон блока `.practice` создан CSS-градиентом.
- **Блочная модель:** `width`, `height`, `min-width`, `max-width`, `min-height`, `max-height`, `box-sizing`; `margin` и `padding`, в том числе по сторонам; `border`, отдельные стороны и свойства цвета, стиля, толщины; `outline`, `outline-color`, `outline-style`, `outline-width`.
- **Отображение:** `display: block/inline/inline-block/flex/none`; пустое уведомление формы скрывается через `.result:empty`; `visibility: hidden` скрывает управление при печати, сохраняя геометрию.
- **Позиционирование:** четыре значения из лекции `static/relative/absolute/fixed`, координаты и `z-index`; `overflow`, `overflow-x`, `overflow-y`, `cursor`.
- **Обтекание:** `.chapter-mark` с `float: right` в абзаце «Обо мне»; `display: flow-root` удерживает обтекание внутри абзаца.
- **Обрезка:** `.visually-hidden` использует `clip: rect(...)` из лекции и современный `clip-path`, сохраняя текст кнопки «Наверх» для экранного диктора.
- **Списки:** `list-style-type`, `list-style-position`, `list-style-image`; нумерация с ведущим нулём и отдельные маркеры списка в боковом блоке формы.
- **Таблица:** `border-collapse`, `border-spacing`, `caption-side`, границы ячеек, выравнивание, чередование строк и состояние hover.

Комментарии в CSS разделяют примеры по темам лекции. Свойства применяются к содержимому обеих страниц. Внешние библиотеки и сборка не нужны.

## Локальный просмотр

Из корня репозитория запустить `python3 -m http.server 8000`, затем открыть `http://localhost:8000/dz2/`. Открытие HTML как файла тоже поддерживается, но субтитры видео корректнее проверять через HTTP.

Форма демонстрационная: JavaScript проверяет поля, обновляет оценку интереса и показывает локальный результат. Данные не отправляются, не сохраняются и не загружаются на сервер. Без JavaScript кнопка проверки отключена. Расписание — учебный пример. Иллюстрации и медиа унаследованы из ДЗ1, SVG приведены к палитре ДЗ2.

# dz_web

Домашние задания по веб-программированию.

- [ДЗ1 — Я — студент ВШЭ](https://ownerworld666.github.io/dz_web/dz1/)
- [Форма обратной связи](https://ownerworld666.github.io/dz_web/dz1/feedback.html)

Каждое домашнее задание размещается в отдельной папке. Сейчас готово только ДЗ1 в `dz1`.

Для локального просмотра откройте `dz1/index.html`. Для корректной загрузки субтитров можно запустить `python -m http.server 8000` в корне репозитория и открыть `http://localhost:8000/dz1/`.

## ДЗ1

Две статические страницы, взаимная навигация, семантическая структура, графика, таблица, списки, локальные аудио и видео, форма с различными полями ввода. Простой CSS используется для оформления. JavaScript рисует книгу на canvas, обновляет output, открывает dialog и показывает локальный результат проверки формы.

Форма демонстрационная. Серверной части, отправки, сохранения данных и загрузки вложений нет. Текст о занятиях и расписание являются учебными примерами. Иллюстрации и медиаматериалы созданы для проекта.

## Теги из лекции HTML, часть 1

Использованы `html`, `head`, `title`, `body`, `h1`–`h6`, `p`, `br`, `hr`, `meta`, `base`, `a`, `link`, `nav`, `style`, `div`, `span`, `header`, `footer`, `main`, `section`, `article`, `aside`, `details`, `dialog`, `summary`, `data`, `script`, `noscript`, `embed`, `object`, `param`, `ul`, `ol`, `li`, `dl`, `dt`, `dd`, `table`, `caption`, `th`, `tr`, `td`, `thead`, `tbody`, `tfoot`, `col`, `colgroup`, `img`, `map`, `area`, `canvas`, `figcaption`, `figure`, `picture`, `svg`, `audio`, `source`, `track`, `video`, `mark`, `time`, `form`, `input`, `textarea`, `button`, `select`, `optgroup`, `option`, `label`, `fieldset`, `legend`, `datalist`, `output`.

`param` сохранён для соответствия списку лекции. В современном HTML этот элемент устарел, для отображения SVG внутри object он не нужен.

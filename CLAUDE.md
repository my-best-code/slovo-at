# slovo.at

Сайт онлайн-школы немецкого SLOVO Sprachschule (slovo.at): Astro 7 + React-компоненты (TSX), статическая сборка, хостинг на GitHub Pages. Перенесён с Tilda: тексты и фото — оттуда.
Сайт принадлежит владельцу репозитория. Комментарии в коде пишем по-русски. Основной язык сайта — русский (в корне, адреса как на Tilda), немецкая версия — в `/de/`. Impressum и Datenschutz — на немецком.

@AGENTS.md

## Команды

- `npm run dev` — локальный предпросмотр на http://localhost:4321
- `npm run build` — проверка типов (`astro check`) и сборка в `dist/`
- `npm run check:launch` — сборка и проверка, что в сайте не осталось заглушек `[PLATZHALTER …]`
- `node scripts/check-winter.mjs` — проверка границы дат зимнего оформления

## Где что лежит

| Что | Где |
| --- | --- |
| Все тексты страниц, меню, подвала, формы | словари `src/i18n/ru/*.ts` и `src/i18n/de/*.ts` (по файлу на страницу, `common.ts` — общее) |
| Языки, адреса на других языках | `src/i18n/config.ts` (`localePath`) |
| Название школы, почта, адрес, соцсети, ключ формы | `src/data/site.ts` |
| Страницы (что из чего собрано) | `src/views/*Page.astro`; файлы в `src/pages/` и `src/pages/de/` только выбирают язык |
| Компоненты | `src/components/*.tsx` |
| Фото | `src/assets/images/`, список и подготовка — `src/lib/images.ts`; подписи (alt) — в словарях |
| Повторяющиеся блоки (форма записи, «Свяжитесь с нами», карточки) | данные — `src/lib/blocks.ts` |
| Ссылки и выделения внутри текстов | `src/lib/rich.ts`: `[текст](/groups/)`, `**жирный**`, `~~старая цена~~`, перенос строки |
| `<head>`: title, canonical, hreflang, Open Graph, JSON-LD | `src/components/Seo.astro` |
| Шаблон страницы | `src/layouts/BaseLayout.astro` |
| Цвета, шрифты (Literata, IBM Plex Sans, IBM Plex Mono), отступы | `src/styles/global.css` (переменные в `:root`), шрифты — `src/styles/fonts.css` (`@fontsource*`) |
| Тёмная тема | второй набор переменных в `global.css`, `:root[data-theme='dark']`. `data-theme` ставит `src/components/ThemeScript.astro`: выбор посетителя в переключателе (`ThemeSwitch.tsx`) или настройка системы. Выбор хранится в `localStorage`, это описано в `DatenschutzPage.astro`. Цвет меняем или добавляем в **обоих** наборах; если меняется `--color-bg`, то и `data-light`/`data-dark` у `theme-color` в `BaseLayout.astro`. Тёмные цвета снега и падающих предметов — в таком же блоке `src/winter/winter.css` (`--winter-snow`, `--winter-heart`, `--winter-cookie`, `--winter-paper-line`, `--winter-seal`): если меняются фон или цвета текста, проверить контраст текста на них (порог 4.5:1) |
| Зимнее оформление (снег) | `src/winter/`, дата выключения — `winter.until` в `src/data/site.ts` |
| Редиректы со старых адресов Tilda | `redirects` в `astro.config.mjs` |
| robots.txt, llms.txt | `src/pages/robots.txt.ts`, `src/pages/llms.txt.ts` (собираются из словарей) |

## Правила

- Текст меняем в словаре **обоих** языков: `src/i18n/ru/…` и `src/i18n/de/…`. TypeScript не даст собрать сайт, если в немецком словаре не хватает поля. Немецкий перевод машинный — новые немецкие тексты помечаем владельцу на вычитку.
- Тексты в компонентах и `.astro` не пишем — только в словарях.
- Компоненты пишем на React (TSX) в `src/components/`. По умолчанию без `client:*`: тогда компонент превращается в HTML без JavaScript. `client:*` ставим, только если без него не работает (меню, форма), и выбираем самый ленивый вариант: `client:visible` или `client:media`, а не `client:load`.
- Внутренние ссылки и пути к файлам из `public/` строим только через `href()` из `src/lib/urls.ts`: до подключения домена сайт живёт в подпапке `<аккаунт>.github.io/<репозиторий>/`. Адреса страниц пишем с завершающим слэшем: `/impressum/`.
- Цвета и отступы берём только из переменных в `global.css`, без захардкоженных значений в компонентах.
- Внешние скрипты, шрифты и встраивания (Google Fonts, Google Analytics, YouTube, Google Maps и т. п.) без согласия владельца не добавляем. По DSGVO им нужен cookie-баннер и раздел в Datenschutz. Шрифты подключаем локально через `@fontsource/*`.
- Репозиторий публичный, поэтому секретов в нём нет и не будет. Публичный ключ формы (Web3Forms access key) — не секрет, его можно держать в коде.
- Если на сайте появляется что-то, что обрабатывает данные посетителей (форма, аналитика, встраивание), обновляем `src/views/DatenschutzPage.astro`.
- `.github/workflows/` меняем только по явной просьбе.

## SEO-чеклист для новой страницы

- View в `src/views/`, два файла-обёртки: `src/pages/<имя>.astro` и `src/pages/de/<имя>.astro`.
- Тексты — новый файл в `src/i18n/ru/` и `src/i18n/de/` с `meta.title` и `meta.description` (до ~160 символов), подключён в их `index.ts`.
- Ровно один `<h1>`, дальше `h2`/`h3` по порядку.
- У каждой картинки осмысленный `alt` на обоих языках, картинка — через `picture()` из `src/lib/images.ts`.
- Страница добавлена в `pageKeys` в `src/pages/llms.txt.ts` и, если нужно, в `nav` словарей.
- Если страница заменяет старую страницу с Tilda — добавлен редирект в `astro.config.mjs`.
- Sitemap собирается сам, вручную его не трогаем.
- После `npm run build` в `dist/<страница>/index.html` есть canonical, `og:*` и JSON-LD.

## Перед коммитом

- `npm run build` проходит без ошибок. **Если сборка падает — не коммитить и не пушить**, сначала починить.
- Изменение проверено в `npm run dev`, в том числе на ширине телефона.
- Коммиты маленькие и с понятным сообщением: каждый push в `main` сразу уходит на сайт.

## Ветки

- `main` — то, что на сайте. Напрямую в `main` не коммитим.
- `dev` — новая версия сайта. Работаем здесь, в `main` попадает через pull request `dev` → `main`.

## Зимнее оформление

- Управляется полем `site.winter.until` в `src/data/site.ts` (`'2027-01-14'`, часовой пояс `Europe/Vienna`); `null` выключает снег. На страницах с `canonicalLang` (Impressum, Datenschutz) не выводится. Скрипт ничего не сохраняет в браузере и не обращается к внешним серверам, поэтому `DatenschutzPage.astro` менять не нужно.
- Состав: снежинки, 4 падающих по очереди предмета в `planKeepsakes` (`heart`, `linzer`, `kipferl`, `letter`) и 9 гостей на фото в `planGuests` (включая `bell`, `lantern` и `mug`). `watchStage` в `src/winter/activity.ts` ставит `data-away` элементам вне кадра, чтобы их внутренние анимации стояли на паузе.
- **Удалить насовсем:** папку `src/winter/`, `scripts/check-winter.mjs`, импорт `Winter` и строку `{!canonicalLang && <Winter />}` в `src/layouts/BaseLayout.astro`, поле `winter` в `src/data/site.ts`, строки в `README.md` и `CLAUDE.md`.
- **Важно не сломать:**
  - двигаем HTML-обёртки (`<i>`), а не `<svg>` напрямую (иначе Chrome анимирует через главный поток);
  - сохраняем порядок слоёв в `src/winter/art.ts`: свечение и пламя лежат между стеклом и рамой фонарика, язычок — под колокольчиком, пар — под кружкой;
  - блок тёмной темы в `src/winter/winter.css` держим **после** светлых правил (та же специфичность), а правила `[data-away]` — **до** `[data-winter-asleep]`;
  - цвета фоновых рисунков не делаем ярче в тёмной и темнее в светлой теме (подобраны на границе контраста 4.5:1);
  - в `src/winter/layer.ts` оставляем `import css from './winter.css?inline'`, чтобы Astro не встраивал стили снега в `<head>` каждой страницы;
  - не превращаем `src/winter/` в React-островок (`client:*`), чтобы не тащить React на десктоп;
  - при изменении ширины или кегля заголовка обложек нужно перепроверить `--clear-x` и `--clear-y` в `src/winter/winter.css`.

## Деплой и откат

- Push в `main` → GitHub Actions (`.github/workflows/deploy.yml`) → через ~1 минуту изменения на сайте. Если сборка упала, ничего не публикуется.
- В pull request Actions только собирает сайт, без публикации.
- Откат: `git revert <коммит>`, затем `git push`.

## DNS в World4You: почту не трогать

Записи MX, SPF (`TXT v=spf1 …`), `protonmail-verification`, DKIM (`protonmail*._domainkey`, CNAME) и `_dmarc` обслуживают почту на Proton. Их не меняем и не удаляем.

## Перед запуском (переключением DNS)

- `npm run check:launch` проходит: заглушек не осталось.
- Владелец проверил Impressum и Datenschutz.
- Пошаговая инструкция — в `README.md`.

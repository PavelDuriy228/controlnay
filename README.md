# STUDIO N°7

Сайт дизайн-студии на React. Главное меню ведёт на страницы «Студия», «Проекты», «Подход», «Команда», «Заметки» и «Написать».

## Запуск

Понадобится Node.js 20.19+ в ветке 20 или Node.js 22.12 и новее.

```bash
npm ci
npm run dev
```

Откройте [http://localhost:5173/](http://localhost:5173/) или адрес из вывода Vite. В PowerShell при блокировке `npm.ps1` используйте `npm.cmd ci` и `npm.cmd run dev`.

## Сборка

```bash
npm run build
npm run preview
```

Готовый сайт находится в `dist/`. Предпросмотр открывается на [http://localhost:4173/](http://localhost:4173/). Для размещения на статическом хостинге загрузите содержимое `dist/`. Адреса разделов, например `/#/projects`, открываются напрямую и после перезагрузки.

## Где менять тексты

- [src/pages/HomePage.jsx](src/pages/HomePage.jsx) — заголовок, описание, кнопка и три карточки главного экрана.
- [src/sections.js](src/sections.js) — название студии, пункты меню, адреса и тексты разделов.
- [src/components/Header.jsx](src/components/Header.jsx) и [src/components/Hero.jsx](src/components/Hero.jsx) — кнопка шапки и надзаголовок.

## Проверка и метрики

В Chrome проверены все шесть страниц при ширине 900 и 390 px, навигация, кнопки, прямые ссылки и переход назад.

Замер главной страницы сделан 2 декабря 2026 года на локальной сборке в Lighthouse 13.6.0 и Chrome 158.

| Метрика | Мобильный профиль | Настольный профиль |
| --- | ---: | ---: |
| Производительность | 95/100 | 100/100 |
| Доступность | 100/100 | 100/100 |
| Лучшие практики | 100/100 | 100/100 |
| SEO | 100/100 | 100/100 |
| FCP | 0,77 с | 0,21 с |
| LCP | 0,77 с | 0,21 с |
| TBT | 250 мс | 0 мс |
| CLS | 0 | 0 |

После gzip JavaScript занимает 84,92 КБ, CSS — 1,55 КБ.

Для повторного замера запустите `npm run build` и `npm run preview`. Во втором терминале, с установленным Chrome, выполните команды.

```bash
npx --yes lighthouse@13.6.0 "http://localhost:4173/" --chrome-flags="--headless" --output=html --output-path=./lighthouse-mobile.html
npx --yes lighthouse@13.6.0 "http://localhost:4173/" --preset=desktop --chrome-flags="--headless" --output=html --output-path=./lighthouse-desktop.html
```

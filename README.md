# Ростов-на-Дону — история города

Многостраничный сайт об истории, инфраструктуре и культуре **Ростова-на-Дону** (вариант 1).
Итоговая практическая работа по теме «Изучение HTML-тегов и CSS-стилей».

## Назначение проекта

Сайт рассказывает о городе Ростов-на-Дону: описание и фотографии, история, география и транспорт,
культура, страница о разработчике и форма обратной связи. Дополнительно — персонажи мультфильма
«Южный парк», нарисованные на HTML и CSS без изображений.

## Использованные технологии

- **HTML5** — семантическая разметка (65 различных тегов, из них 16 тегов HTML5);
- **SCSS** — переменные, миксины, наследование (`@extend`), вложенность; компилируется в `css/styles.css`;
- **CSS** — Grid, Flexbox, медиазапрос, позиционирование `relative` / `absolute` / `fixed` / `sticky`, обтекание `float`;
- **Google Fonts** (Open Sans) и **Font Awesome** (иконки);
- **JavaScript** — только сообщение после отправки формы;
- карта — `iframe` OpenStreetMap.

## Структура страниц

| Файл | Страница | Содержимое |
|------|----------|------------|
| `index.html` | Главная | Описание города, 6 фотографий, актуальные события |
| `about.html` | О разработчике | Фото, биография, диаграмма навыков в процентах |
| `history.html` | История города | Таблица из 13 событий (дата, название, значение) |
| `infrastructure.html` | Инфраструктура | География, карта, районы, транспорт |
| `culture.html` | Культура и искусство | Театры, музеи, фестивали, деятели культуры |
| `contact.html` | Обратная связь | Форма с валидацией HTML5 и CSS |
| `southpark.html` | Южный парк | Персонажи на HTML и CSS |

```
/index.html
/about.html
/history.html
/infrastructure.html
/culture.html
/contact.html
/southpark.html
/scss/
  └ styles.scss
/css/
  └ styles.css (скомпилированный)
/img/
/js/
  └ main.js
/README.md
/theory.md (ответы на теоретические вопросы)
```

## Как запустить сайт локально

1. Склонировать репозиторий:
   ```
   git clone https://github.com/dqzx/web-city.git
   ```
2. Открыть файл `index.html` в браузере.

Компиляция SCSS (если менялись стили):
```
npx sass scss/styles.scss css/styles.css
```

## Emmet-инструкции страниц

**index.html**
```
html:5>body#top>(header>a.logo+nav>ul>li*7>a)+(main>(section>h1+img.float-img+p*4+dl.clear>(dt+dd)*3)+(section>h2+div.gallery>figure*6>img+figcaption^^p>small)+(section>h2+div.cards>article*3>h3+time+p))+(footer>p)+a#to-top>i
```

**about.html**
```
html:5>body#top>(header>a.logo+nav>ul>li*7>a)+(main>(section>h1+img.photo+h2+address+p*2)+(section.clear>h2+(div.skill>div.bar>div.fill)*4+(p>progress)+(p>meter)))+(footer>p)+a#to-top>i
```

**history.html**
```
html:5>body#top>(header>a.logo+nav>ul>li*7>a)+(main>(section>h1+p+blockquote>cite)+(section>h2+table>caption+(thead>tr>th*3)+(tbody>tr*13>td*3))+(section>h2+details*3>summary+p)+(aside>h2+p))+(footer>p)+a#to-top>i
```

**infrastructure.html**
```
html:5>body#top>(header>a.logo+nav>ul>li*7>a)+(main>(section>h1+p)+(section>h2+iframe)+(section>h2+p+ol>li*8)+(section>h2+div.cards>article*4>h3>i^p))+(footer>p)+a#to-top>i
```

**culture.html**
```
html:5>body#top>(header>a.logo+nav>ul>li*7>a)+(main>(section>h1+p)+(section>h2+div.cards>article*3>h3+p)+(section>h2+ul>li*3)+(section>h2+ul>li*3>b)+(section>h2+ul>li*4>b))+(footer>p)+a#to-top>i
```

**contact.html**
```
html:5>body#top>(header>a.logo+nav>ul>li*7>a)+(main>section>h1+form#feedback-form>(fieldset>legend+label+input:text+label+input:email+label+select>option*2^label+input:text[disabled]+label+textarea+button:submit)+output#result)+(footer>p)+a#to-top>i+script[src=js/main.js]
```

**southpark.html**
```
html:5>body#top>(header>a.logo+nav>ul>li*7>a)+(main>section>h1+p+div.scene>div.kid*4>div.hat+div.head+span.eye.left+span.eye.right+div.body+p)+(footer>p)+a#to-top>i
```

## Источники изображений

Фотографии города — Vyacheslav Argenberg, лицензия CC BY 4.0, Wikimedia Commons.

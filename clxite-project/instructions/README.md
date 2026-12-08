# CLXITE - Проект React + Vite

Этот проект создан на основе variant11-custom-mix.html с использованием React и Vite.

## Структура проекта

```
clxite-project/
├── public/
│   ├── images/
│   │   ├── favicon.svg
│   │   ├── logo.png (добавьте свой логотип)
│   │   ├── portfolio1.jpg
│   │   ├── portfolio2.jpg
│   │   ├── portfolio3.jpg
│   │   ├── portfolio4.jpg
│   │   └── README.md
│   ├── index.html (статическая версия)
│   ├── main.css (все стили)
│   └── main.js (весь JavaScript)
├── src/
│   ├── App.jsx (React компонент)
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── instructions/
│   ├── README.md
│   ├── QUICKSTART.md
│   ├── IMAGES-GUIDE.md
│   ├── PROJECT-STRUCTURE.md
│   └── PROJECT-READY.md
├── package.json
└── index.html
```

## Установка и запуск

### 1. Установка зависимостей
```bash
npm install
```

### 2. Запуск dev-сервера
```bash
npm run dev
```

### 3. Сборка для продакшена
```bash
npm run build
```

### 4. Превью production сборки
```bash
npm run preview
```

## Файлы в формате WINDOWS

Все файлы сохранены с окончаниями строк CRLF (Windows).

Для конвертации файлов (если необходимо) используйте:
```bash
convert-to-windows.bat
```

## Добавление изображений

1. Поместите свой логотип в `public/images/logo.png`
2. Поместите изображения портфолио в `public/images/`:
   - portfolio1.jpg (1200x750px рекомендуется)
   - portfolio2.jpg (1200x750px рекомендуется)
   - portfolio3.jpg (1200x750px рекомендуется)
   - portfolio4.jpg (1200x750px рекомендуется)

## Две версии

### React версия (рекомендуется для разработки)
- Запускается через `npm run dev`
- Использует React компоненты
- Hot Module Replacement (HMR)
- Оптимизированная сборка

### Статическая версия
- Находится в `public/index.html`
- Можно открыть напрямую в браузере
- Использует те же CSS и JS файлы (`main.css`, `main.js`)

## Batch-файлы для Windows

Проект включает удобные batch-файлы для быстрого запуска:

- **START.bat** - Установка зависимостей и запуск dev-сервера
- **BUILD.bat** - Сборка проекта для продакшена
- **BUILD-PREVIEW.bat** - Сборка и превью продакшена
- **convert-to-windows.bat** - Конвертация всех файлов в CRLF формат

## Технологии

- **React 18** - UI библиотека
- **Vite** - Сборщик и dev-сервер
- **Vanilla JavaScript** - Для анимаций и интерактивности
- **CSS3** - Стили с градиентами, анимациями и эффектами

## Особенности дизайна

### От варианта 7 (Parallax Modern)
- Hero секция с параллакс эффектом
- Круговой loader с вращающимися кольцами
- Навигация с эффектом при скролле
- Портфолио с slide-up эффектом при наведении
- Footer

### От варианта 10 (Kinetic Scroll)
- Services секция с radial gradient hover эффектом
- Contacts секция с пульсирующей анимацией фона
- Fade-in анимации (left, right, up)

### От варианта 9 (3D Particles)
- Canvas фон с движущимися частицами
- Линии связи между частицами
- Интерактивный particle эффект

## Цветовая схема

```css
--primary: #ff6b6b;    /* Красный */
--secondary: #4ecdc4;  /* Бирюзовый */
--accent: #ffe66d;     /* Жёлтый */
--dark: #1a1a2e;       /* Тёмный фон */
--darker: #16213e;     /* Ещё темнее */
```

## Контакты

- Телефон: +7 900 123-45-67
- Email: info@clxite.ru
- Telegram: @clxite

---

© 2026 CLXITE. Все права защищены.

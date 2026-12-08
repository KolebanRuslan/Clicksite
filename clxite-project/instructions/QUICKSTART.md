# 🚀 CLXITE Project - Быстрый старт

## 📦 Что внутри?

Проект React + Vite на основе variant11-custom-mix.html с минифицированными файлами.

```
clxite-project/
├── 📂 public/              # Статические файлы
│   ├── 📂 images/          # Изображения (добавьте свои!)
│   │   ├── logo.png
│   │   ├── portfolio1.jpg
│   │   ├── portfolio2.jpg
│   │   ├── portfolio3.jpg
│   │   ├── portfolio4.jpg
│   │   └── README.md
│   ├── index.html          # Статическая версия
│   ├── main.css            # Все стили
│   ├── main.js             # JavaScript (полный)
│   └── main.min.js         # JavaScript (минифицированный) ✅
├── 📂 src/                 # React исходники
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── package.json
├── README.md               # Полная документация
├── IMAGES-GUIDE.md         # Как добавить изображения
└── convert-to-windows.bat  # Конвертация в CRLF
```

## ⚡ Запуск за 3 шага

### 1️⃣ Установка зависимостей
```bash
npm install
```

### 2️⃣ Запуск dev-сервера
```bash
npm run dev
```

### 3️⃣ Открыть в браузере
```
http://localhost:5173
```

## 📸 Добавление изображений

**ВАЖНО!** Добавьте свои изображения в `public/images/`:
- `portfolio1.jpg` - Дашборд аналитики (1200x750px)
- `portfolio2.jpg` - IT компания (1200x750px)
- `portfolio3.jpg` - Бизнес-консалтинг (1200x750px)
- `portfolio4.jpg` - Финансовый сервис (1200x750px)

📖 Подробная инструкция: `IMAGES-GUIDE.md`

## 🔨 Доступные команды

| Команда | Описание |
|---------|----------|
| `npm install` | Установка зависимостей |
| `npm run dev` | Запуск dev-сервера (HMR) |
| `npm run build` | Production сборка |
| `npm run preview` | Превью production сборки |
| `npm run minify` | Минификация main.js → main.min.js |

## 🌐 Две версии на выбор

### React версия (рекомендуется)
✅ Запускается через `npm run dev`  
✅ Hot Module Replacement (HMR)  
✅ Оптимизированная сборка  
✅ React компоненты  

### Статическая версия
📄 Находится в `public/index.html`  
📄 Можно открыть напрямую в браузере  
📄 Использует минифицированный `main.min.js`  

## 🎨 Особенности дизайна

### От Variant 7 (Parallax Modern)
- ✨ Hero с параллакс эффектом
- 🔄 Круговой loader с кольцами
- 📍 Навигация с эффектом при скролле
- 🖼️ Портфолио с slide-up при наведении

### От Variant 10 (Kinetic Scroll)
- 💳 Services с radial gradient hover
- 📞 Contacts с пульсирующей анимацией
- 🎭 Fade-in анимации (left, right, up)

### От Variant 9 (3D Particles)
- ⚛️ Canvas с движущимися частицами
- 🔗 Линии связи между частицами
- 🎯 Интерактивный particle эффект

## 🎨 Цветовая палитра

```css
--primary: #ff6b6b;    /* 🔴 Красный */
--secondary: #4ecdc4;  /* 🔵 Бирюзовый */
--accent: #ffe66d;     /* 🟡 Жёлтый */
--dark: #1a1a2e;       /* ⚫ Тёмный фон */
--darker: #16213e;     /* ⚫ Ещё темнее */
```

## 🪟 Windows формат (CRLF)

Все файлы созданы в формате CRLF (Windows).

Если нужна дополнительная конвертация:
```bash
convert-to-windows.bat
```

## 🏗️ Production сборка

### Создать сборку
```bash
npm run build
```

### Результат сборки
Все оптимизированные файлы будут в папке `dist/`

### Превью сборки
```bash
npm run preview
```

## 🐛 Решение проблем

### Порт занят
Если порт 5173 занят, Vite автоматически выберет другой (5174, 5175...).

### Изображения не отображаются
1. Проверьте, что файлы в `public/images/`
2. Проверьте имена файлов (должны быть точно: portfolio1.jpg, portfolio2.jpg и т.д.)
3. Используйте временные URL из Unsplash (см. IMAGES-GUIDE.md)

### Анимации не работают
1. Убедитесь, что main.js или main.min.js подключен
2. Откройте консоль браузера (F12) на наличие ошибок
3. Проверьте, что canvas элемент существует

## 📝 Кастомизация

### Изменить цвета
Отредактируйте переменные в `public/main.css`:
```css
:root {
    --primary: #ff6b6b;    /* Ваш цвет */
    --secondary: #4ecdc4;  /* Ваш цвет */
    --accent: #ffe66d;     /* Ваш цвет */
}
```

### Изменить тексты
Отредактируйте `src/App.jsx` или `public/index.html`

### Изменить анимации
Отредактируйте `public/main.js` и запустите:
```bash
npm run minify
```

## 📞 Контакты в проекте

Текущие контакты в дизайне:
- 📱 Телефон: +7 900 123-45-67
- 📧 Email: info@clxite.ru
- 💬 Telegram: @clxite

Измените их в `src/App.jsx` или `public/index.html`

## 📚 Дополнительная документация

- `README.md` - Полная документация проекта
- `IMAGES-GUIDE.md` - Инструкции по работе с изображениями
- `public/images/README.md` - Информация об изображениях

## 🤝 Поддержка

Если возникли вопросы:
1. Прочитайте README.md
2. Прочитайте IMAGES-GUIDE.md
3. Проверьте консоль браузера (F12)

---

**Создано на основе variant11-custom-mix.html**  
© 2026 CLXITE. Все права защищены.

**Технологии:** React 19, Vite 8, Vanilla JavaScript, CSS3

# CLXITE Project - Итоговая структура

## 📁 Полная структура проекта

```
clxite-project/
│
├── 📂 public/                      # Статические файлы (доступны через /)
│   ├── 📂 images/                  # Папка для изображений
│   │   ├── favicon.svg            # ✅ Иконка сайта
│   │   ├── logo.png               # ⚠️ ДОБАВЬТЕ: Логотип (опционально)
│   │   ├── portfolio1.jpg         # ⚠️ ДОБАВЬТЕ: Изображение проекта 1
│   │   ├── portfolio2.jpg         # ⚠️ ДОБАВЬТЕ: Изображение проекта 2
│   │   ├── portfolio3.jpg         # ⚠️ ДОБАВЬТЕ: Изображение проекта 3
│   │   ├── portfolio4.jpg         # ⚠️ ДОБАВЬТЕ: Изображение проекта 4
│   │   └── README.md              # ✅ Инструкции по изображениям
│   │
│   ├── index.html                  # ✅ Статическая версия HTML
│   ├── main.css                    # ✅ Все стили проекта
│   └── main.js                     # ✅ JavaScript
│
├── 📂 src/                         # React исходники
│   ├── App.jsx                     # ✅ Главный React компонент
│   ├── App.css                     # ✅ Стили для App (минимальные)
│   ├── index.css                   # ✅ Глобальные стили (сброшены)
│   └── main.jsx                    # ✅ Точка входа React
│
├── 📂 instructions/                # Документация
│   ├── README.md                   # ✅ Полная документация
│   ├── QUICKSTART.md               # ✅ Быстрый старт
│   ├── IMAGES-GUIDE.md             # ✅ Инструкции по изображениям
│   ├── PROJECT-STRUCTURE.md        # ✅ Этот файл
│   └── PROJECT-READY.md            # ✅ Статус готовности проекта
│
├── 📂 node_modules/                # Зависимости (создаётся автоматически)
│
├── .gitignore                      # ✅ Git ignore
├── .oxlintrc.json                  # ✅ Конфиг линтера
├── BUILD.bat                       # ✅ Создать production сборку
├── BUILD-PREVIEW.bat               # ✅ Превью production сборки
├── convert-to-windows.bat          # ✅ Конвертация в CRLF (Windows)
├── index.html                      # ✅ Корневой HTML для Vite
├── package.json                    # ✅ Зависимости и скрипты
├── package-lock.json               # ✅ Lock файл npm
├── START.bat                       # ✅ Быстрый запуск dev-сервера
├── START-HERE.txt                  # ✅ Начальная инструкция
└── vite.config.js                  # ✅ Конфигурация Vite
```

## 🎯 Основные файлы

### HTML
- `public/index.html` - Статическая версия (можно открыть напрямую)
- `index.html` - Корневой HTML для React (используется Vite)

### CSS
- `public/main.css` - Все стили проекта

### JavaScript
- `public/main.js` - JavaScript (анимации, частицы)
- `src/App.jsx` - React компонент

### Документация (папка instructions/)
- `README.md` - Полная документация
- `QUICKSTART.md` - Быстрый старт
- `IMAGES-GUIDE.md` - Инструкции по изображениям
- `PROJECT-STRUCTURE.md` - Этот файл
- `PROJECT-READY.md` - Статус готовности
- `CONTACT-FORM-README.md` - Быстрый старт формы обратной связи
- `CONTACT-FORM-SETUP.md` - Настройка отправки email

### Утилиты
- `START.bat` - Запустить dev-сервер
- `BUILD.bat` - Создать production сборку
- `BUILD-PREVIEW.bat` - Превью production
- `convert-to-windows.bat` - Конвертация в CRLF

## 🚀 Быстрые команды

### Через .bat файлы (Windows)
```bash
START.bat              # Запуск dev-сервера
BUILD.bat              # Production сборка
BUILD-PREVIEW.bat      # Превью сборки
```

### Через npm
```bash
npm install            # Установка зависимостей
npm run dev            # Dev-сервер
npm run build          # Production сборка
npm run preview        # Превью сборки
```

## 📂 Подробное описание папок

### public/
Содержит статические файлы, доступные через корневой путь `/`.

**Особенности:**
- Файлы не обрабатываются Vite
- Доступны напрямую в браузере
- Используются и в React, и в статической версии

**Файлы:**
- `index.html` - Статическая версия сайта (работает без сборки)
- `main.css` - Все стили (одним файлом)
- `main.js` - JavaScript для анимаций и интерактива

**Папка images/:**
- Место для всех изображений проекта
- `favicon.svg` - иконка сайта
- `portfolio*.jpg` - изображения портфолио (нужно добавить)
- `logo.png` - логотип (опционально)

### src/
Содержит React исходники.

**Файлы:**
- `main.jsx` - Точка входа, рендерит App
- `App.jsx` - Главный компонент, загружает внешние CSS/JS
- `App.css` - Минимальные стили (почти пустой)
- `index.css` - CSS reset

### instructions/
Вся документация проекта.

**Файлы:**
- `README.md` - Полное описание проекта
- `QUICKSTART.md` - Быстрый старт для новичков
- `IMAGES-GUIDE.md` - Как добавлять изображения
- `PROJECT-STRUCTURE.md` - Структура (этот файл)
- `PROJECT-READY.md` - Чек-лист готовности

## 🔄 Две версии сайта

### 1. React версия (рекомендуется для разработки)
```
Запуск:  START.bat или npm run dev
URL:     http://localhost:5173
Файлы:   index.html → src/main.jsx → src/App.jsx
```

**Преимущества:**
- Hot Module Replacement (HMR)
- Быстрая разработка
- React компоненты
- Vite dev-сервер

### 2. Статическая версия
```
Запуск:  Просто откройте public/index.html в браузере
Файлы:   public/index.html + public/main.css + public/main.js
```

**Преимущества:**
- Работает без сборки
- Простое тестирование
- Можно отправить файл заказчику

## 📦 package.json

### Скрипты
```json
{
  "scripts": {
    "dev": "vite",           // Dev-сервер на порту 5173
    "build": "vite build",   // Production сборка в dist/
    "lint": "oxlint",        // Линтер кода
    "preview": "vite preview" // Превью production сборки
  }
}
```

### Зависимости
- `react` - UI библиотека
- `react-dom` - React для DOM
- `vite` - Сборщик
- `@vitejs/plugin-react` - Плагин React для Vite
- `oxlint` - Быстрый линтер

## 🎨 Файлы стилей

### public/main.css
Единый файл со всеми стилями проекта.

**Содержит:**
- CSS переменные (цвета, шрифты)
- Стили всех секций (hero, services, portfolio, contacts)
- Анимации (@keyframes)
- Адаптивность (@media queries)

**Размер:** ~15-20 KB (несжатый)

### src/index.css
Минимальный CSS reset для React версии.

### src/App.css
Практически пустой файл (можно использовать для дополнительных стилей).

## 📜 Файлы JavaScript

### public/main.js
Весь JavaScript для анимаций и интерактивности.

**Функции:**
- Particle canvas (анимация частиц на фоне)
- Loader (анимация загрузки)
- Навигация (скролл и фиксация)
- Fade-in анимации (IntersectionObserver)
- Service cards hover эффекты
- Плавная прокрутка

**Размер:** ~5-7 KB (несжатый)

### src/App.jsx
React компонент, который:
1. Динамически загружает `main.css`
2. Динамически загружает `main.js`
3. Рендерит всю структуру HTML

## 🖼️ Изображения

### Что нужно добавить в `public/images/`

1. **portfolio1.jpg** - Дашборд аналитики
2. **portfolio2.jpg** - IT компания
3. **portfolio3.jpg** - Бизнес-консалтинг
4. **portfolio4.jpg** - Финансовый сервис
5. **logo.png** (опционально) - Логотип

**Рекомендации:**
- Формат: JPG
- Размер: 1200x750px
- Качество: 80-90%
- Оптимизированные (TinyPNG, ImageOptim)

📖 Подробнее: [IMAGES-GUIDE.md](IMAGES-GUIDE.md)

## 🪟 Batch-файлы

### START.bat
```batch
npm install
npm run dev
```
Устанавливает зависимости и запускает dev-сервер.

### BUILD.bat
```batch
npm run build
```
Создаёт production сборку в папке `dist/`.

### BUILD-PREVIEW.bat
```batch
npm run build
npm run preview
```
Создаёт сборку и запускает превью на порту 4173.

### convert-to-windows.bat
```batch
Конвертирует все файлы в CRLF (Windows формат)
```

## 🔧 Конфигурация

### vite.config.js
Конфигурация Vite с плагином React.

### .oxlintrc.json
Настройки линтера (отключены некоторые правила).

### .gitignore
Игнорирует:
- node_modules/
- dist/
- .DS_Store
- и др.

## 🎯 Следующие шаги

1. ✅ Структура создана
2. ⬜ Добавьте изображения в `public/images/`
3. ⬜ Запустите проект: `START.bat`
4. ⬜ Проверьте все секции
5. ⬜ Измените контакты на свои
6. ⬜ Создайте production сборку: `BUILD.bat`

## 📚 Дополнительная информация

- [README.md](README.md) - Полная документация
- [QUICKSTART.md](QUICKSTART.md) - Быстрый старт
- [IMAGES-GUIDE.md](IMAGES-GUIDE.md) - Работа с изображениями
- [PROJECT-READY.md](PROJECT-READY.md) - Статус готовности

---

© 2026 CLXITE. Все права защищены.

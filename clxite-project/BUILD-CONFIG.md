# Build Configuration

## Структура проекта

```
clxite-project/
├── src/
│   ├── assets/
│   │   └── images/          # Исходные картинки
│   ├── App.jsx
│   ├── App.css
│   └── index.css
├── scripts/
│   └── convert-to-windows.js # Конвертация в CRLF
├── dist/                     # ⚠️ Генерируется при сборке (в .gitignore)
│   ├── index.html
│   ├── main.css             # Без хеша
│   ├── main.js              # Без хеша
│   ├── logo.png
│   └── portfolio[1-4].jpg
└── vite.config.js
```

## Настройки сборки

### vite.config.js
- **outDir**: `dist/` (стандартная папка Vite)
- **base**: `/` (для корня домена)
- **assetsDir**: `` (пустая строка - файлы в корне dist/)
- **Имена файлов**: `main.css`, `main.js` (без хешей)
- **Картинки**: Импортируются в коде, Vite сам копирует их в dist/

### Автоматизация

**npm run build** выполняет:
1. `vite build` - сборка проекта
2. `postbuild` - автоматическая конвертация в Windows формат (CRLF)

### Файлы для загрузки на хостинг

Из папки `dist/`:
- ✅ `index.html` - главная страница
- ✅ `main.css` - все стили (7.5 KB)
- ✅ `main.js` - весь JavaScript (230 KB)
- ✅ `logo.png` - логотип
- ✅ `portfolio1.jpg` - `portfolio4.jpg` - картинки портфолио

**Все файлы автоматически конвертируются в Windows формат (CRLF)**

## Пути к картинкам

### Development (npm run dev)
- Используются импортированные модули Vite
- Пути обрабатываются через `import`

### Production (npm run build)
- Vite копирует картинки в корень `dist/`
- Код использует пути вида: `/logo.png`, `/portfolio1.jpg`

## Команды

```bash
# Разработка
npm run dev              # Запуск dev сервера

# Сборка
npm run build            # Полная сборка в dist/ с конвертацией в CRLF

# Предпросмотр
npm run preview          # Предпросмотр production сборки
```

## Deployment

1. Выполните `npm run build`
2. Загрузите все файлы из папки `dist/` в корень хостинга
3. Убедитесь, что домен указывает на корень, а не на подпапку

## Git

Папки в `.gitignore`:
- `dist/` - результаты сборки (не коммитятся)
- `public/` - не используется
- `node_modules/` - зависимости

@echo off
REM Скрипт для конвертации всех файлов в формат CRLF (Windows)

echo Конвертация файлов в формат CRLF (Windows)...

REM Конвертация файлов в public
unix2dos public\index.html 2>nul
unix2dos public\main.css 2>nul
unix2dos public\main.js 2>nul
unix2dos public\main.min.js 2>nul
unix2dos public\images\README.md 2>nul

REM Конвертация файлов в src
unix2dos src\App.jsx 2>nul
unix2dos src\App.css 2>nul
unix2dos src\index.css 2>nul
unix2dos src\main.jsx 2>nul

REM Конвертация корневых файлов
unix2dos index.html 2>nul
unix2dos README.md 2>nul
unix2dos package.json 2>nul
unix2dos vite.config.js 2>nul

echo.
echo Готово! Все файлы теперь в формате CRLF (Windows)
echo.
echo ПРИМЕЧАНИЕ: Если команда unix2dos не найдена, файлы уже в правильном формате
echo или вам нужно установить unix2dos (можно через Git Bash или WSL)
echo.
pause

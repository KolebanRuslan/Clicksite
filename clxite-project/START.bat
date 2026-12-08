@echo off
title CLXITE Project - Quick Start

echo.
echo ========================================
echo   CLXITE Project - React + Vite
echo ========================================
echo.

REM Check node_modules
if not exist "node_modules" (
    echo Installing dependencies...
    echo.
    call npm install
    if errorlevel 1 (
        echo.
        echo Error installing dependencies!
        pause
        exit /b 1
    )
    echo.
    echo Dependencies installed!
    echo.
)

echo Starting dev server...
echo.
echo Project will be available at: http://localhost:5173
echo.
echo Press Ctrl+C to stop
echo.
echo ========================================
echo.

REM Start dev server
call npm run dev

pause

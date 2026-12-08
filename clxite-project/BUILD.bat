@echo off
title CLXITE Project - Production Build

echo.
echo ========================================
echo   CLXITE Project - Production Build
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

echo Building production version...
echo.

REM Build
call npm run build
if errorlevel 1 (
    echo.
    echo Build error!
    pause
    exit /b 1
)

echo.
echo ========================================
echo   Production build ready!
echo ========================================
echo.
echo Files are in: dist\
echo.
echo To preview: npm run preview
echo    or run: BUILD-PREVIEW.bat
echo.
echo ========================================
echo.
pause

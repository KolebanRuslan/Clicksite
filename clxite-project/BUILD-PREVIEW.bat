@echo off
title CLXITE Project - Preview Production

echo.
echo ========================================
echo   CLXITE Project - Preview Production
echo ========================================
echo.

REM Check dist folder
if not exist "dist" (
    echo Production build not found!
    echo.
    echo Building...
    call npm run build
    if errorlevel 1 (
        echo.
        echo Build error!
        pause
        exit /b 1
    )
    echo.
)

echo Starting preview server...
echo.
echo Project will be available at: http://localhost:4173
echo.
echo Press Ctrl+C to stop
echo.
echo ========================================
echo.

REM Start preview
call npm run preview

pause

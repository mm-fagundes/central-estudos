@echo off
chcp 65001 >nul
cd /d "%~dp0"
where git >nul 2>nul || (echo Git nao encontrado. Instale o Git for Windows e rode de novo. & pause & exit /b 1)
if exist ".git" (echo O repositorio ja foi iniciado. & pause & exit /b 0)
git init -b main
git add .
git commit -m "Central de Estudos: versao inicial"
echo.
echo Pronto. Para enviar ao GitHub: git remote add origin URL ^&^& git push -u origin main
pause

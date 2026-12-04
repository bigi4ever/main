@echo off
chcp 65001 >nul
cd /d "%~dp0"
if not exist .venv (
    echo First run: installing...
    python -m venv .venv || (echo Python not found. Install it from https://www.python.org/downloads/ and tick "Add to PATH". & pause & exit /b 1)
    .venv\Scripts\python -m pip install --upgrade pip >nul
    .venv\Scripts\python -m pip install -r requirements.txt || (pause & exit /b 1)
)
start "" .venv\Scripts\pythonw -m stock_ranker

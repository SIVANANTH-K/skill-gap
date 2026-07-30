@echo off
REM Ensure changes are local
setlocal
cd /d "%~dp0"

REM Check if venv exists
if not exist "venv\Scripts\python.exe" (
    echo Virtual environment not found or incorrect path!
    echo Please make sure you have run: python -m venv venv and then pip install -r requirements.txt
    exit /b 1
)

echo.
echo ==========================================================
echo Running Data Generation...
echo ==========================================================
venv\Scripts\python.exe data_generator.py
if errorlevel 1 (
    echo Error running data_generator.py
    exit /b 1
)

echo.
echo ==========================================================
echo Training Model...
echo ==========================================================
venv\Scripts\python.exe train.py
if errorlevel 1 (
    echo Error running train.py
    exit /b 1
)

echo.
echo ==========================================================
echo Testing Prediction...
echo ==========================================================
venv\Scripts\python.exe predict.py "Python, SQL, Machine Learning"
if errorlevel 1 (
    echo Error running predict.py
    exit /b 1
)

echo.
echo ==========================================================
echo All ML scripts executed successfully!
echo ==========================================================
pause

@echo off
cd /d "%~dp0"
if exist ".venv\Scripts\python.exe" (
  ".venv\Scripts\python.exe" src\utils\astra_server.py
) else (
  python -c "import sys" >nul 2>&1
  if errorlevel 1 (
    py -3 src\utils\astra_server.py
  ) else (
    python src\utils\astra_server.py
  )
)
if errorlevel 1 (
  echo Python 3.11+ diperlukan untuk NaraRouter. Membuka mode offline.
  start "" "%~dp0astra\index.html"
  pause
)

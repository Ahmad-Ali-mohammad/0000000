@echo off
REM Start AdaptiveFi Application
echo.
echo Starting AdaptiveFi Application...
echo.

REM Run PowerShell script
powershell -ExecutionPolicy Bypass -File "%~dp0start.ps1"

pause

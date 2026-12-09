@echo off
title SIAD Mess - Admin PowerShell Console
echo Launching SIAD Mess Restricted Admin Console...
powershell -ExecutionPolicy Bypass -File "%~dp0admin-cli.ps1"
pause

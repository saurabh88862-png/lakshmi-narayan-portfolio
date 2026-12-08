@echo off
cd /d "%~dp0"
start "" http://localhost:5173
"C:\Users\NARAYAN\nodejs-portable\node-v26.14.0-win-x64\node.exe" dev.mjs

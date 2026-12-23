@echo off
title Precizen Engineering Redesign — Local Server
cd /d "%~dp0"
where node >nul 2>nul
if %ERRORLEVEL%==0 (
  echo Starting Node.js server at http://localhost:3000 ...
  start "" "http://localhost:3000/"
  node server.js
  goto :eof
)
where python >nul 2>nul
if %ERRORLEVEL%==0 (
  echo Node.js not found. Starting Python static server at http://localhost:3000 ...
  echo Note: Form API storage (/api/enquiry) requires Node.js server.js.
  start "" "http://localhost:3000/"
  python -m http.server 3000
  goto :eof
)
echo Neither Node.js nor Python was found. Opening index.html directly...
start "" "%~dp0index.html"
pause

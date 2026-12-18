@echo off
setlocal
pushd "%~dp0" || exit /b 1

where npm.cmd >nul 2>&1
if errorlevel 1 (
    echo Node.js and npm are required. Install Node.js, then try again.
    goto failed
)

if not exist "node_modules\" (
    echo Installing dependencies...
    call npm.cmd ci
    if errorlevel 1 goto failed
)

echo Starting the local server. Press Ctrl+C to stop.
call npm.cmd run dev -- --host 127.0.0.1
if errorlevel 1 goto failed

popd
exit /b 0

:failed
echo Could not start the local server. See the error above.
pause
popd
exit /b 1

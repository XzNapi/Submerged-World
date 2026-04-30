@echo off
echo Creating SubmergedWorld.mcaddon...

REM Create temp directory
mkdir temp_addon 2>nul

REM Copy packs
xcopy behavior_pack temp_addon\behavior_pack\ /E /I /Y
xcopy resource_pack temp_addon\resource_pack\ /E /I /Y

REM Create mcaddon (it's just a zip with .mcaddon extension)
cd temp_addon
powershell Compress-Archive -Path behavior_pack,resource_pack -DestinationPath ..\SubmergedWorld.zip -Force
cd ..
ren SubmergedWorld.zip SubmergedWorld.mcaddon

REM Cleanup
rmdir /S /Q temp_addon

echo.
echo SubmergedWorld.mcaddon created!
echo Double-click the .mcaddon file to install in Minecraft.
pause
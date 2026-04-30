#!/bin/bash
echo "Creating SubmergedWorld.mcaddon..."

# Create temp directory
mkdir -p temp_addon

# Copy packs
cp -r behavior_pack temp_addon/
cp -r resource_pack temp_addon/

# Create mcaddon (it's just a zip with .mcaddon extension)
cd temp_addon
zip -r ../SubmergedWorld.mcaddon behavior_pack resource_pack
cd ..

# Cleanup
rm -rf temp_addon

echo ""
echo "SubmergedWorld.mcaddon created!"
echo "Import this file to Minecraft."
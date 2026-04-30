# Installation Guide - Submerged World Add-on

## Prerequisites
- Minecraft Bedrock Edition 1.21.0 or higher
- Access to game files (PC) or ability to import add-ons (Mobile/Console)

---

## Windows 10/11 Installation

### Step 1: Locate Minecraft Folders
1. Press `Win + R` to open Run dialog
2. Type `%localappdata%\Packages\Microsoft.MinecraftUWP_8wekyb3d8bbwe\LocalState\games\com.mojang\` and press Enter
3. You should see folders: `behavior_packs`, `resource_packs`, etc.

### Step 2: Install Behavior Pack
1. Copy the entire `behavior_pack` folder from this add-on
2. Paste it into the `behavior_packs` folder
3. Rename if needed (e.g., `submerged_world_bp`)

### Step 3: Install Resource Pack
1. Copy the entire `resource_pack` folder from this add-on
2. Paste it into the `resource_packs` folder
3. Rename if needed (e.g., `submerged_world_rp`)

### Step 4: Create World
1. Launch Minecraft Bedrock Edition
2. Click "Play" → "Create New" → "Create New World"
3. Scroll to "Behavior Packs" → "My Packs"
4. Find "Submerged World - Behavior Pack" → Click "Activate"
5. Scroll to "Resource Packs" → "My Packs"
6. Find "Submerged World - Resource Pack" → Click "Activate"
7. Go to "Experiments" section
8. **CRITICAL**: Enable "Beta APIs" toggle
9. Accept the warning about experimental features
10. Click "Create" to generate the world

---

## Mobile (iOS/Android) Installation

### Step 1: Download/Transfer Files
1. Download the `.mcaddon` file or transfer the pack folders to your device
2. If using folders, use a file manager app

### Step 2: Import Add-on
**If you have .mcaddon file:**
1. Tap the `.mcaddon` file in your file manager
2. Choose "Open with Minecraft"
3. Minecraft will import automatically

**If you have folders:**
1. Navigate to: `Android/data/com.mojang.minecraftpe/files/games/com.mojang/`
2. Copy `behavior_pack` folder into `behavior_packs/`
3. Copy `resource_pack` folder into `resource_packs/`

### Step 3: Create World
1. Open Minecraft
2. Tap "Play" → "Create New" → "Create New World"
3. Tap "Behavior Packs" → Activate "Submerged World - Behavior Pack"
4. Tap "Resource Packs" → Activate "Submerged World - Resource Pack"
5. Enable "Beta APIs" in Experiments
6. Tap "Create"

---

## Console (Xbox/PlayStation/Switch) Installation

### Step 1: Import Add-on
**Method A - Direct Download:**
1. If available, download from Minecraft Marketplace or trusted source
2. Add-on will auto-install

**Method B - USB Transfer (Xbox/PlayStation):**
1. Copy pack folders to USB drive
2. Navigate to Xbox/PS file explorer
3. Copy to Minecraft's add-on directory
4. Restart Minecraft

**Method C - Realm Transfer:**
1. Upload packs to a Realm from PC
2. Join the Realm from console
3. Packs will download automatically

### Step 2: Create World
1. Go to "Play" → "Create New World"
2. Navigate to add-on sections
3. Activate both packs
4. Enable "Beta APIs" in Experiments
5. Create the world

---

## Realms Installation

### For Realm Owners:
1. Open Minecraft and go to "Play" → "Realms"
2. Select your Realm → Click "Edit"
3. Click "Resource Packs" or "Behavior Packs"
4. Upload both packs
5. **Important**: Enable "Experimental Features" for the Realm
6. Click "Replace World" or create new world with packs active

### For Realm Members:
- Packs will download automatically when joining
- No manual installation needed
- Realm owner must enable experimental features

---

## Verification

### Check Installation Success:
1. Create a test world with both packs
2. Load into the world
3. You should see:
   - Welcome message in chat: "=== SUBMERGED WORLD ==="
   - Water breathing effect icon
   - World flooded with water at surface
4. Type `!wb` to test commands
5. Check that plants/crops don't break when you place them underwater

### If Something's Wrong:
- No water breathing? Type `!wb` or `!waterbreathing` in chat
- Plants breaking? Ensure Beta APIs are enabled
- World not flooded? This only works in NEW chunks - delete world and recreate
- Script errors? Check that Beta APIs experimental toggle is ON

---

## Updating the Add-on

### To Update to New Version:
1. Delete old version from `behavior_packs` and `resource_packs` folders
2. Install new version using steps above
3. **IMPORTANT**: Create a NEW world - existing worlds may have issues
4. Alternatively, deactivate old packs in world settings, activate new ones, then reload

### Preserve Existing Worlds:
- Worlds created with v1.0 should work with updates
- Back up your world first: Settings → Game → Scroll down → Export World
- If issues occur, revert to old add-on version

---

## Troubleshooting

### "Unable to import pack"
- Ensure manifest.json has valid UUIDs
- Check that format_version is correct
- Verify file structure is intact

### "Pack is incompatible"
- Update Minecraft to 1.21.0 or higher
- Check min_engine_version in manifest.json

### "Beta APIs not available"
- Update to latest Minecraft version
- Beta APIs are required for scripting features

### World crashes or won't load
- Disable other add-ons that modify water or biomes
- Ensure you're not using too many heavy add-ons simultaneously
- Try creating a flat world first to test

### No underwater fog/effects
- Resource pack not activated correctly
- Reinstall resource pack
- Check that resource pack is above other packs in priority list

---

## Uninstallation

### Remove from World:
1. Open world → Settings → Behavior Packs → Deactivate
2. Settings → Resource Packs → Deactivate
3. Reload the world (existing terrain stays modified)

### Complete Removal:
1. Deactivate from all worlds
2. Delete folders from `behavior_packs` and `resource_packs` directories
3. Restart Minecraft

---

## Additional Help

For issues not covered here:
- Check README.md for feature documentation
- Verify all experimental toggles are enabled
- Ensure no conflicting add-ons are active
- Try creating a fresh world with ONLY this add-on active
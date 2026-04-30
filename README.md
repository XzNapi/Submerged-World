# Submerged World Add-on for Minecraft Bedrock Edition 1.21

## Overview
This add-on transforms Minecraft into a fully submerged underwater world where all terrain generates beneath the ocean surface. Plants, crops, and trees grow normally underwater, and water physics apply throughout the world.

## Features

### 🌊 Core Mechanics
- **Elevated Sea Level**: World generates with sea level at Y=128, flooding all terrain
- **Underwater Plant Growth**: All crops, plants, and trees grow normally underwater
- **Water-Resistant Blocks**: Water cannot destroy crops, torches, redstone, or other normally water-sensitive blocks
- **Swimming Physics**: Players and entities always use swimming movement mechanics

### 🎮 Gameplay Features
- **Auto Water Breathing**: Players receive water breathing effect on spawn
- **Custom Commands**:
  - `!waterbreathing` or `!wb` - Toggle water breathing effect
  - `!nightvision` or `!nv` - Toggle night vision for better underwater visibility
- **Protected Blocks**: 40+ block types protected from water destruction

### 🌍 World Generation
- Normal terrain generation (biomes, structures, caves)
- All generation occurs underwater
- Surface at Y=128 creates deep ocean environment
- Trees, grass, and vegetation spawn naturally beneath water

## Installation

### Method 1: Direct Import
1. Download both `behavior_pack` and `resource_pack` folders
2. Copy `behavior_pack` to: `%localappdata%\Packages\Microsoft.MinecraftUWP_8wekyb3d8bbwe\LocalState\games\com.mojang\behavior_packs\`
3. Copy `resource_pack` to: `%localappdata%\Packages\Microsoft.MinecraftUWP_8wekyb3d8bbwe\LocalState\games\com.mojang\resource_packs\`
4. Launch Minecraft and create a new world
5. Under "Behavior Packs", activate "Submerged World - Behavior Pack"
6. Under "Resource Packs", activate "Submerged World - Resource Pack"
7. Enable "Beta APIs" in Experiments section
8. Create the world

### Method 2: .mcaddon File
1. Combine both packs into a single .mcaddon file
2. Double-click the .mcaddon file
3. Minecraft will automatically import both packs
4. Follow steps 4-8 from Method 1

## Technical Details

### Protected Block Types
The following blocks are protected from water destruction:
- **Crops**: Wheat, Carrots, Potatoes, Beetroot, Melons, Pumpkins
- **Plants**: Flowers, Grass, Saplings, Mushrooms, Berry Bushes
- **Nether Plants**: Crimson/Warped Fungi, Roots, Nether Sprouts
- **Redstone**: Wire, Torches, Buttons, Levers, Rails, Tripwire
- **Aquatic**: Kelp, Seagrass, Sea Pickles
- **Other**: Torches, Sugar Cane, Cactus, Bamboo, Cave Vines

### Script System
The behavior pack uses the Minecraft Bedrock Scripting API to:
- Monitor player surroundings (8-block radius)
- Prevent water from updating/destroying protected blocks
- Manage status effects (water breathing, night vision)
- Handle custom chat commands
- Welcome players with instructions

### Performance
- **Update Frequency**: 1 second (20 ticks)
- **Check Radius**: 8 blocks around each player
- **Optimized**: Only active near players, minimal overhead

## Compatibility
- **Minecraft Version**: 1.21.0+
- **Platform**: Bedrock Edition (Windows, Mobile, Console, Switch)
- **Multiplayer**: Fully compatible
- **Realms**: Compatible (requires realm owner to enable experimental features)
- **Other Add-ons**: Generally compatible unless they modify water mechanics or biomes

## Configuration

### Adjusting Sea Level
Edit `behavior_pack/biomes/submerged_plains.json`:
```json
"sea_level": 128  // Change this value (64 = normal, 256 = max)
```

### Adding More Protected Blocks
Edit `behavior_pack/scripts/main.js` and add block IDs to `WATER_RESISTANT_BLOCKS` array:
```javascript
const WATER_RESISTANT_BLOCKS = [
  'minecraft:your_block_here',
  // ... existing blocks
];
```

### Disabling Auto Water Breathing
Comment out lines 84-89 in `behavior_pack/scripts/main.js`

## Known Limitations

1. **Water Still Flows**: Water physics remain active, but protected blocks won't break
2. **Chunk Loading**: Very distant blocks (beyond loaded chunks) won't be protected until a player approaches
3. **Performance**: Large multiplayer servers may experience minor lag with many players spread across the world
4. **Mob Spawning**: Some mobs may behave oddly or not spawn properly underwater
5. **Structure Generation**: Some structures (like villages) may generate awkwardly underwater

## Troubleshooting

### Plants Still Breaking
- Ensure "Beta APIs" experimental toggle is enabled
- Verify the behavior pack is activated in world settings
- Check that the script is loading (look for console messages)

### No Water Breathing Effect
- Type `!waterbreathing` or `!wb` in chat to toggle
- Verify the behavior pack is active
- Check that you have cheats/permissions enabled

### World Not Flooded
- The biome changes only affect NEW chunks
- Delete existing world and create a new one
- Or travel to unexplored chunks (5000+ blocks away)

### Script Not Working
- Enable "Beta APIs" in world experiments
- Check Minecraft version is 1.21.0+
- Verify both packs are activated in world settings

## Credits
Created for underwater survival gameplay. Based on Minecraft Bedrock Edition scripting API and custom biome generation.

## License
Free to use and modify. Credit appreciated.

## Changelog

### v1.0.0 (Initial Release)
- Full world submersion with Y=128 sea level
- 40+ protected block types
- Water breathing and night vision commands
- Custom underwater fog and ambience
- Optimized player-radius protection system
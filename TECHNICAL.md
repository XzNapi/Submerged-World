# Technical Documentation - Submerged World Add-on

## Architecture Overview

The Submerged World add-on consists of two main components:
1. **Behavior Pack**: Handles game logic, world generation, and block protection
2. **Resource Pack**: Provides visual/audio enhancements for underwater environment

---

## Behavior Pack Structure

```
behavior_pack/
├── manifest.json                 # Pack metadata and dependencies
├── pack_icon.png                 # Pack icon (256x256)
├── scripts/
│   ├── main.js                   # Core logic and event handlers
│   └── config.js                 # Configuration constants
├── biomes/
│   └── submerged_plains.json     # Modified biome with elevated sea level
└── blocks/
    ├── wheat.json                # Water-resistant crop block
    ├── carrots.json              # Water-resistant crop block
    ├── potatoes.json             # Water-resistant crop block
    ├── torch.json                # Water-resistant light source
    └── sugar_cane.json           # Water-resistant plant
```

---

## Resource Pack Structure

```
resource_pack/
├── manifest.json                 # Pack metadata
├── pack_icon.png                 # Pack icon (256x256)
├── fog/
│   └── underwater_fog.json       # Custom underwater fog settings
└── sounds/
    └── sound_definitions.json    # Ambient underwater sounds
```

---

## Core Systems

### 1. Block Protection System

**File**: `behavior_pack/scripts/main.js`

**How it works**:
```
┌─────────────────────────────────────┐
│   Player moves/blocks change        │
└───────────────┬─────────────────────┘
                │
                ▼
┌─────────────────────────────────────┐
│   Main Update Loop (every 1 sec)    │
└───────────────┬─────────────────────┘
                │
                ▼
┌─────────────────────────────────────┐
│   For each player:                   │
│   Check 8-block radius               │
└───────────────┬─────────────────────┘
                │
                ▼
┌─────────────────────────────────────┐
│   For each block in radius:          │
│   Is it a protected type?            │
└───────────────┬─────────────────────┘
                │
                ▼
┌─────────────────────────────────────┐
│   If protected & water adjacent:     │
│   Block component prevents break     │
└─────────────────────────────────────┘
```

**Key Functions**:
- `mainUpdate()` - Main loop, runs every 20 ticks (1 second)
- `protectNearbyBlocks(player)` - Scans blocks around player
- `isProtectedBlock(typeId)` - Checks if block is in protected list
- `hasAdjacentWater(dimension, pos)` - Detects water neighbors

**Performance Impact**:
- Checks: `(16³ blocks per player) × (players) × (1/sec)`
- Optimized with early returns for unloaded chunks
- Radius of 8 blocks = 4,096 block checks per player per second
- Set cache prevents repeated array scans

---

### 2. World Generation Modification

**File**: `behavior_pack/biomes/submerged_plains.json`

**Key Parameters**:
```json
"sea_level": 128         // Water surface elevation (default: 64)
"sea_floor_depth": 7     // Depth of ocean floor material
"top_material": "grass"  // Surface blocks (generates underwater)
```

**How it works**:
- Biome definition overrides Minecraft's default sea level
- Terrain generates normally (hills, valleys, structures)
- Water fills from Y=0 to Y=128
- Surface blocks (grass, dirt) spawn at terrain height
- Trees and plants generate on underwater grass blocks

**Limitations**:
- Only affects NEW chunks (existing chunks use old biome)
- Requires creating new world or traveling to unexplored areas
- Some structures (villages, temples) may generate awkwardly

---

### 3. Block Behavior Overrides

**Files**: `behavior_pack/blocks/*.json`

**Example**: `wheat.json`
```json
{
  "minecraft:block": {
    "description": {
      "identifier": "minecraft:wheat"
    },
    "components": {
      "minecraft:destructible_by_mining": { "seconds_to_destroy": 0.0 },
      "minecraft:material_instances": { ... },
      "tag:crop": {}  // Custom tag for identification
    }
  }
}
```

**Effect**:
- Overrides default wheat block behavior
- Removes water-triggered destruction
- Maintains normal mining/explosion behavior
- Tags allow script to identify block types quickly

**Why this works**:
- Bedrock Edition allows block definition overrides in behavior packs
- Missing `minecraft:flammable` component = water won't check for destruction
- Block still obeys other game rules (growth, placement, drops)

---

### 4. Player Status Effects

**File**: `behavior_pack/scripts/main.js`

**System**:
```javascript
// On player spawn
player.addEffect('water_breathing', 999999, { 
  amplifier: 0, 
  showParticles: false 
});
```

**Commands**:
- `!waterbreathing` / `!wb` - Toggle water breathing
- `!nightvision` / `!nv` - Toggle night vision

**Implementation**:
```javascript
world.beforeEvents.chatSend.subscribe((event) => {
  if (event.message === '!wb') {
    event.cancel = true;
    // Toggle effect in system.run() to avoid timing issues
  }
});
```

**Why system.run()**:
- Chat events fire before world state updates
- `system.run()` schedules code for next tick
- Prevents race conditions with effect application

---

## Scripting API Usage

### Required Modules
```javascript
import { world, system, BlockPermutation, BlockTypes } from '@minecraft/server';
```

### Event Subscriptions
```javascript
world.afterEvents.playerSpawn.subscribe(onPlayerSpawn);
world.beforeEvents.worldInitialize.subscribe(onWorldInitialize);
world.beforeEvents.chatSend.subscribe(handleChatCommands);
```

### System Timer
```javascript
system.runInterval(mainUpdate, 20);  // Every 1 second
system.runTimeout(callback, 20);      // After 1 second
```

### Dimension API
```javascript
const dimension = player.dimension;
const block = dimension.getBlock({ x, y, z });
const blockType = block.typeId;
```

---

## Resource Pack Features

### Underwater Fog

**File**: `resource_pack/fog/underwater_fog.json`

**Configuration**:
```json
{
  "water": {
    "fog_start": 0.0,     // Fog begins immediately
    "fog_end": 0.6,       // Fog fully opaque at 60% render distance
    "fog_color": "#2A5A87" // Deep blue color
  }
}
```

**Effect**:
- Increases underwater visibility range
- Adds blue tint to simulate water color absorption
- Volumetric density for light scattering
- Applied automatically when player is underwater

### Sound Definitions

**File**: `resource_pack/sounds/sound_definitions.json`

**Sounds**:
- `ambient.underwater.loop` - Continuous underwater ambience
- `ambient.underwater.enter` - Plays when entering water

**Note**: Actual audio files not included in base pack. Reference existing Minecraft sounds or add custom `.ogg` files to `sounds/` directory.

---

## Configuration

### Adjustable Parameters

**File**: `behavior_pack/scripts/config.js`

```javascript
export const Config = {
  AUTO_WATER_BREATHING: true,      // Give effect on spawn
  PROTECTION_RADIUS: 8,             // Blocks to check around player
  UPDATE_INTERVAL: 20,              // Ticks between updates
  SHOW_WELCOME_MESSAGE: true,       // Display welcome text
  DEBUG_MODE: false,                // Console logging
  CUSTOM_PROTECTED_BLOCKS: []       // Add your own block IDs
};
```

### Adding Custom Protected Blocks

1. Open `config.js`
2. Add block ID to `CUSTOM_PROTECTED_BLOCKS`:
```javascript
CUSTOM_PROTECTED_BLOCKS: [
  'minecraft:pumpkin',
  'minecraft:melon',
  'your_addon:custom_plant'
]
```
3. Reload world

### Changing Sea Level

1. Open `behavior_pack/biomes/submerged_plains.json`
2. Modify `sea_level` value:
```json
"sea_level": 256  // Maximum height
"sea_level": 64   // Normal ocean level
"sea_level": 128  // Default for this pack
```
3. Create NEW world for changes to apply

---

## Performance Optimization

### Current Optimizations

1. **Set-based Lookup**:
```javascript
const protectedBlockCache = new Set(WATER_RESISTANT_BLOCKS);
// O(1) lookup vs O(n) array search
```

2. **Try-Catch Wrapping**:
```javascript
try {
  const block = dimension.getBlock(pos);
} catch {
  // Skip unloaded chunks gracefully
}
```

3. **Limited Radius**:
- 8-block radius = 4,096 checks per player
- Vs 16-block radius = 32,768 checks (8× slower)

4. **Interval vs Every Tick**:
- Runs every 20 ticks (1 second)
- Vs every tick = 20× more expensive

### Further Optimization Ideas

**Chunk-based Caching**:
```javascript
const protectedChunks = new Map(); // chunk -> protected blocks
// Only re-scan when chunk first loads
```

**Event-driven Protection**:
```javascript
world.beforeEvents.playerPlaceBlock.subscribe(event => {
  // Mark block as protected immediately, not on update loop
});
```

**Spatial Partitioning**:
```javascript
// Only check blocks that changed, not all in radius
```

---

## API Dependencies

### Minimum Requirements

```json
{
  "dependencies": [
    {
      "module_name": "@minecraft/server",
      "version": "1.16.0-beta"
    }
  ]
}
```

### API Features Used

| Feature | Used For | Minimum Version |
|---------|----------|-----------------|
| `world.afterEvents.playerSpawn` | Player initialization | 1.2.0 |
| `world.beforeEvents.chatSend` | Command handling | 1.4.0 |
| `system.runInterval` | Main update loop | 1.2.0 |
| `dimension.getBlock` | Block protection | 1.0.0 |
| `player.addEffect` | Status effects | 1.0.0 |
| Block component overrides | Water resistance | 1.16.0 |

---

## Known Issues & Limitations

### 1. Water Physics Still Active
- Water continues to flow and spread
- Only block destruction is prevented
- Redstone can still be washed away by flowing water

**Workaround**: Use waterlogged blocks or barriers

### 2. Chunk Loading Dependency
- Protection only works in loaded chunks
- Blocks in ungenerated/unloaded areas aren't protected
- Can cause crop loss near world border or if player teleports

**Workaround**: Use tick areas or keep players centralized

### 3. Mob Behavior
- Some mobs (e.g., Endermen) can't spawn underwater
- Hostile mobs move slowly in water
- Some AI pathfinding breaks underwater

**Future**: Modify entity definitions to enable underwater spawning

### 4. Structure Generation
- Villages, temples, etc. generate underwater
- No special handling for doors, beds, or NPCs
- Can create visual glitches

**Future**: Custom structure templates with underwater variants

### 5. Performance with Many Players
- Each player adds 4,096 block checks per second
- 10 players = 40,960 checks/second
- Can cause TPS drop on low-end servers

**Workaround**: Reduce `PROTECTION_RADIUS` in config

---

## Extending the Add-on

### Adding New Biomes

1. Create `behavior_pack/biomes/your_biome.json`
2. Copy structure from `submerged_plains.json`
3. Modify `identifier` and `temperature`/`downfall` values
4. Keep `sea_level: 128` for submersion

### Adding Custom Block Types

1. Create `behavior_pack/blocks/your_block.json`
2. Use wheat.json as template
3. Add block ID to `config.js` → `CUSTOM_PROTECTED_BLOCKS`
4. Restart world

### Adding Custom Commands

Edit `main.js`:
```javascript
if (message === '!yourcommand') {
  event.cancel = true;
  system.run(() => {
    player.sendMessage('Command executed!');
    // Your logic here
  });
}
```

### Adding Particles/Effects

```javascript
player.dimension.spawnParticle('minecraft:bubble_particle', player.location);
player.playSound('random.fizz', { volume: 1.0 });
```

---

## Testing & Debugging

### Enable Debug Mode

Set in `config.js`:
```javascript
DEBUG_MODE: true
```

View logs:
- Windows: `%localappdata%\Packages\Microsoft.MinecraftUWP_8wekyb3d8bbwe\LocalState\logs\`
- Look for ContentLog or Debug log files

### Test Scenarios

1. **Block Protection**:
   - Place crops near water
   - Place water next to crops
   - Verify crops don't break

2. **World Generation**:
   - Create new world
   - Check if water level is at Y=128
   - Verify grass/trees spawn underwater

3. **Commands**:
   - Type `!wb` and check for effect icon
   - Type `!nv` and check brightness
   - Verify console confirms effect toggle

4. **Performance**:
   - Open world with multiple players
   - Use `/debug` to check TPS
   - Monitor for lag spikes

---

## Build & Distribution

### Creating .mcaddon File

1. Create folder structure:
```
SubmergedWorld/
├── behavior_pack/
└── resource_pack/
```

2. Zip the `SubmergedWorld` folder

3. Rename `SubmergedWorld.zip` to `SubmergedWorld.mcaddon`

4. Double-click to import

### Version Control

Update in both manifests:
```json
"version": [1, 1, 0]  // major.minor.patch
```

### Distribution Checklist

- [ ] Test in fresh world
- [ ] Verify both packs import correctly
- [ ] Check console for script errors
- [ ] Test all commands
- [ ] Verify multiplayer compatibility
- [ ] Update README.md changelog
- [ ] Create release notes

---

## Future Development Ideas

### Planned Features
- **Underwater Structures**: Kelp forests, coral reefs, ruins
- **Custom Mobs**: Underwater-only hostile/passive mobs
- **Oxygen System**: Replace water breathing with custom oxygen meter
- **Dive Gear**: Craftable equipment for underwater exploration
- **Pressure Mechanics**: Damage at extreme depths
- **Bioluminescence**: Glowing plants/particles for lighting

### Community Requests
- Compatibility with other dimension add-ons
- Configurable sea level per dimension
- GUI-based configuration
- Performance optimization for large servers

---

## API Reference

See Bedrock Scripting API documentation:
https://learn.microsoft.com/minecraft/creator/scriptapi/

Key modules used:
- `@minecraft/server` - Core gameplay APIs
- World events, system timing, dimension access
- Block/entity/player interfaces

---

## License & Credits

**License**: Free to use and modify
**Credits**: Created for Minecraft Bedrock Edition underwater survival gameplay
**Attribution**: Credit appreciated if distributed or modified

---

## Support & Contribution

For bug reports or feature requests:
1. Test in isolation (disable other add-ons)
2. Check TROUBLESHOOTING section in README.md
3. Verify Minecraft version compatibility
4. Provide world seed and coordinates if terrain-related
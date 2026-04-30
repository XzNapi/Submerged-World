/**
 * Configuration file for Submerged World Add-on
 * Modify these values to customize the experience
 */

export const Config = {
  // Auto-effects on player spawn
  AUTO_WATER_BREATHING: true,
  WATER_BREATHING_DURATION: 999999, // In ticks (999999 = effectively permanent)
  
  AUTO_NIGHT_VISION: false,
  NIGHT_VISION_DURATION: 999999,
  
  // Block protection settings
  PROTECTION_RADIUS: 8, // Blocks around player to check (higher = more lag)
  UPDATE_INTERVAL: 20, // Ticks between updates (20 = 1 second)
  
  // Messages
  SHOW_WELCOME_MESSAGE: true,
  WELCOME_TITLE: '§b§l=== SUBMERGED WORLD ===§r',
  WELCOME_MESSAGE_1: '§3The entire world is underwater!§r',
  WELCOME_MESSAGE_2: '§7Plants and crops grow normally beneath the waves.§r',
  WELCOME_MESSAGE_3: '§7Use !wb for water breathing, !nv for night vision.§r',
  
  // Debug mode
  DEBUG_MODE: false, // Set to true to see console logs
  
  // Command prefixes
  COMMAND_PREFIX: '!',
  
  // Additional protected blocks (add custom block IDs here)
  CUSTOM_PROTECTED_BLOCKS: [
    // 'your_addon:custom_plant',
    // 'your_addon:custom_crop',
  ]
};

/**
 * Get full list of protected blocks
 */
export function getAllProtectedBlocks() {
  const baseBlocks = [
    'minecraft:wheat',
    'minecraft:carrots',
    'minecraft:potatoes',
    'minecraft:beetroot',
    'minecraft:melon_stem',
    'minecraft:pumpkin_stem',
    'minecraft:torchflower',
    'minecraft:pitcher_plant',
    'minecraft:red_flower',
    'minecraft:yellow_flower',
    'minecraft:tallgrass',
    'minecraft:double_plant',
    'minecraft:sapling',
    'minecraft:red_mushroom',
    'minecraft:brown_mushroom',
    'minecraft:crimson_fungus',
    'minecraft:warped_fungus',
    'minecraft:crimson_roots',
    'minecraft:warped_roots',
    'minecraft:nether_sprouts',
    'minecraft:sweet_berry_bush',
    'minecraft:cave_vines',
    'minecraft:sugar_cane',
    'minecraft:cactus',
    'minecraft:bamboo',
    'minecraft:kelp',
    'minecraft:seagrass',
    'minecraft:sea_pickle',
    'minecraft:torch',
    'minecraft:redstone_wire',
    'minecraft:lever',
    'minecraft:wooden_button',
    'minecraft:stone_button',
    'minecraft:tripwire',
    'minecraft:rail',
    'minecraft:powered_rail',
    'minecraft:detector_rail',
    'minecraft:activator_rail'
  ];
  
  return [...baseBlocks, ...Config.CUSTOM_PROTECTED_BLOCKS];
}
import { world, system } from "@minecraft/server";

const seedNames = {
  "outerwilds:planet_seed_timber_hearth": "Timber Hearth",
  "outerwilds:planet_seed_ember_twin": "Ember Twin",
  "outerwilds:planet_seed_brittle_hollow": "Brittle Hollow",
  "outerwilds:planet_seed_giants_deep": "Giant's Deep",
  "outerwilds:planet_seed_quantum_moon": "Quantum Moon"
};

function tell(player, message) {
  player.sendMessage(`§6[Outer Wilds]§r ${message}`);
}

function spawnShip(player) {
  const direction = player.getViewDirection();
  const location = {
    x: player.location.x + direction.x * 4,
    y: player.location.y + 1,
    z: player.location.z + direction.z * 4
  };
  const ship = player.dimension.spawnEntity("outerwilds:ship", location);
  tell(player, "Your ship is ready. Interact with it to board.");
  return ship;
}

function createPlanet(player, id, name) {
  const base = player.location;
  const center = { x: Math.floor(base.x), y: Math.max(70, Math.floor(base.y)), z: Math.floor(base.z) };
  const dimension = player.dimension;
  const palette = id.includes("timber") ? ["minecraft:grass_block", "minecraft:oak_log", "minecraft:oak_leaves"] : id.includes("ember") ? ["minecraft:red_sand", "minecraft:sandstone", "minecraft:orange_concrete"] : id.includes("brittle") ? ["minecraft:deepslate", "minecraft:amethyst_block", "minecraft:calcite"] : id.includes("giants") ? ["minecraft:blue_concrete", "minecraft:prismarine", "minecraft:sea_lantern"] : ["minecraft:stone", "minecraft:glow_lichen", "minecraft:yellow_concrete"];
  dimension.runCommand(`fill ${center.x - 8} ${center.y} ${center.z - 8} ${center.x + 8} ${center.y} ${center.z + 8} ${palette[0]}`);
  dimension.runCommand(`fill ${center.x - 6} ${center.y + 1} ${center.z - 6} ${center.x + 6} ${center.y + 1} ${center.z + 6} ${palette[1]}`);
  dimension.runCommand(`fill ${center.x - 3} ${center.y + 2} ${center.z - 3} ${center.x + 3} ${center.y + 4} ${center.z + 3} ${palette[2]}`);
  dimension.runCommand(`setblock ${center.x} ${center.y + 5} ${center.z} minecraft:glowstone`);
  tell(player, `${name} has been formed at your feet. Each seed creates a small themed worldlet.`);
}

world.afterEvents.itemUse.subscribe((event) => {
  const player = event.source;
  const id = event.itemStack.typeId;
  if (id === "outerwilds:ship_joystick") {
    spawnShip(player);
    return;
  }
  if (seedNames[id]) {
    system.run(() => createPlanet(player, id, seedNames[id]));
  }
});

world.afterEvents.playerSpawn.subscribe((event) => {
  if (!event.initialSpawn) return;
  system.run(() => tell(event.player, "Use /give @s outerwilds:ship_joystick to summon a rideable ship, or use a planet seed to create an exploration worldlet."));
});

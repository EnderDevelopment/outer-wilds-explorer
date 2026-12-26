# Minecraft Bedrock Add-on: Outer Wilds Planets & Ship

OuterWildsExplorer is a Minecraft Bedrock Edition add-on that brings a space-exploration theme inspired by Outer Wilds into your worlds: it adds a custom rideable exploration ship entity and five planet seed items (Timber Hearth, Ember Twin, Brittle Hollow, Giant's Deep, and Quantum Moon) that generate compact themed planet worldlets around the player. The add-on consists of a behavior pack with a script module and a resource pack with a custom ship geometry and item icons, so you can summon a controllable ship and build small exploration planets with a single item use.

## Install

1. Build the project so that the behavior pack (`OuterWilds_BP`) and resource pack (`OuterWilds_RP`) are packaged as a `.mcaddon` file (for example `OuterWildsPlanetsShip.mcaddon`).
2. Open the `.mcaddon` file on a device running Minecraft Bedrock Edition. Minecraft will import both packs automatically.
3. Create or edit a world and activate the behavior pack and the resource pack in the world settings.
4. Make sure experimental gameplay toggles are not required; the add-on targets recent Bedrock versions (minimum engine version 1.26.40).

## Use

1. Get the Ship Joystick with the command `/give @s outerwilds:ship_joystick`.
2. Use (right-click / long-press) the Ship Joystick item. A ship spawns about four blocks in front of you, and a chat message confirms it is ready.
3. Interact with the ship to board it. Use the standard vehicle movement controls to ride and steer it. Interact again or dismount as usual to leave.
4. Get a planet seed, for example `/give @s outerwilds:planet_seed_timber_hearth`. Seeds are also available for the other planets:
   - `/give @s outerwilds:planet_seed_ember_twin`
   - `/give @s outerwilds:planet_seed_brittle_hollow`
   - `/give @s outerwilds:planet_seed_giants_deep`
   - `/give @s outerwilds:planet_seed_quantum_moon`
5. Use a planet seed while standing where you want the planet. A compact themed worldlet (grass and trees for Timber Hearth, red sand for Ember Twin, deepslate and amethyst for Brittle Hollow, ocean-colored blocks with glowing lanterns for Giant's Deep, and stone with glowing details for the Quantum Moon) is built around and above your position, with a glowing beacon block at its peak.
6. On your first spawn in a world with the add-on active, a chat tip reminds you of the available items.

Note: the ship currently uses a vanilla boat texture reference for its custom model, and ride behavior follows standard Bedrock vehicle mechanics; test in your target version.

---

More Minecraft Bedrock add-on projects by EnderDevelopment: https://github.com/EnderDevelopment

Project page: https://dash.enderdevelopment.com/community/6548e359-6a98-490b-ba48-5084659bf631?utm_source=github&utm_medium=readme&utm_campaign=auto_publish&utm_content=6548e359-6a98-490b-ba48-5084659bf631

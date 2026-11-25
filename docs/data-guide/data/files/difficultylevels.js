// To let users open the HTML files directly without a local server, we need to eliminate any CORS requests like "fetch".
// Workaround is to place json into .js files and then load them via html script tags.
// https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS/Errors/CORSRequestNotHttp
files["difficultylevels"] = {
    "title": "difficultylevels.txt",
    "d2rExcel": {
        "freezeColumns": 1
    },
    "overview": "This file controls global parameters for game rules and how they work between each difficulty mode. Users cannot add new difficulty modes from this file.<br>Any column field name starting with \"*\" is considered a comment field and is not used by the game.",
    "fields": [
        {
            "name": "Name",
            "description": "This is a reference field to define the difficulty mode",
            "type": {
                "type": "comment",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "ResistPenalty",
            "description": "Defines the baseline starting point for a player character's resistances for Expansion mode",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "ResistPenaltyNonExpansion",
            "description": "Defines the baseline starting point for a player character's resistances for Non-Expansion mode",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "DeathExpPenalty",
            "description": "Modifies the percentage of current level experience lost when a player character dies. The loss is this percentage of the experience span of the character's current level (the experience needed to go from its current level to the next level), and the character can never drop below the experience needed for its current level (it cannot lose a level). There is no loss at character level 1, and no loss when the character is killed by another player or by a unit owned by another player.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "MonsterSkillBonus",
            "description": "Adds additional skill levels to skills used by monsters (defined from $!monstats!$)",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "MonsterFreezeDivisor",
            "description": "Divisor that affects all Freeze Length values on monsters. The attempted Freeze Length value is divided by this divisor to determine the actual Freeze Length. This value must not be 0 (the game asserts and then divides by zero).",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "MonsterColdDivisor",
            "description": "Divisor that affects all Cold Length values on monsters. The attempted Cold Length value is divided by this divisor to determine the actual Cold Length (minimum 1 frame). This value should not be 0: the game asserts, and if it continues the Cold Length is not divided.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "AiCurseDivisor",
            "description": "Divisor that affects all durations of Curses on monsters. The attempted Curse duration is divided by this divisor to determine the actual Curse duration. If this equals 0, then the duration is not divided.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "LifeStealDivisor",
            "description": "Divisor that affects the amount of Life Steal that player characters gain. The attempted Life Steal value is divided by this divisor to determine the actual Life Steal. This only applies when the attacker is a player (mercenaries and other monsters are not affected). If this equals 0, then the value is not divided.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "ManaStealDivisor",
            "description": "Divisor that affects the amount of Mana Steal that player characters gain. The attempted Mana Steal value is divided by this divisor to determine the actual Mana Steal. This only applies when the attacker is a player. If this equals 0, then the value is not divided.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "UniqueDamageBonus",
            "description": "Percentage modifier for the extra Damage and Attack Rating percent that Unique monsters get. The game takes the Unique monster damage and attack rating bonus values from $!monumod#constants!$ (rows 11 and 10), multiplies them by this percentage and adds the results to the monster as damage percent and attack rating percent.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "ChampionDamageBonus",
            "description": "Percentage modifier for a Champion monster's overall Damage and Attack Rating. This is applied after calculating the monster's other modifications.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "PlayerDamagePercentVSPlayer",
            "description": "Percentage modifier for the total damage a player deals to another player",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "PlayerDamagePercentVSMercenary",
            "description": "Percentage modifier for the total damage a player deals to another player's mercenary",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "PlayerDamagePercentVSPrimeEvil",
            "description": "Percentage modifier for the total damage a player deals to a Prime Evil boss",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "PlayerHitReactBufferVSPlayer",
            "description": "The frame length for the amount of time a player cannot be placed into another hit react from a player (25 frames = 1 second). A hit react (Get Hit, Block or Knockback animation) is only allowed when the player is not already in a hit-react mode and at least this many frames have passed since the player last entered one. This value is used when the attacker is a player.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "PlayerHitReactBufferVSMonster",
            "description": "The frame length for the amount of time a player cannot be placed into another hit react from a monster (25 frames = 1 second). A hit react (Get Hit, Block or Knockback animation) is only allowed when the player is not already in a hit-react mode and at least this many frames have passed since the player last entered one. This value is used for every attacker that is not a player (monsters, mercenaries and other units).",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "MercenaryDamagePercentVSPlayer",
            "description": "Percentage modifier for the total damage a player's mercenary deals to another player",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "MercenaryDamagePercentVSMercenary",
            "description": "Percentage modifier for the total damage a player's mercenary deals to another player's mercenary",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "MercenaryDamagePercentVSBoss",
            "description": "Percentage modifier for the total damage a player's mercenary deals to a boss monster",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "MercenaryMaxStunLength",
            "description": "The frame length for the maximum stun length allowed on a player's mercenary (25 Frames = 1 second). Any stun on a mercenary is lowered to this length; if this is 0 or less, mercenaries cannot be stunned. Stun lengths on any unit are also capped at 250 frames.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "PrimeEvilDamagePercentVSPlayer",
            "description": "Percentage modifier applied to the total damage a Prime Evil boss deals to a player",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "PrimeEvilDamagePercentVSMercenary",
            "description": "Percentage modifier for the total damage a Prime Evil boss deals to a player's mercenary",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "PrimeEvilDamagePercentVSPet",
            "description": "Percentage modifier for the total damage a Prime Evil boss deals to a player's pet",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "PetDamagePercentVSPlayer",
            "description": "Percentage modifier for the total damage a player's pet deals to another player",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "MonsterCEDamagePercent",
            "description": "Percentage modifier that affects how much damage is dealt to a player by a Monster's version of Corpse Explosion. For example, when certain monsters die and explode on death.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "MonsterFireEnchantExplosionDamagePercent",
            "description": "Percentage modifier that affects how much damage is dealt by a Monster's Fire Enchant explosion. The Fire Enchant death explosion uses the same Corpse Explosion functionality and this value is applied after the $!#MonsterCEDamagePercent!$ value: damage = base explosion damage * $!#MonsterCEDamagePercent!$ / 100 * this value / 100. The explosion then deals a random amount of fire damage between 60% and 100% of that result.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "StaticFieldMin",
            "description": "Percentage of a target's maximum Life at or below which the Sorceress Static Field skill can no longer deal damage. If the target's current Life is at or below this percentage of its maximum Life, Static Field does nothing to it; otherwise it removes its normal percentage of current Life (never killing the target). 0 means no threshold. This field only affects games in Expansion mode.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "GambleRare",
            "description": "The odds to obtain a Rare item from gambling, out of 100000. The game rolls one random number from 0 to 99999 for all three qualities: if it is below $!#GambleUnique!$ the item is Unique, else if it is below $!#GambleUnique!$ + $!#GambleSet!$ the item is Set, else if it is below $!#GambleUnique!$ + $!#GambleSet!$ + $!#GambleRare!$ the item is Rare; otherwise it is Magic. So each value is the chance out of 100000 for that quality.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "GambleSet",
            "description": "The odds to obtain a Set item from gambling, out of 100000. See $!#GambleRare!$ for how the roll is shared between the qualities.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "GambleUnique",
            "description": "The odds to obtain a Unique item from gambling, out of 100000. See $!#GambleRare!$ for how the roll is shared between the qualities.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "GambleUber",
            "description": "The odds to make the gambled item be an Exceptional Quality item. The game rolls a random number between 0 to 9999. This rolled number is then compared to the following formula: ([Item Level] - [Exceptional Item Level]) * [GambleUber] + 1, where [Exceptional Item Level] is the level of the item's Exceptional version. If the rolled number is less than this value, then the item becomes an Exceptional Quality item. If not, then the game rolls for upgrading it to Elite Quality instead (See $!#GambleUltra!$). This only happens in Expansion games.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "GambleUltra",
            "description": "The odds to make the gambled item be an Elite Quality item. The game rolls a random number between 0 to 9999. This rolled number is then compared to the following formula: ([Item Level] - [Elite Item Level]) * [GambleUltra] + 1, where [Elite Item Level] is the level of the item's Elite version. If the rolled number is less than this value, then the item becomes an Elite Quality item. This roll only happens if the item did not become an Exceptional Quality item from the $!#GambleUber!$ roll, and only in Expansion games.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "ResistFloor",
            "description": "This field is currently disabled and does nothing. Sets minimum resistance a unit can have. This defaults to -100",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        }
    ]
}
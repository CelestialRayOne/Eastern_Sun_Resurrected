// To let users open the HTML files directly without a local server, we need to eliminate any CORS requests like "fetch".
// Workaround is to place json into .js files and then load them via html script tags.
// https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS/Errors/CORSRequestNotHttp
files["hireling"] = {
    "title": "hireling.txt",
    "referenceFiles": [
        "PlayerClass",
        "MonMode"
    ],
    "d2rExcel": {
        "freezeColumns": 2
    },
    "overview": "This file controls the unit statistics for player mercenaries and their related functions. Rows are looked up in several ways:<br>- Hire list: the NPC's row is found by $!#Seller!$ + current $!#Difficulty!$ + $!#Version!$; that row's $!#NameFirst!$ to $!#NameLast!$ range is the pool of hireling names (and hire slots) offered by that NPC. The hireling type for each offered slot is then picked at random among all rows that match the NPC's Act, the current $!#Difficulty!$ and the $!#Version!$, restricted to rows that have the same $!#Level!$ as the first such matching row.<br>- Owned hireling: once hired, the hireling is identified by its $!#Id!$. Every time it levels up, the game uses the row with the same $!#Id!$ and $!#Version!$ that has the highest $!#Level!$ that is less than or equal to the hireling's current level (rows of the same $!#Id!$ must therefore be ordered by ascending $!#Level!$; if no row qualifies the first row of that $!#Id!$ is used). All per-level formulas use the difference between the hireling's current level and that row's $!#Level!$.<br>$!#Version!$ must be exactly 0 (Classic) or 100 (Expansion); rows with any other value are never matched.<br>Any column field name starting with \"*\" is considered a comment field and is not used by the game.",
    "fields": [
        {
            "name": "Hireling",
            "description": "This is a reference field to define the Hireling name",
            "type": {
                "type": "comment",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "*SubType",
            "description": "Comment field describing their loadout",
            "type": {
                "type": "comment",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "Version",
            "description": "Defines which game version to use this hireling (0 = Classic mode | 100 = Expansion mode). The value must be exactly 0 or 100; rows with any other value are never used.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 16
            }
        },
        {
            "name": "Id",
            "description": "The unique identification number to define each hireling type. Multiple rows can share the same Id (and $!#Version!$) to define different stat brackets for that hireling type: the game uses the row with the highest $!#Level!$ that is less than or equal to the hireling's current level, so these rows should be ordered by ascending $!#Level!$. The value must be below 256; the game asserts on load otherwise and the row's Id is reset to -1.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "Class",
            "description": "This refers to the index in $!monstats!$ for the base type of unit to use for the hireling",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "Act",
            "description": "The Act that the hireling belongs to (values 1 to 5 equal Act 1 to Act 5, respectively). The hire list of a mercenary NPC offers hirelings from the rows whose Act matches the NPC's Act (and matching $!#Difficulty!$ and $!#Version!$).",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "Difficulty",
            "description": "The difficulty mode associated with the hireling (1 = Normal | 2 = Nightmare | 3 = Hell)",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "Level",
            "description": "The base level of this row. All the per-level fields use the difference between the hireling's current level and this value. For an owned hireling, the row with the same $!#Id!$ whose Level is the highest value not exceeding the hireling's current level is used. When generating the hire list, only rows with the same Level as the first row matching the NPC's Act and $!#Difficulty!$ are candidates.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "Seller",
            "description": "This refers to the index in $!monstats!$ which defines the unit NPC that sells this hireling. The game uses the first row matching the NPC's class, the current $!#Difficulty!$ and $!#Version!$ to get the $!#NameFirst!$/$!#NameLast!$ name range that defines the NPC's hire list slots.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "NameFirst",
            "altNames": [
                "NameLast"
            ],
            "description": "Defines a string key which the game uses as a sequential range of string IDs from $!#NameFirst!$ to $!#NameLast!$ to randomly generate as hireling names. Both keys must exist in the string tables and $!#NameLast!$ must come after $!#NameFirst!$ (the game asserts on load otherwise). The range of names of the seller's row also defines the hire list slots for that NPC. (The string keys are stored in a 48-character buffer)",
            "type": {
                "type": "text",
                "dataLength": 48,
                "memSize": 0
            }
        },
        {
            "name": "Gold",
            "description": "The initial cost of the hireling. This is used in the following calculation to generate the full hire price: Cost = [$!#Gold!$] * (100 + 15 * [Difference of Current Level and $!#Level!$]) / 100. The cost is never lower than the $!#Gold!$ value.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "Exp/Lvl",
            "description": "This modifier is used in the following calculation to determine the total amount of Experience needed for a hireling level: [Experience for Level] = [$!#Exp/Lvl!$] * [Level] * [Level] * ([Level] + 1)",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "HP",
            "description": "The starting amount of Life at base Level. The resulting Life ($!#HP!$ + $!#HP/Lvl!$ * level difference) is never lower than 40.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "HP/Lvl",
            "description": "The amount of Life gained per Level",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "Defense",
            "description": "The starting amount of Defense at base Level",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "Def/Lvl",
            "description": "The amount of Defense gained per Level",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "Str",
            "description": "The starting amount of Strength at base Level. The resulting Strength is never lower than 10.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "Str/Lvl",
            "description": "The amount of Strength gained per Level (Calculated in 8ths)",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "Dex",
            "description": "The starting amount of Dexterity at base Level. The resulting Dexterity is never lower than 10.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "Dex/Lvl",
            "description": "The amount of Dexterity gained per Level (Calculated in 8ths)",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "AR",
            "description": "The starting amount of Attack Rating at base Level",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "AR/Lvl",
            "description": "The amount of Attack Rating gained per Level",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "Dmg-Min",
            "description": "The starting amount of minimum Physical Damage for attacks",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "Dmg-Max",
            "description": "The starting amount of maximum Physical Damage for attacks. The resulting maximum damage is never lower than 1.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "Dmg/Lvl",
            "description": "The amount of Physical Damage gained per level, to be added to $!#Dmg-Min!$ and $!#Dmg-Max!$ (Calculated in 8ths)",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "ResistFire",
            "description": "The starting amount of Fire Resistance at base Level",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "ResistFire/Lvl",
            "description": "The amount of Fire Resistance gained per Level (Calculated in 4ths)",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "ResistCold",
            "description": "The starting amount of Cold Resistance at base Level",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "ResistCold/Lvl",
            "description": "The amount of Cold Resistance gained per Level (Calculated in 4ths)",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "ResistLightning",
            "description": "The starting amount of Lightning Resistance at base Level",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "ResistLightning/Lvl",
            "description": "The amount of Lightning Resistance gained per Level (Calculated in 4ths)",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "ResistPoison",
            "description": "The starting amount of Poison Resistance at base Level",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "ResistPoison/Lvl",
            "description": "The amount of Poison Resistance gained per Level (Calculated in 4ths)",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "HireDesc",
            "description": "This accepts a string key, which is used to display as the special description of the hireling in the hire UI window",
            "type": {
                "type": "string",
                "dataLength": 255,
                "memSize": 16
            }
        },
        {
            "name": "DefaultChance",
            "description": "This is the chance for the hireling to attack with their weapon instead of using a Skill. All Chance values are summed together as a denominator value for a random roll to determine which skill to use.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "Skill#",
            "altNames": [
                "Skill1",
                "Skill2",
                "Skill3",
                "Skill4",
                "Skill5",
                "Skill6"
            ],
            "description": "This gives the hireling a Skill to use (requires $!#Mode#!$, $!#Chance#!$, $!#ChancePerLvl#!$). The skill is only given once the hireling's level is at least the skill's $!skills#reqlevel!$. The skill columns are read in order and the game stops at the first empty Skill column, so skills must be filled from Skill1 onward without gaps.",
            "type": {
                "type": "reference",
                "dataLength": 47,
                "memSize": 32,
                "file": "skills",
                "field": "skill"
            }
        },
        {
            "name": "Mode#",
            "altNames": [
                "Mode1",
                "Mode2",
                "Mode3",
                "Mode4",
                "Mode5",
                "Mode6"
            ],
            "description": "Uses a monster mode to determine the hireling's behavior when using the related Skill (Corresponds to $!MonMode#name!$, use the numeric ID). The value must be below 16.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            },
            "appendField": {
                "file": "MonMode",
                "field": "name"
            }
        },
        {
            "name": "Chance#",
            "altNames": [
                "Chance1",
                "Chance2",
                "Chance3",
                "Chance4",
                "Chance5",
                "Chance6"
            ],
            "description": "This is the base chance for the hireling to use the related Skill. The effective chance is [$!#Chance#!$] + [$!#ChancePerLvl#!$] * [Difference of Current Level and $!#Level!$] / 4 (the level difference is never below 0). Only skills that the hireling currently has (Skill level 1 or higher) are counted. All Chance values are summed together as a denominator value for a random roll to determine which skill to use.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "ChancePerLvl#",
            "altNames": [
                "ChancePerLvl1",
                "ChancePerLvl2",
                "ChancePerLvl3",
                "ChancePerLvl4",
                "ChancePerLvl5",
                "ChancePerLvl6"
            ],
            "description": "This is the chance for the hireling to use the related Skill, affected by the difference in the hireling's current Level and the hireling's $!#Level!$ field (a negative difference counts as 0). All Chance values are summed together as a denominator value for a random roll to determine which skill to use. Each skill Chance is calculated with the following formula: [$!#Chance#!$] + [$!#ChancePerLvl#!$] * [Difference of Current Level and $!#Level!$] / 4. Skills the hireling does not currently have contribute no chance.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "Level#",
            "altNames": [
                "Level1",
                "Level2",
                "Level3",
                "Level4",
                "Level5",
                "Level6"
            ],
            "description": "The starting Level for the related Skill. The skill is only given if the hireling's current level is at least the skill's $!skills#reqlevel!$ and the calculated level (see $!#LvlPerLvl#!$) is above 0. Skill slots after the first empty $!#Skill#!$ are ignored.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "LvlPerLvl#",
            "altNames": [
                "LvlPerLvl1",
                "LvlPerLvl2",
                "LvlPerLvl3",
                "LvlPerLvl4",
                "LvlPerLvl5",
                "LvlPerLvl6"
            ],
            "description": "A modifier to increase the related Skill level for every Level gained. This is used in the following calculated to determine the current skill level: [Current Skill Level] = FLOOR([$!#Level#!$] + (([$!#LvlPerLvl#!$] * [Difference of Current Level and $!#Level!$]) / 32))",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "HiringMaxLevelDifference",
            "description": "This is used to generate the Level of the hirelings in the hiring UI window: the hireling's Level is a random value from [Player Level] - [$!#HiringMaxLevelDifference!$] up to [Player Level] - 1 (or exactly the player's level if this value is 0). The resulting Level is never lower than 2.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "resurrectcostmultiplier",
            "description": "A modifier used to calculate the hireling's current resurrect cost. Used in the following formula: [Resurrect Cost] = [Current Level] * [Current Level] / [$!#resurrectcostdivisor!$] * [$!#resurrectcostmultiplier!$]",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "resurrectcostdivisor",
            "description": "A modifier used to calculate the hireling's current resurrect cost. Used in the following formula: [Resurrect Cost] = [Current Level] * [Current Level] / [$!#resurrectcostdivisor!$] * [$!#resurrectcostmultiplier!$]. Values lower than 1 are treated as 1.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "resurrectcostmax",
            "description": "This is the maximum Gold cost to resurrect this hireling",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "equivalentcharclass",
            "description": "Determines what class this hireling is treated like under the hood when calculating skill level bonuses and gear restrictions.",
            "type": {
                "type": "reference",
                "dataLength": 4,
                "memSize": 8,
                "file": "PlayerClass",
                "field": "Code"
            },
            "appendField": {
                "file": "PlayerClass",
                "field": "Code"
            }
        }
    ]
}
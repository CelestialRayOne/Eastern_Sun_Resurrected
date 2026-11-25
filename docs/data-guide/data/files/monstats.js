// To let users open the HTML files directly without a local server, we need to eliminate any CORS requests like "fetch".
// Workaround is to place json into .js files and then load them via html script tags.
// https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS/Errors/CORSRequestNotHttp
files["monstats"] = {
    "title": "monstats.txt",
    "referenceFiles": [
        "enums",
        "MonMode",
        "ElemTypes"
    ],
    "d2rExcel": {
        "freezeColumns": 2
    },
    "overview": "This file controls the main functionalities and statistics for every monster in the game. This includes enemy monsters, pets, and NPC units. The \"(N)\" text in field names signifies to use that specific value for games in Nightmare difficulty. The \"(H)\" text in field names signifies to use that specific value for games in Hell difficulty.<br>The file can have at most 32766 rows (the game asserts on load if there are 32767 or more). Several game functions identify specific monsters by their row number in this file (for example the special handlers of $!#SplGetModeChart!$, $!#SplEndGeneric!$, $!#SplClientEnd!$, $!#deathDmg!$ and some AI), so existing rows should not be reordered or removed. When a row has an empty or invalid $!#BaseId!$, the game automatically treats the monster as its own base.<br>Any column field name starting with \"*\" is considered a comment field and is not used by the game.",
    "fields": [
        {
            "name": "Id",
            "description": "Controls the unique name ID to define the monster.",
            "type": {
                "type": "text",
                "dataLength": 47,
                "memSize": 16
            }
        },
        {
            "name": "BaseId",
            "description": "Points to the $!#Id!$ of another monster to define the monster's base type. This is to create groups of monsters which are considered the same type. If this field is empty or invalid, the game uses the monster's own row as its base.<br>The base monster is used for several things: the $!#SplEndGeneric!$ and $!#SplClientEnd!$ values are read from the base monster's row, the special $!#deathDmg!$ handlers are selected by the base monster, and the monster's walk and run animation speeds are calculated from the base monster's animation speed scaled by this monster's $!#Velocity!$ and $!#Run!$ compared to the base monster's values.",
            "type": {
                "type": "reference",
                "dataLength": 47,
                "memSize": 16,
                "file": "monstats",
                "field": "Id"
            }
        },
        {
            "name": "NextInClass",
            "description": "Points to the $!#Id!$ of another monster to signify the next monster in the group of this monster's type. This is to continue the groups of monsters which are considered the same type. The order should be contiguous.",
            "type": {
                "type": "reference",
                "dataLength": 47,
                "memSize": 16,
                "file": "monstats",
                "field": "Id"
            }
        },
        {
            "name": "TransLvl",
            "description": "Defines the color transform level to use for this monster, which affects what color palette that the monster will use",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            },
            "appendField": {
                "file": "enums",
                "field": "EMTRANSFORM"
            },
            "d2rExcel": {
                "validation": {
                    "type": "foreign",
                    "foreignFile": "enums",
                    "foreignField": "EMTRANSFORM"
                }
            }
        },
        {
            "name": "NameStr",
            "description": "String Key. Used to define the monster's name, such as in the Life bar UI when it is being targeted.",
            "type": {
                "type": "string",
                "dataLength": 255,
                "memSize": 16
            }
        },
        {
            "name": "MonStatsEx",
            "description": "Controls a pointer to the $!monstats2!$ entry to use for this monster.",
            "type": {
                "type": "reference",
                "dataLength": 47,
                "memSize": 16,
                "file": "monstats2",
                "field": "Id"
            }
        },
        {
            "name": "MonProp",
            "description": "Points to a $!MonProp#Id!$ field. Used to add special modifiers to the monster. When the monster is spawned, the properties of the linked row for the current difficulty are evaluated in order; each property with a chance of 0 is always applied, otherwise it is applied if a random roll (0-99) is below its chance. Evaluation stops at the first empty property slot.",
            "type": {
                "type": "reference",
                "dataLength": 47,
                "memSize": 16,
                "file": "MonProp",
                "field": "Id"
            }
        },
        {
            "name": "MonType",
            "description": "Points to a $!MonType#type!$ field. Used to handle the monster's classification.",
            "type": {
                "type": "reference",
                "dataLength": 47,
                "memSize": 16,
                "file": "MonType",
                "field": "type"
            }
        },
        {
            "name": "AI",
            "description": "Points to a type of AI script to use for the monster (See $!monai!$).",
            "type": {
                "type": "reference",
                "dataLength": 47,
                "memSize": 16,
                "file": "monai",
                "field": "AI"
            }
        },
        {
            "name": "DescStr",
            "description": "String Key. Used to add a string to appear as an additional description below the Life bar UI when the monster is being targeted.",
            "type": {
                "type": "string",
                "dataLength": 255,
                "memSize": 16
            }
        },
        {
            "name": "Code",
            "description": "Controls the token used for choosing the proper cells to display the monster's graphics",
            "type": {
                "type": "text",
                "dataLength": 4,
                "memSize": 32
            }
        },
        {
            "name": "enabled",
            "description": "Boolean Field. If equals 1, then this monster is allowed to be created in the game. If equals 0, then the monster can never be created: the game refuses to create the unit (it asserts and the spawn fails) and also refuses to change another monster into this one.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "rangedtype",
            "description": "Boolean Field. If equals 1, then the monster will be classified as a ranged type. This is used when building the random monster list of an area level that requires a ranged monster (see $!Levels#rangedspawn!$): the first monster chosen for that level is re-rolled up to 20 times until a monster with this field enabled is found. If equals 0, then ignore this.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "placespawn",
            "description": "Boolean Field. If equals 1 and the $!#spawn!$ field is valid, then whenever this monster is randomly chosen to populate an area level, it has a high chance to be replaced by the monster defined in $!#spawn!$ (the replacement happens when a 0-99 roll is above a threshold given by the calling spawn function, for example 20 for normal room population). If equals 0, then ignore this.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "spawn",
            "description": "Points to the $!#Id!$ of another monster to control what kind of monster is spawned from this monster (used by monster spawner logic together with $!#spawnx!$, $!#spawny!$ and $!#spawnmode!$). It is also used by the $!#placespawn!$ field to replace this monster during random area population.",
            "type": {
                "type": "reference",
                "dataLength": 47,
                "memSize": 16,
                "file": "monstats",
                "field": "Id"
            }
        },
        {
            "name": "spawnx",
            "altNames": [
                "spawny"
            ],
            "description": "Controls the X & Y offsets for where another monster is displaced when being spawned by this monster. The values are signed (-128 to 127) and are added to this monster's current position.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "spawnmode",
            "description": "Defines the animation mode that the spawned monsters will be initiated with. Uses $!MonMode#code!$. If the resulting mode index is 16 or higher, the Neutral (NU) mode is used instead.",
            "type": {
                "type": "reference",
                "dataLength": 4,
                "memSize": 8,
                "file": "MonMode",
                "field": "code"
            },
            "appendField": {
                "file": "MonMode",
                "field": "name"
            }
        },
        {
            "name": "minion#",
            "altNames": [
                "minion1",
                "minion2"
            ],
            "description": "Points to the $!#Id!$ of another monster to control what kind of monster is spawned with this monster when it is spawned, like a monster pack. The number of minions is a random value between $!#PartyMin!$ and $!#PartyMax!$. Nothing is spawned if $!#minion1!$ is empty. If $!#minion2!$ is also set, the minions alternate between $!#minion1!$ and $!#minion2!$ (1st, 3rd, 5th... use minion1; 2nd, 4th... use minion2). The $!#minion1!$ field is also used for changing this monster into another monster when it dies while it has the $!#SplEndDeath!$ field set to 1.",
            "type": {
                "type": "reference",
                "dataLength": 47,
                "memSize": 16,
                "file": "monstats",
                "field": "Id"
            }
        },
        {
            "name": "SetBoss",
            "description": "Boolean Field. If equals 1, then set the monster AI to use the Boss AI type, which can affect the monster's behaviors, and the minions spawned with it (see $!#minion#!$) are registered as this boss's minions. If equals 0, then ignore this.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "BossXfer",
            "description": "Boolean Field. If equals 1, then the monster's AI will transfer its boss recognition to another monster, which can affect the minion monster behaviors after this boss is killed. If equals 0, then no boss AI will transfer and minion monsters will behave differently after the boss is killed. This field relies on the $!#SetBoss!$ field being enabled.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "PartyMin",
            "altNames": [
                "PartyMax"
            ],
            "description": "The minimum and maximum number of minions that can spawn with this monster. Uses the $!#minion#!$ fields. The actual number is a random value chosen between the $!#PartyMin!$ and $!#PartyMax!$ field values.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "MinGrp",
            "altNames": [
                "MaxGrp"
            ],
            "description": "The minimum and maximum number of duplicates of this monster that can spawn together. The actual number is a random value chosen between the $!#MinGrp!$ and $!#MaxGrp!$ field values. Monsters whose $!#BaseId!$ is row 19 (\"fallen1\") or row 91 (\"scarab1\") always spawn as a single monster, ignoring these fields.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "sparsePopulate",
            "description": "If this value is greater than 0, then it controls the percent chance that this monster is allowed to spawn when it is picked during random area population (a roll from 0 to 99 must be less than or equal to this value). When the roll fails, this spawn attempt is skipped and the room's remaining population attempts continue normally (they may pick another monster). If this value equals 0, then this check is skipped.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "Velocity",
            "description": "Determines the movement velocity of the monster, which can be the monster's baseline walk speed. If the monster is not its own base (see $!#BaseId!$) and the base monster's value is greater than 0, the walk animation speed is also scaled by this value divided by the base monster's value (limited to 0-32767).",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 16
            }
        },
        {
            "name": "Run",
            "description": "Determines the run speed of the monster as opposed to walk speed. This is only used if the monster has a Run mode. If the monster is not its own base (see $!#BaseId!$) and the base monster's value is greater than 0, the run animation speed is also scaled by this value divided by the base monster's value (limited to 0-32767).",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 16
            }
        },
        {
            "name": "Rarity",
            "description": "Modifies the chance that this monster will be chosen to spawn in the area level. The higher the value is, then the more likely this monster will be chosen. This value acts as a numerator and a denominator. All $!#Rarity!$ values of possible monsters get summed together to give a total denominator, used for the random roll. For example, if there are 3 possible monsters that can spawn, and their $!#Rarity!$ values are 1, 2, 2, then their chances to be chosen are 1/5, 2/5, and 2/5 respectively. If this value equals 0, then this monster is never randomly selected to spawn in an area level. The total of all Rarity values of the monsters chosen for one area level is stored as a byte, so it should not exceed 255.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "Level",
            "altNames": [
                "Level(N)",
                "Level(H)"
            ],
            "description": "Determines the monster's level. In Nightmare and Hell difficulty of expansion games, the monster's level is replaced by the area level's $!Levels#MonLvlEx!$ value, unless the monster has the $!#boss!$ field or the $!#noRatio!$ field enabled (either one is enough to keep this value). Monsters in a desecrated (terrorized) area get their level from the desecrated area level calculation instead. In classic (non-expansion) games, non-allied monsters use this field's Normal value plus 25 per difficulty.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 16
            }
        },
        {
            "name": "MonSound",
            "description": "Points to a $!monsounds#Id!$. This is used to control the monsters assigned sounds, when the monster is spawned as a Normal monster.",
            "type": {
                "type": "reference",
                "dataLength": 47,
                "memSize": 16,
                "file": "monsounds",
                "field": "Id"
            }
        },
        {
            "name": "UMonSound",
            "description": "Points to a $!monsounds#Id!$. This is used to control the monsters assigned sounds, when the monster is spawned as a Unique or Champion monster. If this field is empty, the $!#MonSound!$ value is used instead.",
            "type": {
                "type": "reference",
                "dataLength": 47,
                "memSize": 16,
                "file": "monsounds",
                "field": "Id"
            }
        },
        {
            "name": "threat",
            "description": "Controls the AI threat value of the monster which can affect the targeting priorities of enemy AIs for this monster. The higher this value is, then the more likely that enemy AI will target this monster. Monsters with a value of 0 or 1 are skipped by the AI target searches. Player units use a fixed threat value of 14.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "aidel",
            "altNames": [
                "aidel(N)",
                "aidel(H)"
            ],
            "description": "Controls the delay in frame length for how often the monster's AI will update its commands. A lower delay means that the monster will perform commands more often without as long of a pause in between.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "aidist",
            "altNames": [
                "aidist(N)",
                "aidist(H)"
            ],
            "description": "Controls the maximum distance (measured in tiles) between the monster and an enemy until the monster's AI becomes aggressive. If equals 0, then default to 35.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "aip#",
            "altNames": [
                "aip1",
                "aip2",
                "aip3",
                "aip4",
                "aip5",
                "aip6",
                "aip7",
                "aip8",
                "aip1(N)",
                "aip2(N)",
                "aip3(N)",
                "aip4(N)",
                "aip5(N)",
                "aip6(N)",
                "aip7(N)",
                "aip8(N)",
                "aip1(H)",
                "aip2(H)",
                "aip3(H)",
                "aip4(H)",
                "aip5(H)",
                "aip6(H)",
                "aip7(H)",
                "aip8(H)"
            ],
            "description": "Defines numeric parameters used to control various functions of the monster's AI. These fields depend on which AI script is being used (See $!monai!$, and the $!#AI!$ field)",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 16
            }
        },
        {
            "name": "Miss",
            "altNames": [
                "MissA1",
                "MissA2",
                "MissS1",
                "MissS2",
                "MissS3",
                "MissS4",
                "MissC",
                "MissSQ"
            ],
            "description": "Which missile to use when the monster is in the corresponding mode",
            "type": {
                "type": "reference",
                "dataLength": 47,
                "memSize": 16,
                "file": "Missiles",
                "field": "Missile"
            }
        },
        {
            "name": "Align",
            "description": "Controls the monster's alignment, which determines if the monster will be an enemy, ally, or neutral party to the player. Any value other than 1 or 2 is treated as 0 (Evil).",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            },
            "d2rExcel": {
                "validation": {
                    "type": "table",
                    "tableModelColumn": 0,
                    "tableViewColumn": 1,
                    "tableStartRow": 1
                }
            },
            "table": [
                [
                    "Code",
                    "Name",
                    "Description"
                ],
                [
                    "0",
                    "Evil",
                    "The monster will attack the player"
                ],
                [
                    "1",
                    "Good",
                    "The monster will fight with the player and will be in the player's party"
                ],
                [
                    "2",
                    "Neutral",
                    "The monster will not attack the player and will not be in the player's party"
                ]
            ]
        },
        {
            "name": "isSpawn",
            "description": "Boolean Field. If equals 1, then the monster is allowed to spawn in an area level. If equals 0, then the monster will not be spawned automatically in an area level.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "isMelee",
            "description": "Boolean Field. If equals 1, then the monster is classified as a melee only type, which can affect its AI behaviors and what monster modifiers are allowed on the monster (it cannot receive unique modifiers that are restricted to ranged monsters, such as Multiple Shots). If equals 0, then ignore this.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "npc",
            "description": "Boolean Field. If equals 1, then the monster is classified as an NPC (Non-Playable Character), which can affect its AI behaviors and how the player treats this monster. If equals 0, then ignore this.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "interact",
            "description": "Boolean Field. If equals 1, then the monster is interactable, meaning that the player can click on the monster to perform an interact command instead of attacking. If equals 0, then ignore this.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "inventory",
            "description": "Boolean Field. If equals 1, then monster will have an inventory with randomly generated items, such as an NPC with shop items (if the $!#interact!$ field is enabled) or a summoned unit with random equipped items (also see $!monequip!$). If equals 0, then ignore this.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "inTown",
            "description": "Boolean Field. If equals 1, then the monster is allowed to be in town. If equals 0, then the monster is not allowed to be in town, which can affect or disable their AI or collision from entering towns.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "lUndead",
            "description": "Boolean Field. If equals 1, then the monster is treated as a Low Undead, meaning that the monster is classified as an Undead type and can be resurrected by certain AI. If equals 0, then ignore this.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "hUndead",
            "description": "Boolean Field. If equals 1, then the monster is treated as a High Undead, meaning that the monster is classified as an Undead type but cannot be resurrected by certain AI. If equals 0, then ignore this.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "demon",
            "description": "Boolean Field. If equals 1, then the monster is classified as a Demon type. If equals 0, then ignore this.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "flying",
            "description": "Boolean Field. If equals 1, then the monster is flagged as a flying type, which can affect its collision with the area level and how it is spawned. If equals 0, then ignore this.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "opendoors",
            "description": "Boolean Field. If equals 1, then the monster will use its AI to open doors if necessary. If equals 0, then the monster cannot open doors and will treat doors as another type of collision.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "boss",
            "description": "Boolean Field. If equals 1, then the monster is classified as a Boss type, which can affect boss related AI and functions. If equals 0, then ignore this.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "primeevil",
            "description": "Boolean Field. If equals 1, then the monster is classified as a Prime Evil type, or an Act End boss, which can affect various skills, AI, and damage related functions. If equals 0, then ignore this.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "killable",
            "description": "Boolean Field. If equals 1, then the monster can be killed, damage, and be put in a Death or Dead mode. If equals 0, then the monster cannot be damaged or killed.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "switchai",
            "description": "Boolean Field. If equals 1, then monster's AI can switched, such as by the Assassin's Mind Blast ability. If equals 0, then the monster AI cannot be switched.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "noAura",
            "description": "Boolean Field. If equals 1, then the monster cannot be affected by friendly auras. If equals 0, then the monster can be affected by friendly auras.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "nomultishot",
            "description": "Boolean Field. If equals 1, then the monster is not allowed to spawn with the Multi-Shot unique monster modifier, or any other unique modifier restricted in the same way (See $!monumod!$). If equals 0, then ignore this.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "nopreventmonsterheal",
            "description": "Boolean Field. Prevents the \"item_preventheal\" stat from working on this monster.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "neverCount",
            "description": "Boolean Field. If equals 1, then the monster is not counted on the list of the active monsters in the area, which affects spawning and saving functions. If equals 0, then the monster will be accounted for, and can be part of the active or inactive list functions.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "petIgnore",
            "description": "Boolean Field. If equals 1, then pet AI scripts will ignore this monster (See monai.txt). If equals 0, then pet AI will attack this monster.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "deathDmg",
            "description": "Boolean Field. If equals 1, then the monster will explode on death. Some monsters have special handling, selected by the row number of their $!#BaseId!$ (row 212 \"bonefetish1\" uses its own death handler; row 441 \"siegebeast1\" uses its $!#Skill1!$ with $!#Sk1mode!$ when it dies), otherwise the monster will use a general death damage function to damage nearby units based on the monster's health percentage. If equals 0, then ignore this.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "genericSpawn",
            "description": "Boolean Field. If equals 1, the monster is flagged as a possible selection for the AI generic spawner function. The spawner first picks a random monster from the area level's monster list and uses it if it has this field enabled, otherwise it uses the first monster in that list with this field enabled. If no monster in the list has it, a default monster (row 496 of this file, \"imp5\" in the default data) is spawned. If equals 0, then ignore this.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "zoo",
            "description": "Boolean Field. If equals 1, then the monster will be flagged as a zoo type monster, which makes it a valid choice for the zoo spawning function (it picks random monster rows up to 10 times and uses the first one that has this field enabled). If equals 0, then ignore this.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "CannotDesecrate",
            "description": "Boolean Field. If equals 1, then the monster will not be able to be desecrated when inside a desecrated level. If equals 0, then ignore this. Only monsters with $!#Align!$ equal to 0 can be desecrated.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "CannotHerald",
            "description": "Boolean Field. If equals 1, then the monster will not be able to be a base monster for a Herald. If equals 0, then ignore this. Besides this field, a Herald candidate must be an evil ($!#Align!$ = 0), non-boss monster with a Walk mode ($!monstats2#mWL!$), and its $!monstats2!$ row must have a $!monstats2#Height!$ greater than 0.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "rightArmItemType",
            "altNames": [
                "leftArmItemType"
            ],
            "description": "Determines what type of items the monster is allowed to hold in the corresponding arm (see $!ItemTypes!$). An item can only be equipped in an arm (for example by a mercenary) if it matches that arm's item type. If this field is blank, then the monster cannot equip any item in that arm.",
            "type": {
                "type": "reference",
                "dataLength": 4,
                "memSize": 16,
                "file": "ItemTypes",
                "field": "Code"
            }
        },
        {
            "name": "canNotUseTwoHandedItems",
            "description": "Boolean Field. If equals 1, then the monster can not use items marked as two handed (see $!weapons!$)",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "SendSkills",
            "description": "Determines which of the monster's skill's level should be sent to the client. Uses a byte value, where the code tests each bit to determine which of the monster's skills to check.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            },
            "bittable": [
                "Skill1",
                "Skill2",
                "Skill3",
                "Skill4",
                "Skill5",
                "Skill6",
                "Skill7",
                "Skill8"
            ]
        },
        {
            "name": "Skill#",
            "altNames": [
                "Skill1",
                "Skill2",
                "Skill3",
                "Skill4",
                "Skill5",
                "Skill6",
                "Skill7",
                "Skill8"
            ],
            "description": "Points to a skill. This gives the monster the skill to use (requires $!#Sk#mode!$). The skill is only added if the matching $!#Sk#lvl!$ is greater than 0.",
            "type": {
                "type": "reference",
                "dataLength": 47,
                "memSize": 16,
                "file": "skills",
                "field": "skill"
            }
        },
        {
            "name": "Sk#mode",
            "altNames": [
                "Sk1mode",
                "Sk2mode",
                "Sk3mode",
                "Sk4mode",
                "Sk5mode",
                "Sk6mode",
                "Sk7mode",
                "Sk8mode"
            ],
            "description": "Determines the monster's animation mode when using the related skill. Outside of the standard animation mode inputs from $!MonMode#code!$, the field can also point to a $!monseq#sequence!$, which handle a specific set of frames to place a sequence animation.",
            "type": {
                "type": "parse",
                "dataLength": 255,
                "memSize": 0,
                "description": "References a $!MonMode#code!$ or a $!monseq#sequence!$"
            },
            "appendField": {
                "file": "MonMode",
                "field": "name"
            }
        },
        {
            "name": "Sk#lvl",
            "altNames": [
                "Sk1lvl",
                "Sk2lvl",
                "Sk3lvl",
                "Sk4lvl",
                "Sk5lvl",
                "Sk6lvl",
                "Sk7lvl",
                "Sk8lvl"
            ],
            "description": "Controls the base skill level of the related skill on the monster. If this equals 0, the related skill is not given to the monster. Extra skill levels from the spawn (for example from unique or champion bonuses) are added to this value.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "Drain",
            "altNames": [
                "Drain(N)",
                "Drain(H)"
            ],
            "description": "Controls how much Life and Mana can be stolen from this monster by attackers, as a percentage of the attacker's Life and Mana steal. For example, 50 means attackers leech only half of their normal amount when hitting this monster. If equals 0, then attackers cannot steal Life or Mana from this monster. When the attacker is a player, the leech is also divided by the $!difficultylevels#LifeStealDivisor!$ and $!difficultylevels#ManaStealDivisor!$ fields.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "coldeffect",
            "altNames": [
                "coldeffect(N)",
                "coldeffect(H)"
            ],
            "description": "Sets the percentage change in movement speed and attack rate when the monster is chilled by a cold effect. The value is signed and should be negative to slow the monster (for example -50 means 50% slower); it is applied to the walk speed, attack speed and other animation speed. If this equals 0, then the monster will be immune to the cold effect. For negative values the chill duration is also divided by a $!difficultylevels!$ value for the current difficulty.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "ResDm",
            "altNames": [
                "ResDm(N)",
                "ResDm(H)"
            ],
            "description": "Sets the monster's Physical Damage Resistance stat",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 16
            }
        },
        {
            "name": "ResMa",
            "altNames": [
                "ResMa(N)",
                "ResMa(H)"
            ],
            "description": "Sets the monster's Magic Resistance stat",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 16
            }
        },
        {
            "name": "ResFi",
            "altNames": [
                "ResFi(N)",
                "ResFi(H)"
            ],
            "description": "Sets the monster's Fire Resistance stat",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 16
            }
        },
        {
            "name": "ResLi",
            "altNames": [
                "ResLi(N)",
                "ResLi(H)"
            ],
            "description": "Sets the monster's Lightning Resistance stat",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 16
            }
        },
        {
            "name": "ResCo",
            "altNames": [
                "ResCo(N)",
                "ResCo(H)"
            ],
            "description": "Sets the monster's Cold Resistance stat",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 16
            }
        },
        {
            "name": "ResPo",
            "altNames": [
                "ResPo(N)",
                "ResPo(H)"
            ],
            "description": "Sets the monster's Poison Resistance stat",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 16
            }
        },
        {
            "name": "DamageRegen",
            "description": "Controls the monster's Life regeneration per frame. This is calculated based on the monster's maximum life: Regeneration Rate = (Life * $!#DamageRegen!$) / 16, where the result is in 1/256ths of a Life point per frame. The value must be between 0 and 4095; the game asserts on other values.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "SkillDamage",
            "description": "Links a skill whose damage is added to the monster's attacks. The minimum physical damage, maximum physical damage and Attack Rating of the linked skill, calculated at the skill level that the monster's owner (usually the player who summoned the monster) has in that skill, are added to the monster's normal damage and Attack Rating. If the monster has no owner, this field does nothing.",
            "type": {
                "type": "reference",
                "dataLength": 47,
                "memSize": 16,
                "file": "skills",
                "field": "skill"
            }
        },
        {
            "name": "noRatio",
            "description": "Boolean Field. If equals 1, then use this file's fields directly to determine the monster's baseline stats ($!#minHP!$, $!#maxHP!$, $!#AC!$, $!#Exp!$, $!#A1MinD!$, $!#A1MaxD!$, $!#A1TH!$, $!#A2MinD!$, $!#A2MaxD!$, $!#A2TH!$, $!#S1MinD!$, $!#S1MaxD!$, $!#S1TH!$, $!#El#MinD!$, $!#El#MaxD!$), and the monster keeps its own $!#Level!$ in Nightmare and Hell. If equals 0, then these values are percentages applied to the matching $!MonLvl!$ values for the monster's level.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "ShieldBlockOverride",
            "description": "If equals 1, then the monster can block without a shield (the block chance stat will take effect even without a shield equipped). If equals 2, then the monster cannot block at all, even with a shield equipped. If equals 0, then ignore this.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "ToBlock",
            "altNames": [
                "ToBlock(N)",
                "ToBlock(H)"
            ],
            "description": "The monster's percent chance to block an attack",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "Crit",
            "description": "The percent chance for the monster to score a critical hit when attacking an enemy, which causes the attack to deal double damage",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "minHP",
            "altNames": [
                "minHP(N)",
                "minHP(H)"
            ],
            "description": "The monster's minimum amount of Life when spawned. The actual Life is a random value between $!#minHP!$ and $!#maxHP!$. Unless $!#noRatio!$ is enabled, this value is a percentage of the $!MonLvl!$ HP value (L-HP in expansion games) for the monster's level.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 16
            }
        },
        {
            "name": "maxHP",
            "altNames": [
                "maxHP(N)",
                "maxHP(H)"
            ],
            "description": "The monster's maximum amount of Life when spawned. Unless $!#noRatio!$ is enabled, this value is a percentage of the $!MonLvl!$ HP value (L-HP in expansion games) for the monster's level.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 16
            }
        },
        {
            "name": "AC",
            "altNames": [
                "AC(N)",
                "AC(H)"
            ],
            "description": "The monster's Defense value. Unless $!#noRatio!$ is enabled, this value is a percentage of the $!MonLvl!$ AC value (L-AC in expansion games) for the monster's level.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 16
            }
        },
        {
            "name": "Exp",
            "altNames": [
                "Exp(N)",
                "Exp(H)"
            ],
            "description": "The amount of Experience that is rewarded to the player when the monster is killed. Unless $!#noRatio!$ is enabled, this value is a percentage of the $!MonLvl!$ XP value (L-XP in expansion games) for the monster's level.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 16
            }
        },
        {
            "name": "A1MinD",
            "altNames": [
                "A1MinD(N)",
                "A1MinD(H)"
            ],
            "description": "The minimum damage dealt by the monster when it is using the Attack 1 (A1) animation mode. These Attack 1 values are also used for any other mode that does not have its own damage values (every mode except Attack 2, Cast and Skill 1). Unless $!#noRatio!$ is enabled, this value is a percentage of the $!MonLvl!$ DM value (L-DM in expansion games).",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 16
            }
        },
        {
            "name": "A1MaxD",
            "altNames": [
                "A1MaxD(N)",
                "A1MaxD(H)"
            ],
            "description": "The maximum damage dealt by the monster when it is using the Attack 1 (A1) animation mode (also used for any mode without its own damage values, see $!#A1MinD!$). Unless $!#noRatio!$ is enabled, this value is a percentage of the $!MonLvl!$ DM value.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 16
            }
        },
        {
            "name": "A1TH",
            "altNames": [
                "A1TH(N)",
                "A1TH(H)"
            ],
            "description": "The monster's Attack Rating when it is using the Attack 1 (A1) animation mode (also used for any mode without its own values, see $!#A1MinD!$). Unless $!#noRatio!$ is enabled, this value is a percentage of the $!MonLvl!$ TH value (L-TH in expansion games).",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 16
            }
        },
        {
            "name": "A2MinD",
            "altNames": [
                "A2MinD(N)",
                "A2MinD(H)"
            ],
            "description": "The minimum damage dealt by the monster when it is using the Attack 2 (A2) animation mode",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 16
            }
        },
        {
            "name": "A2MaxD",
            "altNames": [
                "A2MaxD(N)",
                "A2MaxD(H)"
            ],
            "description": "The maximum damage dealt by the monster when it is using the Attack 2 (A2) animation mode",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 16
            }
        },
        {
            "name": "A2TH",
            "altNames": [
                "A2TH(N)",
                "A2TH(H)"
            ],
            "description": "The monster's Attack Rating when it is using the Attack 2 (A2) animation mode",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 16
            }
        },
        {
            "name": "S1MinD",
            "altNames": [
                "S1MinD(N)",
                "S1MinD(H)"
            ],
            "description": "The minimum damage dealt by the monster when it is using the Skill 1 (S1) or the Cast (SC) animation mode",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 16
            }
        },
        {
            "name": "S1MaxD",
            "altNames": [
                "S1MaxD(N)",
                "S1MaxD(H)"
            ],
            "description": "The maximum damage dealt by the monster when it is using the Skill 1 (S1) or the Cast (SC) animation mode",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 16
            }
        },
        {
            "name": "S1TH",
            "altNames": [
                "S1TH(N)",
                "S1TH(H)"
            ],
            "description": "The monster's Attack Rating when it is using the Skill 1 (S1) or the Cast (SC) animation mode",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 16
            }
        },
        {
            "name": "El#Mode",
            "altNames": [
                "El1Mode",
                "El2Mode",
                "El3Mode"
            ],
            "description": "Determines which animation mode will trigger an additional elemental damage type when used. The element is only added to attacks made in exactly this mode. The Death (DT) mode cannot be used here because its index (0) means that no mode is set.",
            "type": {
                "type": "reference",
                "dataLength": 4,
                "memSize": 8,
                "file": "MonMode",
                "field": "code"
            },
            "appendField": {
                "file": "MonMode",
                "field": "name"
            }
        },
        {
            "name": "El#Type",
            "altNames": [
                "El1Type",
                "El2Type",
                "El3Type"
            ],
            "description": "Defines the type of elemental damage. This field is used when $!#El#Mode!$ is not null. Fire, Lightning, Magic, Cold, Poison, Life Drain, Mana Drain, Stamina Drain, Stun and Burning are supported; the Random type picks one of Fire, Lightning, Magic, Cold or Poison each time (with a default duration of 25 frames if $!#El#Dur!$ is 0). Other element types (such as Freeze) add nothing.",
            "type": {
                "type": "reference",
                "dataLength": 4,
                "memSize": 8,
                "file": "ElemTypes",
                "field": "Code"
            },
            "appendField": {
                "file": "ElemTypes",
                "field": "Code"
            }
        },
        {
            "name": "El#Pct",
            "altNames": [
                "El1Pct",
                "El2Pct",
                "El3Pct",
                "El1Pct(N)",
                "El2Pct(N)",
                "El3Pct(N)",
                "El1Pct(H)",
                "El2Pct(H)",
                "El3Pct(H)"
            ],
            "description": "Controls the random percent chance (out of 100) that the monster will append the element damage to the attack. If this equals 0, the element is never added; 100 or higher always adds it. This field is used when $!#El#Mode!$ is not null.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "El#MinD",
            "altNames": [
                "El1MinD",
                "El2MinD",
                "El3MinD",
                "El1MinD(N)",
                "El2MinD(N)",
                "El3MinD(N)",
                "El1MinD(H)",
                "El2MinD(H)",
                "El3MinD(H)"
            ],
            "description": "The minimum element damage applied to the attack. Unless $!#noRatio!$ is enabled, this value is a percentage of the $!MonLvl!$ DM value (L-DM in expansion games) for the monster's level. This field is used when $!#El#Mode!$ is not null.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 16
            }
        },
        {
            "name": "El#MaxD",
            "altNames": [
                "El1MaxD",
                "El2MaxD",
                "El3MaxD",
                "El1MaxD(N)",
                "El2MaxD(N)",
                "El3MaxD(N)",
                "El1MaxD(H)",
                "El2MaxD(H)",
                "El3MaxD(H)"
            ],
            "description": "The maximum element damage applied to the attack. Unless $!#noRatio!$ is enabled, this value is a percentage of the $!MonLvl!$ DM value (L-DM in expansion games) for the monster's level. This field is used when $!#El#Mode!$ is not null.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 16
            }
        },
        {
            "name": "El#Dur",
            "altNames": [
                "El1Dur",
                "El2Dur",
                "El3Dur",
                "El1Dur(N)",
                "El2Dur(N)",
                "El3Dur(N)",
                "El1Dur(H)",
                "El2Dur(H)",
                "El3Dur(H)"
            ],
            "description": "Controls the duration of the related element mode in frame lengths (25 Frames = 1 Second). This is only applicable for the Cold, Poison, Stun and Burning elements. There are special cases when evaluating the elements, where Poison min and max damage are multiplied by 10, and Poison duration is multiplied by 2. This value is not affected by $!MonLvl!$. This field is used when $!#El#Mode!$ is not null.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 16
            }
        },
        {
            "name": "TreasureClass",
            "altNames": [
                "TreasureClass(N)",
                "TreasureClass(H)"
            ],
            "description": "Defines which Treasure Class is used by the monster when it is killed. Used for normal monster types.",
            "type": {
                "type": "reference",
                "dataLength": 47,
                "memSize": 16,
                "file": "TreasureClassEx",
                "field": "Treasure Class"
            }
        },
        {
            "name": "TreasureClassChamp",
            "altNames": [
                "TreasureClassChamp(N)",
                "TreasureClassChamp(H)"
            ],
            "description": "Defines which Treasure Class is used by the monster when it is killed. Used for Champion monster types.",
            "type": {
                "type": "reference",
                "dataLength": 47,
                "memSize": 16,
                "file": "TreasureClassEx",
                "field": "Treasure Class"
            }
        },
        {
            "name": "TreasureClassUnique",
            "altNames": [
                "TreasureClassUnique(N)",
                "TreasureClassUnique(H)"
            ],
            "description": "Defines which Treasure Class is used by the monster when it is killed. Used for Unique monster types. Super Unique monsters do not use this field and instead use the Treasure Class defined in $!SuperUniques!$.",
            "type": {
                "type": "reference",
                "dataLength": 47,
                "memSize": 16,
                "file": "TreasureClassEx",
                "field": "Treasure Class"
            }
        },
        {
            "name": "TreasureClassQuest",
            "altNames": [
                "TreasureClassQuest(N)",
                "TreasureClassQuest(H)"
            ],
            "description": "Defines which Treasure Class is used by the monster when it is killed. Used for quest related monster drops (See $!#TCQuestId!$ and $!#TCQuestCP!$).",
            "type": {
                "type": "reference",
                "dataLength": 47,
                "memSize": 16,
                "file": "TreasureClassEx",
                "field": "Treasure Class"
            }
        },
        {
            "name": "TreasureClassDesecrated",
            "altNames": [
                "TreasureClassDesecrated(N)",
                "TreasureClassDesecrated(H)"
            ],
            "description": "Defines which Treasure Class is used by the monster when it is killed while desecrated (Terrorized). Used for normal monster types. If this field is empty, $!#TreasureClass!$ is used.",
            "type": {
                "type": "reference",
                "dataLength": 47,
                "memSize": 16,
                "file": "TreasureClassEx",
                "field": "Treasure Class"
            }
        },
        {
            "name": "TreasureClassDesecratedChamp",
            "altNames": [
                "TreasureClassDesecratedChamp(N)",
                "TreasureClassDesecratedChamp(H)"
            ],
            "description": "Defines which Treasure Class is used by the monster when it is killed while desecrated (Terrorized). Used for Champion monster types. If this field is empty, $!#TreasureClassChamp!$ is used.",
            "type": {
                "type": "reference",
                "dataLength": 47,
                "memSize": 16,
                "file": "TreasureClassEx",
                "field": "Treasure Class"
            }
        },
        {
            "name": "TreasureClassDesecratedUnique",
            "altNames": [
                "TreasureClassDesecratedUnique(N)",
                "TreasureClassDesecratedUnique(H)"
            ],
            "description": "Defines which Treasure Class is used by the monster when it is killed while desecrated (Terrorized). Used for Unique monster types. If this field is empty, $!#TreasureClassUnique!$ is used.",
            "type": {
                "type": "reference",
                "dataLength": 47,
                "memSize": 16,
                "file": "TreasureClassEx",
                "field": "Treasure Class"
            }
        },
        {
            "name": "TreasureClassHerald",
            "altNames": [
                "TreasureClassHerald(N)",
                "TreasureClassHerald(H)"
            ],
            "description": "Defines which Treasure Class is used by the monster when it is killed. Used for Herald monster types. This is checked before the Champion and Unique Treasure Classes and has no desecrated variant.",
            "type": {
                "type": "reference",
                "dataLength": 47,
                "memSize": 16,
                "file": "TreasureClassEx",
                "field": "Treasure Class"
            }
        },
        {
            "name": "TCQuestId",
            "description": "Defines the quest (by its quest index) that controls the $!#TreasureClassQuest!$ drop. If this is not 0 and $!#TreasureClassQuest!$ is set for the current difficulty, the quest Treasure Class is used when the killing player (or the owner of the killing pet) does not yet have that quest completed (quest flags 0, 1 and 15 not set) and does not have the quest flag given by $!#TCQuestCP!$.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            },
            "appendField": {
                "file": "enums",
                "field": "Quest Flags"
            },
            "d2rExcel": {
                "validation": {
                    "type": "foreign",
                    "foreignFile": "enums",
                    "foreignField": "Quest Flags"
                }
            }
        },
        {
            "name": "TCQuestCP",
            "description": "Controls which Quest Checkpoint (quest flag index within the quest given by $!#TCQuestId!$) stops the $!#TreasureClassQuest!$ from being used. While the killing player does not have this flag set (and has not completed the quest), the $!#TreasureClassQuest!$ field is used, based on the game's current difficulty.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            },
            "appendField": {
                "file": "enums",
                "field": "Quest Checkpoints"
            },
            "d2rExcel": {
                "validation": {
                    "type": "foreign",
                    "foreignFile": "enums",
                    "foreignField": "Quest Checkpoints"
                }
            }
        },
        {
            "name": "SplEndDeath",
            "description": "Controls a special case death handler for the monster that is ran on the server side",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            },
            "d2rExcel": {
                "validation": {
                    "type": "table",
                    "tableModelColumn": 0,
                    "tableViewColumn": 1,
                    "tableStartRow": 1
                }
            },
            "table": [
                [
                    "Code",
                    "Name",
                    "Description"
                ],
                [
                    "0",
                    "Nothing",
                    "Do nothing"
                ],
                [
                    "1",
                    "Minion",
                    "Change the monster into the monster type from the $!#minion1!$ field when this monster dies (not done for allied monsters)"
                ],
                [
                    "2",
                    "Kill Source",
                    "Kill the source unit that is related to this monster. Typically this is a mount type unit that the monster is riding when it dies"
                ],
                [
                    "3",
                    "Delete",
                    "Remove the unit from the game. Note: no handler for this value was found in the game code (version 3.1.x), so it behaves like 0."
                ]
            ]
        },
        {
            "name": "SplGetModeChart",
            "description": "Boolean Field. If not 0, then check special case handlers of certain monsters (identified by their own row number in this file, not by $!#BaseId!$) while they are using a certain mode and perform a function. If equals 0, then ignore this.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            },
            "table": [
                [
                    "Row (monster class)",
                    "$!#Id!$",
                    "Description"
                ],
                [
                    "243<br>333<br>705",
                    "diablo<br>diablo clone<br>uberdiablo",
                    "If current mode equals Skill 3 (S3) or Skill 4 (S4), then do a generic attack function"
                ],
                [
                    "403",
                    "trappedsoul1",
                    "If current mode equals Attack 1 (A1), Attack 2 (A2), Skill 1 (S1), or Skill 2 (S2), then do a generic attack function and end it with setting the monster to start the Skill 1 mode and skip the AI pause"
                ],
                [
                    "543",
                    "baalthrone",
                    "If the current mode equals Skill 3 (S3), then tell the monster to do its Cast mode (SC)"
                ],
                [
                    "544<br>570<br>709",
                    "baalcrab<br>baalclone<br>uberbaal",
                    "If the current mode equals Skill 3 (S3), then tell the monster to do its Cast mode (SC)"
                ],
                [
                    "417<br>418",
                    "shadowwarrior<br>shadowmaster",
                    "If the current mode equals Skill 4 (S4), then tell the monster to do a generic attack function"
                ]
            ]
        },
        {
            "name": "SplEndGeneric",
            "description": "Boolean Field. If not 0, then check special case handlers of monsters with specific $!#BaseId!$ fields while they are ending certain modes and perform a function. Note that this field is read from the row of the monster's $!#BaseId!$, not from the monster's own row. If equals 0, then ignore this.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            },
            "table": [
                [
                    "Index",
                    "$!#BaseId!$",
                    "Mode that is ending",
                    "Description"
                ],
                [
                    "110",
                    "vulture1",
                    "Skill 1 (S1)",
                    "Process the event Run AI"
                ],
                [
                    "118",
                    "willowwisp1",
                    "Walk (WL)",
                    "Process the event Run AI"
                ],
                [
                    "136",
                    "batdemon1",
                    "Skill 3 (S3) or Skill 4 (S4)",
                    "Process the event Run AI"
                ],
                [
                    "230<br>231",
                    "firebeast<br>iceglobe",
                    "Any mode",
                    "Process the event Run AI"
                ],
                [
                    "247",
                    "frogdemon1",
                    "Sequence (xx)",
                    "Process the event Run AI"
                ],
                [
                    "403",
                    "trappedsoul1",
                    "Any mode",
                    "Process the event Run AI"
                ]
            ]
        },
        {
            "name": "SplClientEnd",
            "description": "Boolean Field. If not 0, then on the client side, check special case handlers of monsters with specific $!#BaseId!$ fields while they are ending certain modes and perform a function. Note that this field is read from the row of the monster's $!#BaseId!$, not from the monster's own row. If equals 0, then ignore this.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            },
            "table": [
                [
                    "Index",
                    "$!#BaseId!$",
                    "Mode that is ending",
                    "Description"
                ],
                [
                    "110",
                    "vulture1",
                    "Skill 1 (S1)",
                    "Ignore setting the monster back to Neutral (NU)"
                ],
                [
                    "403<br>404",
                    "trappedsoul1<br>trappedsoul2",
                    "Skill 1 (S1)<br>or Skill 2 (S2)<br>or Attack 1 (A1)<br>or Attack 2 (A2)",
                    "Set the mode to Skill 1 (S1)"
                ],
                [
                    "136",
                    "batdemon1",
                    "Skill 3 (S3)",
                    "Set the mode to Skill 4 (S4)"
                ],
                [
                    "136",
                    "batdemon1",
                    "Skill 4 (S4)",
                    "Ignore setting the monster back to Neutral (NU)"
                ],
                [
                    "118<br>231",
                    "willowwisp1<br>iceglobe",
                    "Walk (WL)",
                    "Ignore setting the monster back to Neutral (NU)"
                ],
                [
                    "497",
                    "catapult1",
                    "Attack 1 (A1)",
                    "Remove the siege missile and add a new one"
                ],
                [
                    "247",
                    "frogdemon1",
                    "Sequence (xx)",
                    "Ignore setting the monster back to Neutral (NU)"
                ],
                [
                    "284",
                    "maggotqueen1",
                    "Dead (DD)",
                    "Ignore setting the monster back to Neutral (NU)"
                ]
            ]
        }
    ]
}
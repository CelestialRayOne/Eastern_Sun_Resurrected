// To let users open the HTML files directly without a local server, we need to eliminate any CORS requests like "fetch".
// Workaround is to place json into .js files and then load them via html script tags.
// https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS/Errors/CORSRequestNotHttp
files["SharedItems"] = {
    "title": "Shared Items",
    "referenceFiles": [
        "enums"
    ],
    "notSearchable": true,
    "noHtml": true,
    "guideOnly": true,
    "codeDependency": "armor",
    "overview": "The items files ($!weapons!$, $!armor!$, $!misc!$) are loaded together and share most fields. These are the shared fields.<br>All three files are read with the same column table, so every column documented on the weapons, armor and misc pages is accepted in any of the three files (for example $!armor#minac!$ is also parsed from weapons.txt); the per-file pages only list the columns that are meaningful for that item category.<br>The rows are concatenated in the order weapons, armor, misc into one item list; an item's index (its 'class') is its position in that combined list, and the game decides whether an item is a weapon, armor or misc entry by which of the three ranges its index falls in. Item codes must be unique across all three files (they are hashed together into one code table).<br>After loading, the game also builds a separate list of the items whose $!#version!$ equals 0 (the items available in Classic games).",
    "fields": [
        {
            "name": "name",
            "description": "Reference field to define the item.",
            "type": {
                "type": "comment",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "version",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 16
            },
            "description": "Defines which game version to create this item (0 = Classic mode | 100 = Expansion mode).<br>The game treats any value of 100 or higher as an Expansion-only item: such items are not dropped from treasure classes, not sold by NPCs and not picked as random base items in Classic games. Only items with a value of exactly 0 are added to the Classic item list, so values between 1 and 99 should not be used. Classic (version 0) weapons and armor also follow the Classic socket limits (at most 3 random sockets, 2 for helms) and do not get $!#auto prefix!$ affixes."
        },
        {
            "name": "compactsave",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            },
            "description": "Boolean Field. If equals 1, then only the item's base stats will be stored in the character save, but not any modifiers or additional stats. If equals 0, then all of the items stats will be saved.<br>Items with this flag can also never be personalized (see $!#Nameable!$)."
        },
        {
            "name": "rarity",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            },
            "description": "Used only when the game picks a random base item directly from weapons/armor/misc (for example items created by some objects such as weapon racks, and the random base-item fallback used by the item generator), not for normal treasure class drops (those use $!ItemTypes#Rarity!$ in the automatic treasure classes). When such a pick is made, an item is only eligible if $!#spawnable!$ is enabled, $!#quest!$ is 0, its $!#level!$ is not greater than the requested item level, and it passes a 1 in (rarity - Act) chance. Act here is the 0-based Act of the area level whose ID equals the requested item level (the game uses the item level number as an area level ID for this). If rarity is less than or equal to that Act number, the test always passes. The higher the value, the rarer the item."
        },
        {
            "name": "spawnable",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            },
            "description": "Boolean Field. If equals 1, then this item can be randomly spawned. If equals 0, then this item will never randomly spawn.<br>This flag is also required for the item to be added to the automatic item-type treasure classes, to be picked as a random base item, and to be sold by NPC stores."
        },
        {
            "name": "DropConditionCalc",
            "description": "If the evaluated result of this condition is 0, then prevent the item from being randomly dropped in treasure classes.",
            "type": {
                "type": "parse",
                "dataLength": 255,
                "memSize": 0,
                "description": "Treasure Class scope BBE. See <a href=\"../docs/bbe-calc.html\" target=\"_blank\" class=\"reference-link\">BBE/Calc Fields</a>"
            }
        },
        {
            "name": "speed",
            "description": "If the item type is an armor, then this will affect the Walk/Run Speed reduction when wearing the armor (applied as a negative velocity percent). If the item type is a weapon, then this will affect the Attack Speed reduction when wearing the weapon (applied as a negative attack-rate value).<br>For body armor, this value also increases the stamina drain while running: the drain is multiplied by (speed / 10 + 1).",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "reqstr",
            "description": "Defines the amount of the Strength attribute needed to use the item.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 16
            }
        },
        {
            "name": "reqdex",
            "description": "Defines the amount of the Dexterity attribute needed to use the item.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 16
            }
        },
        {
            "name": "durability",
            "description": "Defines the base durability amount that the item will spawn with. The item's maximum durability is set to this value (capped at 255) and its current durability is randomly set between half of it and the full value. Set and Unique quality items multiply these values. A value of 0 means the item has no durability.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "nodurability",
            "description": "Boolean Field. If equals 1, then the item will not have durability. If equals 0, then the item will have durability.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "level",
            "description": "Controls the base item level. This is used for determining when the item is allowed to drop, such as making sure that the item level is not greater than the monster's level or the area level.<br>It also decides which automatic item-type treasure class the item belongs to (an item of level L is placed in the group 3 * ceil(L / 3), for example level 5 goes into 'armo6'), is used in the magic affix level formula (see $!#magic lvl!$), and NPC stores only sell the item when the store level is at least this value.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "ShowLevel",
            "description": "Boolean Field. If equals 1, then display the item level next to the item name. If equals 0, then ignore this.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "levelreq",
            "description": "Controls the player level requirement for being able to use the item.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "cost",
            "description": "Defines the base gold cost of the item. This is the base value used to calculate the price when buying the item from an NPC, selling it to an NPC and repairing it, and for Expansion items also the gambling price (see $!#gamble cost!$). This can be affected by item modifiers, quantity, charges, socketed items (each socketed item adds half of its own cost) and the rarity of the item.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "gamble cost",
            "description": "Defines the gambling gold cost of the item on the Gambling UI, but only in these cases:<br>- For Classic items ($!#version!$ 0), the gamble price is the gamble cost of the item's normal version (see $!#normcode!$), with no further price reduction.<br>- For Expansion items, the gamble cost is only used for rings ('rin') and amulets ('amu'). All other Expansion items use a price calculated from the normal version's $!#cost!$, $!#level!$ and stack size, the character level and the cost and level of the $!#ubercode!$ / $!#ultracode!$ versions.<br>For Expansion items, price reductions from the player's stats are applied afterwards (up to 99%).",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "code",
            "description": "Defines a unique 3 letter/number code for the item. This is used as an identifier to reference the item.",
            "type": {
                "type": "text",
                "dataLength": 4,
                "memSize": 32
            }
        },
        {
            "name": "namestr",
            "description": "String Key that is used for the base item name.",
            "type": {
                "type": "string",
                "dataLength": 255,
                "memSize": 16
            }
        },
        {
            "name": "magic lvl",
            "description": "Defines the magic level of the item, which can affect how magical item modifiers that can appear on the item (See $!automagic!$).<br>When picking affixes, the game uses an affix level: if this value is greater than 0, the affix level is max(item level, $!#level!$) + magic lvl. If it is 0, the default formula is used: with q = $!#level!$ / 2, the affix level is max(item level, $!#level!$) - q when that is below 99 - q, otherwise 2 * max(item level, $!#level!$) - 99. The result is limited to 1-99.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "auto prefix",
            "description": "Automatically picks an item affix from a designated $!automagic#group!$ value and adds it to the item, in addition to its normal affixes. This is only used for Expansion items ($!#version!$ 100 or higher), and it is applied to items of Low, Normal, Superior, Magic, Rare, Crafted and Tempered quality (not Set or Unique). If equals 0, then no automatic affix is added.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 16
            }
        },
        {
            "name": "alternategfx",
            "description": "Uses a unique 3 letter/number code similar to the defined $!#code!$ fields to determine what in-game graphics to display on the player character when the item is equipped.",
            "type": {
                "type": "text",
                "dataLength": 4,
                "memSize": 32
            }
        },
        {
            "name": "normcode",
            "description": "Links to a $!#code!$ field to determine the normal version of the item. Used to decide the item's tier (for example by Horadric Cube item-tier inputs) and to find the normal version for gamble prices (see $!#gamble cost!$).",
            "type": {
                "type": "text",
                "dataLength": 4,
                "memSize": 32
            }
        },
        {
            "name": "ubercode",
            "description": "Links to a $!#code!$ field to determine the Exceptional version of the item. An item whose own $!#code!$ equals its ubercode or ultracode is treated as an 'uber' item (Exceptional/Elite) when choosing the $!itemratio!$ row. In Nightmare and Hell NPC stores (character level above 25), there is a chance that the store sells this Exceptional version instead (see $!#NightmareUpgrade!$). It is also used in the Expansion gamble price formula.",
            "type": {
                "type": "text",
                "dataLength": 4,
                "memSize": 32
            }
        },
        {
            "name": "ultracode",
            "description": "Links to a $!#code!$ field to determine the Elite version of the item. An item whose own $!#code!$ equals its ultracode is treated as an 'uber' item when choosing the $!itemratio!$ row. In Hell NPC stores (Expansion games, character level above 25), there is a chance that the store sells this Elite version instead (see $!#HellUpgrade!$). It is also used in the Expansion gamble price formula.",
            "type": {
                "type": "text",
                "dataLength": 4,
                "memSize": 32
            }
        },
        {
            "name": "component",
            "description": "Determines the layer of player animation when the item is equipped. This uses a code referenced from the $!Composit!$ file.",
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
                    "Description"
                ],
                [
                    "0",
                    "Head"
                ],
                [
                    "1",
                    "Torso"
                ],
                [
                    "2",
                    "Legs"
                ],
                [
                    "3",
                    "Right Arm"
                ],
                [
                    "4",
                    "Left Arm"
                ],
                [
                    "5",
                    "Right Hand"
                ],
                [
                    "6",
                    "Left Hand"
                ],
                [
                    "7",
                    "Shield"
                ],
                [
                    "8",
                    "Special 1"
                ],
                [
                    "9",
                    "Special 2"
                ],
                [
                    "10",
                    "Special 3"
                ],
                [
                    "11",
                    "Special 4"
                ],
                [
                    "12",
                    "Special 5"
                ],
                [
                    "13",
                    "Special 6"
                ],
                [
                    "14",
                    "Special 7"
                ],
                [
                    "15",
                    "Special 8"
                ],
                [
                    "16",
                    "Nothing"
                ]
            ],
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "invwidth",
            "description": "Defines the width of grid cells that the item occupies in the player inventory.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "invheight",
            "description": "Defines the height of grid cells that the item occupies in the player inventory.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "hasinv",
            "description": "Boolean Field. If equals 1, then the item will have its own inventory allowing for the capability to socket gems, runes, or jewels. If equals 0, then the item cannot have sockets.<br>Only items with this flag, that are not stackable and have a maximum socket count above 0 (see $!#gemsockets!$) can spawn with random sockets. This can happen for Normal and Superior quality drops (not Low quality) with a 33% chance. The maximum is limited to 3 in Normal, 4 in Nightmare and 6 in Hell difficulty, and the number of sockets is random from 1 up to that maximum. Classic items ($!#version!$ 0) always get the maximum, limited to 3 (2 for helms), and Classic body armor never gets random sockets.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "gemsockets",
            "description": "Controls the maximum number of sockets allowed on this item. The real maximum is the smallest of: this value, the item's size ($!#invwidth!$ x $!#invheight!$), 6, and the $!ItemTypes#MaxSockets#!$ value chosen by item level (MaxSockets1 if the item level is at most $!ItemTypes#MaxSocketsLevelThreshold1!$, MaxSockets2 if at most MaxSocketsLevelThreshold2, otherwise MaxSockets3).",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "gemapplytype",
            "description": "Determines which affect from a gem or rune will be applied when it is socketed into this item (See $!gems!$). Values of 3 or more trigger an assertion.",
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
                    "Description"
                ],
                [
                    "0",
                    "Weapon (uses the weapon modifiers of $!gems!$)"
                ],
                [
                    "1",
                    "Armor or Helmet (uses the helm modifiers of $!gems!$)"
                ],
                [
                    "2",
                    "Shield (uses the shield modifiers of $!gems!$)"
                ]
            ],
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "flippyfile",
            "description": "Controls which DC6 file to use for displaying the item in the game world when it is dropped on the ground (uses the file name as the input).",
            "type": {
                "type": "text",
                "dataLength": 31,
                "memSize": 0
            }
        },
        {
            "name": "invfile",
            "description": "Controls which DC6 file to use for displaying the item graphics in the inventory (uses the file name as the input).",
            "type": {
                "type": "text",
                "dataLength": 31,
                "memSize": 0
            }
        },
        {
            "name": "uniqueinvfile",
            "description": "Controls which DC6 file to use for displaying the item graphics in the inventory when it is a Unique quality item (uses the file name as the input).",
            "type": {
                "type": "text",
                "dataLength": 31,
                "memSize": 0
            }
        },
        {
            "name": "setinvfile",
            "description": "Controls which DC6 file to use for displaying the item graphics in the inventory when it is a Set quality item (uses the file name as the input).",
            "type": {
                "type": "text",
                "dataLength": 31,
                "memSize": 0
            }
        },
        {
            "name": "useable",
            "description": "Boolean Field. If equals 1, then the item can be used with the right-click mouse button command (this only works with specific belt items or quest items). If equals 0, then ignore this.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "stackable",
            "description": "Boolean Field. If equals 1, then the item will use a quantity field and handle stacking functionality. This can depend on if the item type is throwable, is a type of ammunition, or is some other kind of miscellaneous item. If equals 0, then the item cannot be stacked.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "minstack",
            "description": "Controls the minimum stack count or quantity that is allowed on the item. This field depends on the $!#stackable!$ field being enabled. It is also the lowest quantity a newly created item can spawn with (see $!#spawnstack!$).",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "maxstack",
            "description": "Controls the maximum stack count or quantity that is allowed on the item. This field depends on the $!#stackable!$ field being enabled. For weapons and ammunition this is also the upper limit of the random spawn quantity, which is rolled from $!#minstack!$ up to maxstack - 1.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "spawnstack",
            "description": "Controls the stack count or quantity that the item can spawn with. This field depends on the $!#stackable!$ field being enabled. It is only used for misc items (not weapons or ammunition): the spawn quantity is rolled from $!#minstack!$ up to spawnstack - 1. If spawnstack is 0 or lower than minstack, the larger of minstack and $!#maxstack!$ is used instead.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "Transmogrify",
            "description": "Boolean Field. If equals 1, then the item will use the transmogrify function. If equals 0, then ignore this. This field depends on the $!#useable!$ field being enabled.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "TMogType",
            "description": "Links to a $!#code!$ field to determine which item is chosen to transmogrify this item to.",
            "type": {
                "type": "text",
                "dataLength": 4,
                "memSize": 32
            }
        },
        {
            "name": "TMogMin",
            "description": "Controls the minimum quantity that the transmogrify item will have. This depends on what item was chosen in the $!#TMogType!$ field, and that the transmogrify item has quantity.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "TMogMax",
            "description": "Controls the maximum quantity that the transmogrify item will have. This depends on what item was chosen in the $!#TMogType!$ field, and that the transmogrify item has quantity.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "type",
            "description": "This is the item's type, which controls how the item functions.",
            "type": {
                "type": "reference",
                "dataLength": 4,
                "memSize": 16,
                "file": "ItemTypes",
                "field": "Code"
            }
        },
        {
            "name": "type2",
            "description": "Secondary item type. This is optional but can add more functionalities and possibilities with the item. It is only used for item type checks (an item counts as a member of type2 and everything type2 is equivalent to); all other ItemTypes settings come from $!#type!$. A value that resolves to the first ItemTypes row is treated as empty.",
            "type": {
                "type": "reference",
                "dataLength": 4,
                "memSize": 16,
                "file": "ItemTypes",
                "field": "Code"
            }
        },
        {
            "name": "dropsound",
            "description": "Sound used when the item is dropped on the ground.",
            "type": {
                "type": "reference",
                "dataLength": 47,
                "memSize": 16,
                "file": "sounds",
                "field": "Sound"
            }
        },
        {
            "name": "dropsfxframe",
            "description": "Defines which frame in the $!#flippyfile!$ animation to play the $!#dropsound!$ sound when the item is dropped on the ground.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "usesound",
            "description": "Sound used when the item is moved in the inventory or used.",
            "type": {
                "type": "reference",
                "dataLength": 47,
                "memSize": 16,
                "file": "sounds",
                "field": "Sound"
            }
        },
        {
            "name": "unique",
            "description": "Boolean Field. If equals 1, then the item can only spawn as a Unique quality type. If equals 0, then the item can spawn as other quality types.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "transparent",
            "description": "Boolean Field. If equals 1, then the item will be drawn transparent on the player model (similar to ethereal models). If equals 0, then the item will appear solid on the player model.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "transtbl",
            "description": "Controls what type of transparency to use, based on the $!#transparent!$ field being enabled. Corresponds to a $!enums#ETRANSTYPE!$.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            },
            "appendField": {
                "file": "enums",
                "field": "ETRANSTYPE"
            },
            "d2rExcel": {
                "validation": {
                    "type": "foreign",
                    "foreignFile": "enums",
                    "foreignField": "ETRANSTYPE"
                }
            }
        },
        {
            "name": "lightradius",
            "description": "Controls the value of the light radius that this item can apply on the monster. This only affects monsters with this item equipped, not other types of units. This is ignored if the item's component on the monster is \"lit\", \"med\", or \"hvy\". If several components use items with a light radius, the largest value is used.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "belt",
            "description": "Controls which belt type to use for belt items only. This field determines what index entry in the $!belts!$ file to use.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "quest",
            "description": "Controls what quest class is tied to the item which can enable certain item functionalities for a specific quest. Any value greater than 0 will also mean the item is flagged as a quest item, which can affect how it is displayed in tooltips (quest color), how it is traded with other players, its item rarity, and how it cannot be sold to an NPC. If equals 0, then the item will not be flagged as a quest item.<br>Quest items are never added to the automatic treasure classes or picked as random base items, always use the Normal row of $!itemratio!$, and become Unique quality when their item type has $!ItemTypes#Magic!$ enabled.",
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
                    "Description"
                ],
                [
                    "0",
                    "Not a quest item"
                ],
                [
                    "1",
                    "Act 1 Prologue"
                ],
                [
                    "2",
                    "Den of Evil"
                ],
                [
                    "3",
                    "Sisters' Burial Grounds"
                ],
                [
                    "4",
                    "Tools of the Trade"
                ],
                [
                    "5",
                    "The Search for Cain"
                ],
                [
                    "6",
                    "The Forgotten Tower"
                ],
                [
                    "7",
                    "Sisters to the Slaughter"
                ],
                [
                    "8",
                    "Act 2 Prologue"
                ],
                [
                    "9",
                    "Radament's Lair"
                ],
                [
                    "10",
                    "The Horadric Staff"
                ],
                [
                    "11",
                    "The Tainted Sun"
                ],
                [
                    "12",
                    "The Arcane Sanctuary"
                ],
                [
                    "13",
                    "The Summoner"
                ],
                [
                    "14",
                    "The Seven Tombs"
                ],
                [
                    "15",
                    "Act 2 Traversed"
                ],
                [
                    "16",
                    "Lam Esen's Tome"
                ],
                [
                    "17",
                    "Khalim's Will"
                ],
                [
                    "18",
                    "Blade of the Old Religion"
                ],
                [
                    "19",
                    "The Golden Bird"
                ],
                [
                    "20",
                    "The Blackened Temple"
                ],
                [
                    "21",
                    "The Guardian"
                ],
                [
                    "22",
                    "Act 4 Prologue"
                ],
                [
                    "23",
                    "The Fallen Angel"
                ],
                [
                    "24",
                    "Terror's End"
                ],
                [
                    "25",
                    "The Hellforge"
                ],
                [
                    "26",
                    "Rogue Warning"
                ],
                [
                    "27",
                    "Guard in Town Warning"
                ],
                [
                    "28",
                    "Guard in Desert Warning"
                ],
                [
                    "29",
                    "Dark Wanderer Seen"
                ],
                [
                    "30",
                    "Angel Warning"
                ],
                [
                    "31",
                    "Respec from Akara Complete, Act 5 Prologue"
                ],
                [
                    "32",
                    "Siege on Harrogath"
                ],
                [
                    "33",
                    "Rescue on Mount Arreat"
                ],
                [
                    "34",
                    "Prison of Ice"
                ],
                [
                    "35",
                    "Betrayal of Harrogath"
                ],
                [
                    "36",
                    "Rite of Passage"
                ],
                [
                    "37",
                    "Eve of Destruction"
                ]
            ],
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "questdiffcheck",
            "description": "Boolean Field. If equals 1 and the $!#quest!$ field is enabled, then the game stores the difficulty in which the item was created on the item, and the item only counts for quest checks, inventory searches and quest events in that difficulty (in other difficulties the tooltip marks it as not usable). This means that the player can have more than 1 of the same quest item as long each they are obtained per difficulty mode (Normal / Nightmare / Hell). If equals 0 and the $!#quest!$ field is enabled, then the item counts for the quest regardless of difficulty.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "missiletype",
            "description": "Points to an entry's index in $!Missiles!$, which determines what type of missile is used when using the throwing weapons",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 16
            }
        },
        {
            "name": "durwarning",
            "description": "Controls the threshold value for durability to display the low durability warning UI. This is only used if the item has durability.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "qntwarning",
            "description": "Controls which low quantity warning the item uses in the HUD when it is equipped in a hand slot. 0 means no warning. Values 1 to 5 select a warning category; the quantity thresholds for each warning level are defined by the warning widget, not by this file. The quantity checked includes all other items in the inventory with the same $!#code!$. Values of 6 or more trigger an assertion. This is only used if the item has stacks.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "mindam",
            "description": "The minimum physical damage provided by the item (0-255). Set as the item's one-handed minimum damage.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "maxdam",
            "description": "The maximum physical damage provided by the item (0-255). Set as the item's one-handed maximum damage.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "StrBonus",
            "description": "The percentage multiplier that gets multiplied the player's current Strength attribute value to modify the bonus damage percent from the equipped item: bonus damage % += StrBonus * Strength / 100. If this equals 1, then default the value to 100. If this equals 0, Strength gives no damage bonus.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 16
            }
        },
        {
            "name": "DexBonus",
            "description": "The percentage multiplier that gets multiplied the player's current Dexterity attribute value to modify the bonus damage percent from the equipped item: bonus damage % += DexBonus * Dexterity / 100. If this equals 1, then default the value to 100. If this equals 0, Dexterity gives no damage bonus.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 16
            }
        },
        {
            "name": "gemoffset",
            "description": "This field is filled in by the game when $!gems!$ is loaded and the value entered in this file has no reliable effect. For every gem, rune or jewel listed in $!gems!$, the game stores the index of its gems.txt row here, and uses it to find which gems.txt modifiers to apply when that item is socketed (together with the socketed-into item's $!#gemapplytype!$). Leave this field at 0.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "bitfield1",
            "description": "Controls different flags that can affect the item. Uses an integer value to check against different bit fields by using the \"&\" operator. For example, if the value equals 5 (binary = 101) then that returns true for both the 4 (binary = 100) and 1 (binary = 1) bit field values.<br>Bit 1: the item may be sold in Magical quality by NPC stores (see $!#NPCMagicMin!$); it is also required for items picked by the game's forced-quality debug drop modes.<br>Bit 2: weapons spawned by certain objects (weapon racks, object operate function 21) must have this bit; it is also checked by a skill routine for equipped items.",
            "bittable": [
                "Allow the item to be capable of having Magic quality",
                "The item is classified as metal",
                "The item is classified as a spellcaster item (currently does nothing)",
                "The item is classified as a skill based item (currently does nothing)"
            ],
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "NPCMin",
            "altNames": [
                "CharsiMin",
                "GheedMin",
                "AkaraMin",
                "FaraMin",
                "LysanderMin",
                "DrognanMin",
                "HratliMin",
                "AlkorMin",
                "OrmusMin",
                "ElzixMin",
                "AshearaMin",
                "CainMin",
                "HalbuMin",
                "JamellaMin",
                "LarzukMin",
                "MalahMin",
                "AnyaMin"
            ],
            "description": "Minimum amount of this item type in Normal rarity that the NPC can sell at once. The Normal copies are only offered while the store level (character level + 5, limited in Normal difficulty) is below 25; otherwise only Magical copies and $!#PermStoreItem!$ items are sold. The amount is rolled from NPCMin to NPCMax (both inclusive).",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "NPCMax",
            "altNames": [
                "CharsiMax",
                "GheedMax",
                "AkaraMax",
                "FaraMax",
                "LysanderMax",
                "DrognanMax",
                "HratliMax",
                "AlkorMax",
                "OrmusMax",
                "ElzixMax",
                "AshearaMax",
                "CainMax",
                "HalbuMax",
                "JamellaMax",
                "LarzukMax",
                "MalahMax",
                "AnyaMax"
            ],
            "description": "Maximum amount of this item type in Normal rarity that the NPC can sell at once. If it is lower than the minimum, the minimum amount is used. The NPC only stocks the item if this field or $!#NPCMagicMax!$ is greater than 0 (and $!#spawnable!$ is enabled).",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "NPCMagicMin",
            "altNames": [
                "CharsiMagicMin",
                "GheedMagicMin",
                "AkaraMagicMin",
                "FaraMagicMin",
                "LysanderMagicMin",
                "DrognanMagicMin",
                "HratliMagicMin",
                "AlkorMagicMin",
                "OrmusMagicMin",
                "ElzixMagicMin",
                "AshearaMagicMin",
                "CainMagicMin",
                "HalbuMagicMin",
                "JamellaMagicMin",
                "LarzukMagicMin",
                "MalahMagicMin",
                "AnyaMagicMin"
            ],
            "description": "Minimum amount of this item type in Magical rarity that the NPC can sell at once. Magical copies are only offered when bit 1 of $!#bitfield1!$ is set and the store level is at least $!#NPCMagicLvl!$.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "NPCMagicMax",
            "altNames": [
                "CharsiMagicMax",
                "GheedMagicMax",
                "AkaraMagicMax",
                "FaraMagicMax",
                "LysanderMagicMax",
                "DrognanMagicMax",
                "HratliMagicMax",
                "AlkorMagicMax",
                "OrmusMagicMax",
                "ElzixMagicMax",
                "AshearaMagicMax",
                "CainMagicMax",
                "HalbuMagicMax",
                "JamellaMagicMax",
                "LarzukMagicMax",
                "MalahMagicMax",
                "AnyaMagicMax"
            ],
            "description": "Maximum amount of this item type in Magical rarity that the NPC can sell at once. The amount is rolled from NPCMagicMin to NPCMagicMax; when the store level is 25 or higher, the maximum is randomly raised by 1 or 2. If it is lower than the minimum, the minimum amount is used.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "NPCMagicLvl",
            "altNames": [
                "CharsiMagicLvl",
                "GheedMagicLvl",
                "AkaraMagicLvl",
                "FaraMagicLvl",
                "LysanderMagicLvl",
                "DrognanMagicLvl",
                "HratliMagicLvl",
                "AlkorMagicLvl",
                "OrmusMagicLvl",
                "ElzixMagicLvl",
                "AshearaMagicLvl",
                "CainMagicLvl",
                "HalbuMagicLvl",
                "JamellaMagicLvl",
                "LarzukMagicLvl",
                "MalahMagicLvl",
                "AnyaMagicLvl"
            ],
            "description": "Minimum store level needed before this NPC sells the item in Magical rarity. The store level is the character level + 5 (limited per Act in Normal difficulty). It does not change the level of the generated item or its affixes.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "Transform",
            "description": "Controls the color palette change of the item for the character model graphics. Corresponds to a $!enums#EITRANSFORMCLASS!$.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            },
            "appendField": {
                "file": "enums",
                "field": "EITRANSFORMCLASS"
            },
            "d2rExcel": {
                "validation": {
                    "type": "foreign",
                    "foreignFile": "enums",
                    "foreignField": "EITRANSFORMCLASS"
                }
            }
        },
        {
            "name": "InvTrans",
            "description": "Controls the color palette change of the item for the inventory graphics. Corresponds to a $!enums#EITRANSFORMCLASS!$.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            },
            "appendField": {
                "file": "enums",
                "field": "EITRANSFORMCLASS"
            },
            "d2rExcel": {
                "validation": {
                    "type": "foreign",
                    "foreignFile": "enums",
                    "foreignField": "EITRANSFORMCLASS"
                }
            }
        },
        {
            "name": "SkipName",
            "description": "Boolean Field. If equals 1 and the item is Unique rarity, then skip adding the item's base name in its title. If equals 0, then ignore this.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "NightmareUpgrade",
            "description": "Links to another item's $!#code!$ field. Used to determine which item will replace this item when being generated in the NPC's store while the game is playing in Nightmare difficulty. This only happens when the character level is above 25. First there is a chance of (4000 + 64 * store level) / 100000 that the item's $!#ubercode!$ version is sold instead; if that does not happen, this field is used. If this field's $!#code!$ equals \"xxx\", then this item will not change in this difficulty.",
            "type": {
                "type": "text",
                "dataLength": 4,
                "memSize": 32
            }
        },
        {
            "name": "HellUpgrade",
            "description": "Links to another item's $!#code!$ field. Used to determine which item will replace this item when being generated in the NPC's store while the game is playing in Hell difficulty. This only happens when the character level is above 25. The game first makes one roll out of 100000: below 1000 + 16 * store level it picks the $!#ultracode!$ version (Expansion only), otherwise below 5000 + 128 * store level it picks the $!#ubercode!$ version. If this field is not \"xxx\", it then replaces the result. If this field's $!#code!$ equals \"xxx\", then this field does not change the item.",
            "type": {
                "type": "text",
                "dataLength": 4,
                "memSize": 32
            }
        },
        {
            "name": "Nameable",
            "description": "Boolean Field. If equals 1, then the item's name can be personalized by Anya for the Act 5 Betrayal of Harrogath quest reward. If equals 0, then the item cannot be used for the personalized name reward. Gold, quivers, player body parts, items with $!#compactsave!$ enabled and items that are already personalized (or otherwise flagged) can never be personalized.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "PermStoreItem",
            "description": "Boolean Field. If equals 1, then this item will always appear on the NPC's store (one Normal-quality copy; ammunition such as arrows and bolts is given a full stack). The item still needs $!#spawnable!$ enabled and the NPC's Max or MagicMax value above 0. The Min/Max amounts are not used for permanent items. If equals 0, then the item will randomly appear on the NPC's store when appropriate.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "EventItem",
            "description": "Boolean Field. If equals 1, then this item will have its named colored with the $!enums#FONTCOLOR!$ \"EventItemsColor\".",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "UICatOverride",
            "description": "Allows this item to override what UI Category it should use (for loot filter and chronicle uniques page). If there's no override, this item will belong to the category that its type1 field uses. If Null, this item will be excluded from lootfilter / chronicle. If a valid UI Category, this item will belong to that UI category instead of the one its type would usually put it in.",
            "type": {
                "type": "reference",
                "dataLength": 47,
                "memSize": 8,
                "file": "ItemUICategories",
                "field": "Name"
            }
        },
        {
            "name": "diablocloneweight",
            "description": "The amount of weight added to the diablo clone progress when this item is sold. When offline, selling this item will instead immediately spawn diablo clone. If this value is 0 or lower, the weight from the item's set or unique entry ($!SetItems!$ / $!UniqueItems!$) is used instead.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        }
    ],
    "ignoreFields": [
        "minac",
        "maxac",
        "block",
        "rArm",
        "lArm",
        "Torso",
        "Legs",
        "rSPad",
        "lSPad",
        "1or2handed",
        "2handed",
        "2handmindam",
        "2handmaxdam",
        "2handedwclass",
        "hit class",
        "minmisdam",
        "maxmisdam",
        "rangeadder",
        "wclass",
        "autobelt",
        "BetterGem",
        "multibuy",
        "spellicon",
        "pSpell",
        "state",
        "cstate1",
        "cstate2",
        "len",
        "stat1",
        "stat2",
        "stat3",
        "calc1",
        "calc2",
        "calc3",
        "spelldesc",
        "spelldescstr",
        "spelldescstr2",
        "spelldesccalc",
        "spelldesccolor",
        "AdvancedStashStackable",
        "UsageConditionCalc",
        "missile",
        "subtype"
    ]
}
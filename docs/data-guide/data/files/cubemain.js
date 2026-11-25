// To let users open the HTML files directly without a local server, we need to eliminate any CORS requests like "fetch".
// Workaround is to place json into .js files and then load them via html script tags.
// https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS/Errors/CORSRequestNotHttp
files["cubemain"] = {
    "title": "cubemain.txt",
    "referenceFiles": [
        "PlayerClass"
    ],
    "d2rExcel": {
        "freezeColumns": 1
    },
    "overview": "This file controls the recipes for the Horadric Cube. When the player presses Transmute, the game checks the recipes in file order and uses the first recipe whose requirements all match the items in the cube: it must be enabled, allowed by the ladder and version settings, the difficulty must be at least $!cubemain#min diff!$, the class must match, the number of items in the cube must equal $!cubemain#numinputs!$, the $!cubemain#op!$ check must pass and every input must be matched by a different item. If the recipe has no usable output (for example a portal that cannot be opened), nothing is consumed. Any column field name starting with \"*\" is considered a comment field and is not used by the game.",
    "fields": [
        {
            "name": "description",
            "description": "This is a reference field to define the cube recipe",
            "type": {
                "type": "comment",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "enabled",
            "description": "Boolean field. If equals 1, then the recipe can be used in-game. If equals 0, then the recipe cannot be used in-game.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "firstLadderSeason",
            "description": "Integer field. The first ladder season this cube recipe can be made on (inclusive). If blank or 0 then it is available in non-ladder. In the analyzed game build any value greater than 0 simply makes the recipe require a ladder game; the season number itself is not compared with the current season, and a negative $!cubemain#lastLadderSeason!$ removes the restriction.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 16
            }
        },
        {
            "name": "lastLadderSeason",
            "description": "Integer field. The last ladder season this cube recipe is ladder-only (inclusive). Must be used in conjunction with firstLadderSeason. In the analyzed game build this value is only checked for being negative: a negative value removes the ladder restriction, other values are not compared with the current season.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 16
            }
        },
        {
            "name": "min diff",
            "description": "The minimum game difficulty to use the recipe (0 = All Game Difficulties | 1 = Nightmare and Hell Difficulty only | 2 = Hell Difficulty only)",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "version",
            "description": "Defines which game version to use this recipe (0 = Classic mode | 100 = Expansion mode). Recipes with a value below 100 can be used in both Classic and Expansion games; recipes with 100 or more are skipped in Classic games.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 16
            }
        },
        {
            "name": "op",
            "description": "Uses a function as an additional input requirement for the recipe. Ops 1-14 are checked once for the recipe (date or player stats); ops 15-27 are checked against the item(s) that match $!cubemain#input 1!$ only; op 28 is checked against every input item. For the stat ops, a negative $!cubemain#param!$ (or one above the number of stats) skips the check, and $!cubemain#value!$ is shifted right by the stat's $!ItemStatCost#ValShift!$ before it is compared.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            },
            "d2rExcel": {
                "validation": {
                    "type": "table",
                    "tableModelColumn": 0,
                    "tableViewColumn": 0,
                    "tableStartRow": 1
                }
            },
            "table": [
                [
                    "Op ID",
                    "Parameters",
                    "Description"
                ],
                [
                    "(empty)",
                    "",
                    "Do nothing"
                ],
                [
                    "1",
                    "$!#param!$<br>$!#value!$",
                    "Require that the current day of the month is between $!#param!$ and $!#value!$ (both included)"
                ],
                [
                    "2",
                    "$!#value!$",
                    "Require that the current day of the week equals $!#value!$<br>(1=Sunday, 2=Monday, 3=Tuesday, 4=Wednesday, 5=Thursday, 6=Friday, 7=Saturday)"
                ],
                [
                    "3",
                    "$!#param!$<br>$!#value!$",
                    "Require that the player's current stat (using $!#param!$ as the stat ID from ItemStatCost.txt) is greater than or equal to $!#value!$"
                ],
                [
                    "4",
                    "$!#param!$<br>$!#value!$",
                    "Require that the player's current stat (using $!#param!$ as the stat ID from ItemStatCost.txt) is less than or equal to $!#value!$"
                ],
                [
                    "5",
                    "$!#param!$<br>$!#value!$",
                    "Require that the player's current stat (using $!#param!$ as the stat ID from ItemStatCost.txt) is not equal to $!#value!$"
                ],
                [
                    "6",
                    "$!#param!$<br>$!#value!$",
                    "Require that the player's current stat (using $!#param!$ as the stat ID from ItemStatCost.txt) is equal to $!#value!$"
                ],
                [
                    "7",
                    "$!#param!$<br>$!#value!$",
                    "Require that the player's base stat (using $!#param!$ as the stat ID from ItemStatCost.txt) is greater than or equal to $!#value!$"
                ],
                [
                    "8",
                    "$!#param!$<br>$!#value!$",
                    "Require that the player's base stat (using $!#param!$ as the stat ID from ItemStatCost.txt) is less than or equal to $!#value!$"
                ],
                [
                    "9",
                    "$!#param!$<br>$!#value!$",
                    "Require that the player's base stat (using $!#param!$ as the stat ID from ItemStatCost.txt) is not equal to $!#value!$"
                ],
                [
                    "10",
                    "$!#param!$<br>$!#value!$",
                    "Require that the player's base stat (using $!#param!$ as the stat ID from ItemStatCost.txt) is equal to $!#value!$"
                ],
                [
                    "11",
                    "$!#param!$<br>$!#value!$",
                    "Require that the player's non-base stat (using $!#param!$ as the stat ID from ItemStatCost.txt) is greater than or equal to $!#value!$"
                ],
                [
                    "12",
                    "$!#param!$<br>$!#value!$",
                    "Require that the player's non-base stat (using $!#param!$ as the stat ID from ItemStatCost.txt) is less than or equal to $!#value!$"
                ],
                [
                    "13",
                    "$!#param!$<br>$!#value!$",
                    "Require that the player's non-base stat (using $!#param!$ as the stat ID from ItemStatCost.txt) is not equal to $!#value!$"
                ],
                [
                    "14",
                    "$!#param!$<br>$!#value!$",
                    "Require that the player's non-base stat (using $!#param!$ as the stat ID from ItemStatCost.txt) is equal to $!#value!$"
                ],
                [
                    "15",
                    "$!#param!$<br>$!#value!$",
                    "Require that the $!#input 1!$ item's current stat (using $!#param!$ as the stat ID from ItemStatCost.txt) is greater than or equal to $!#value!$"
                ],
                [
                    "16",
                    "$!#param!$<br>$!#value!$",
                    "Require that the $!#input 1!$ item's current stat (using $!#param!$ as the stat ID from ItemStatCost.txt) is less than or equal to $!#value!$"
                ],
                [
                    "17",
                    "$!#param!$<br>$!#value!$",
                    "Require that the $!#input 1!$ item's current stat (using $!#param!$ as the stat ID from ItemStatCost.txt) is not equal to $!#value!$"
                ],
                [
                    "18",
                    "$!#param!$<br>$!#value!$",
                    "Require that the $!#input 1!$ item's current stat (using $!#param!$ as the stat ID from ItemStatCost.txt) is equal to $!#value!$"
                ],
                [
                    "19",
                    "$!#param!$<br>$!#value!$",
                    "Require that the $!#input 1!$ item's base stat (using $!#param!$ as the stat ID from ItemStatCost.txt) is greater than or equal to $!#value!$"
                ],
                [
                    "20",
                    "$!#param!$<br>$!#value!$",
                    "Require that the $!#input 1!$ item's base stat (using $!#param!$ as the stat ID from ItemStatCost.txt) is less than or equal to $!#value!$"
                ],
                [
                    "21",
                    "$!#param!$<br>$!#value!$",
                    "Require that the $!#input 1!$ item's base stat (using $!#param!$ as the stat ID from ItemStatCost.txt) is not equal to $!#value!$"
                ],
                [
                    "22",
                    "$!#param!$<br>$!#value!$",
                    "Require that the $!#input 1!$ item's base stat (using $!#param!$ as the stat ID from ItemStatCost.txt) is equal to $!#value!$"
                ],
                [
                    "23",
                    "$!#param!$<br>$!#value!$",
                    "Require that the $!#input 1!$ item's non-base stat (using $!#param!$ as the stat ID from ItemStatCost.txt) is greater than or equal to $!#value!$"
                ],
                [
                    "24",
                    "$!#param!$<br>$!#value!$",
                    "Require that the $!#input 1!$ item's non-base stat (using $!#param!$ as the stat ID from ItemStatCost.txt) is less than or equal to $!#value!$"
                ],
                [
                    "25",
                    "$!#param!$<br>$!#value!$",
                    "Require that the $!#input 1!$ item's non-base stat (using $!#param!$ as the stat ID from ItemStatCost.txt) is not equal to $!#value!$"
                ],
                [
                    "26",
                    "$!#param!$<br>$!#value!$",
                    "Require that the $!#input 1!$ item's non-base stat (using $!#param!$ as the stat ID from ItemStatCost.txt) is equal to $!#value!$"
                ],
                [
                    "27",
                    "$!#value!$",
                    "Require that the item's Mod Class is not equal to $!#value!$. An item's Mod Class value can be the item's unique ID or quality type, depending on the case."
                ],
                [
                    "28",
                    "",
                    "Checks that the item has the $!armor#quest!$ and $!armor#questdiffcheck!$ flag (includes $!weapons!$ and $!misc!$), then ensures that the item's quest difficulty equals the game's difficulty level. This is checked for every input item"
                ]
            ]
        },
        {
            "name": "param",
            "description": "Integer value used as a possible parameter for the \"op\" function. For op 1 this is the first allowed day of the month; for the stat ops it is the stat ID from $!ItemStatCost!$ (a negative value skips the check).",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "value",
            "description": "Integer value used as a possible parameter for the \"op\" function. For op 1 this is the last allowed day of the month, for op 2 the required day of the week (1 = Sunday to 7 = Saturday). For the stat ops the value is shifted right by the stat's $!ItemStatCost#ValShift!$ before it is compared.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "class",
            "description": "Defines the recipe to be only usable by a defined class.",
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
        },
        {
            "name": "numinputs",
            "description": "Controls the number of items that need to be inside the cube for the recipe. This must exactly equal the number of separate items in the cube (a stack counts as one item), otherwise the recipe is skipped.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "input #",
            "altNames": [
                "input 1",
                "input 2",
                "input 3",
                "input 4",
                "input 5",
                "input 6",
                "input 7"
            ],
            "description": "Controls what items are required for the recipe. Uses the item's unique code. Users can also add input modifiers by adding a comma \",\" to the input and using a code.<br>The first part (before the first comma) is looked up in this order: \"any\", an $!ItemTypes#Code!$ (if 4 characters or less), an item code from $!weapons!$/$!armor!$/$!misc!$ (if 4 characters or less), a $!UniqueItems#index!$, and finally a $!SetItems#index!$. Using a unique or set item name requires that exact unique/set item. If nothing matches, the game logs \"Couldn't parse horardric cube input!\".<br>Modifiers are separated by commas, and a number is given with \"=\" (for example \"qty=3\"). An unknown modifier logs an error and the rest of the modifiers on that input are ignored.<br>Each item in the cube can only match one input. Without \"qty\" exactly 1 matching item is required.",
            "type": {
                "type": "parse",
                "dataLength": 255,
                "memSize": 0,
                "description": "References an $!ItemTypes#ItemType!$, item code, $!UniqueItems#index!$, $!Sets#index!$, or one of the modifiers described below"
            },
            "table": [
                [
                    "Code",
                    "Description"
                ],
                [
                    "any",
                    "Any item"
                ],
                [
                    "qty=#",
                    "The number (#) of separate items matching this input required for the recipe (exactly #; for stackable items at least #). Maximum 255"
                ],
                [
                    "low",
                    "Low Quality"
                ],
                [
                    "nor",
                    "Normal Quality"
                ],
                [
                    "hiq",
                    "High Quality (Superior)"
                ],
                [
                    "mag",
                    "Magic Item"
                ],
                [
                    "set",
                    "Set Item"
                ],
                [
                    "rar",
                    "Rare Item"
                ],
                [
                    "uni",
                    "Unique Item"
                ],
                [
                    "crf",
                    "Crafted Item"
                ],
                [
                    "tmp",
                    "Tempered Item"
                ],
                [
                    "nos",
                    "Item with no sockets"
                ],
                [
                    "sock",
                    "Item with sockets (any number). A number after it (\"sock=#\") is not supported and causes the remaining modifiers of this input to be ignored"
                ],
                [
                    "noe",
                    "Item that is not Ethereal"
                ],
                [
                    "eth",
                    "Item that is Ethereal"
                ],
                [
                    "upg",
                    "Only valid together with an item code: the cube item may be that item or the Exceptional/Elite version of the same base item (matched through $!armor#normcode!$, $!armor#ubercode!$ and $!armor#ultracode!$)"
                ],
                [
                    "bas",
                    "Basic (Normal tier) item: its code equals its $!armor#normcode!$"
                ],
                [
                    "exc",
                    "Exceptional item: its code equals its $!armor#ubercode!$"
                ],
                [
                    "eli",
                    "Elite item: its code equals its $!armor#ultracode!$"
                ],
                [
                    "nru",
                    "Item is not a Rune Word"
                ],
                [
                    "id",
                    "Item is identified"
                ]
            ]
        },
        {
            "name": "output",
            "altNames": [
                "output b",
                "output c"
            ],
            "description": "Replace in the table fix: 'qty and sock=# share the same value, so only the last of them is used.' with 'qty and sock=# share the same storage: the number written last is kept, and if sock=# appears anywhere in the output that number is used as the socket count and qty is ignored.' (Rest of description and table fix unchanged.)",
            "type": {
                "type": "parse",
                "dataLength": 255,
                "memSize": 0,
                "description": "References an $!ItemTypes#ItemType!$, item code, $!UniqueItems#index!$, $!Sets#index!$, or one of the modifiers described below"
            },
            "table": [
                [
                    "Code",
                    "Description"
                ],
                [
                    "Cow Portal",
                    "Special code to create the Portal to the Moo Moo Farm (level 39). Only works in the Rogue Encampment, once per game, and only after Diablo (Classic) or Baal (Expansion) has been killed on that difficulty"
                ],
                [
                    "Pandemonium Portal",
                    "Special code to randomly create 1 of the 3 Pandemonium Portals: (The Matron's Den / The Forgotten Sands / The Furnace of Pain) (Does not create duplicate portals in the same game). Only works in Harrogath on Hell difficulty, and fails once all 3 are open"
                ],
                [
                    "Pandemonium Finale Portal",
                    "Special code to create the Portal to Uber Tristram (level 136). Only works in Harrogath on Hell difficulty, once per game"
                ],
                [
                    "Red Portal",
                    "Special code to create a permanent Red Portal to a Level ID.<br>The Level ID is determined by the output \"lvl=#\" code (0-255).<br>A max amount of portals that can be created by this recipe row per game is determined by the output \"qty=#\" (0 = unlimited).<br>When a portal cannot be opened, the recipe fails and no items are consumed"
                ],
                [
                    "usetype",
                    "Create a new item with the same base item (item code) as $!#input 1!$. With \"exc\" or \"eli\", the Exceptional or Elite version of that base item is used"
                ],
                [
                    "useitem",
                    "Keep the item from $!#input 1!$ itself as the output item (only the \"tmp\" quality and the mod, sock, rep, rch, uns, rem options apply to it)"
                ],
                [
                    "qty=#",
                    "For a stackable output item, sets its quantity (capped at its maximum stack). For a Red Portal, it is the portal limit. It does not create multiple items. \"qty\" and \"sock=#\" share the same storage: the number written last is kept, and if \"sock=#\" appears anywhere in the output, that number is used as the socket count and qty is ignored"
                ],
                [
                    "pre=#",
                    "Force the output item to have an item prefix, where # equals the ID of the prefix (see the row count on $!MagicPrefix!$). Up to 3 \"pre=#\" can be given"
                ],
                [
                    "suf=#",
                    "Force the output item to have an item suffix, where # equals the ID of the suffix (see the row count on $!MagicSuffix!$). Up to 3 \"suf=#\" can be given"
                ],
                [
                    "low",
                    "Low Quality Item"
                ],
                [
                    "nor",
                    "Normal Item"
                ],
                [
                    "hiq",
                    "High Quality Item (Superior)"
                ],
                [
                    "mag",
                    "Magic Item"
                ],
                [
                    "set",
                    "Set Item"
                ],
                [
                    "rar",
                    "Rare Item"
                ],
                [
                    "uni",
                    "Unique Item"
                ],
                [
                    "crf",
                    "Crafted Item"
                ],
                [
                    "tmp",
                    "Tempered Item"
                ],
                [
                    "eth",
                    "Ethereal Item"
                ],
                [
                    "sock=#",
                    "Item with sockets, where # defines the number of sockets added to the new item (capped by the item's maximum sockets; ignored if the item already has sockets or is a Rune Word)"
                ],
                [
                    "mod",
                    "Keep the $!#input 1!$ item itself (with all its properties) and change its base item to the output's item code, item type or usetype base"
                ],
                [
                    "uns",
                    "Destroy all gems/runes/jewels in the item's sockets"
                ],
                [
                    "rem",
                    "Remove all gems/runes/jewels in the item's sockets"
                ],
                [
                    "reg",
                    "Also sets \"usetype\". The new item gets the quality, unique/set index and item level of $!#input 1!$, so Unique and Set items are regenerated/rerolled"
                ],
                [
                    "exc",
                    "Exceptional Item (only used together with \"usetype\")"
                ],
                [
                    "eli",
                    "Elite Item (only used together with \"usetype\")"
                ],
                [
                    "rep",
                    "Repair the Item (also refills the quantity of stackable items when \"qty\" is set)"
                ],
                [
                    "rch",
                    "Recharge all of the skill charges on the Item"
                ],
                [
                    "lvl=#",
                    "A parameter for other output modifiers (only used by \"Red Portal\")"
                ]
            ]
        },
        {
            "name": "lvl",
            "altNames": [
                "b lvl",
                "c lvl"
            ],
            "description": "Forces the output item level to be a specific level. If this field is used, then ignore the $!#plvl!$ and $!#ilvl!$ fields. The resulting item level is at least 1 and at most the MaxLvl row of $!experience!$ value.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "plvl",
            "altNames": [
                "b plvl",
                "c plvl"
            ],
            "description": "Percentage of the current player's character level that is added to the output item's item level (for example 50 = half of the character level). Only used when $!#lvl!$ is 0.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "ilvl",
            "altNames": [
                "b ilvl",
                "c ilvl"
            ],
            "description": "Percentage of the $!#input 1!$ item's item level that is added to the output item's item level (for example 100 = same item level as input 1). Only used when $!#lvl!$ is 0. The result of $!#plvl!$ + $!#ilvl!$ is at least 1 and capped at the MaxLvl row of $!experience!$ value.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "mod #",
            "altNames": [
                "mod 1",
                "mod 2",
                "mod 3",
                "mod 4",
                "mod 5",
                "b mod 1",
                "b mod 2",
                "b mod 3",
                "b mod 4",
                "b mod 5",
                "c mod 1",
                "c mod 2",
                "c mod 3",
                "c mod 4",
                "c mod 5"
            ],
            "description": "Controls the output item properties",
            "type": {
                "type": "parse",
                "dataLength": 255,
                "memSize": 0,
                "description": "Reference of $!Properties#code!$ or $!PropertyGroups#code!$"
            }
        },
        {
            "name": "mod # chance",
            "altNames": [
                "mod 1 chance",
                "mod 2 chance",
                "mod 3 chance",
                "mod 4 chance",
                "mod 5 chance",
                "b mod 1 chance",
                "b mod 2 chance",
                "b mod 3 chance",
                "b mod 4 chance",
                "b mod 5 chance",
                "c mod 1 chance",
                "c mod 2 chance",
                "c mod 3 chance",
                "c mod 4 chance",
                "c mod 5 chance"
            ],
            "description": "The percent chance that the property will be assigned. If this equals 0 (or is 100 or more), then the Property will always be assigned. Otherwise the game rolls a number from 0 to 99 and assigns the property if the roll is less than or equal to this value, so the real chance is one percent higher than the value.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "mod # param",
            "altNames": [
                "mod 1 param",
                "mod 2 param",
                "mod 3 param",
                "mod 4 param",
                "mod 5 param",
                "b mod 1 param",
                "b mod 2 param",
                "b mod 3 param",
                "b mod 4 param",
                "b mod 5 param",
                "c mod 1 param",
                "c mod 2 param",
                "c mod 3 param",
                "c mod 4 param",
                "c mod 5 param"
            ],
            "description": "The \"parameter\" value associated with the listed property (mod). Usage depends on the property function (See $!Properties#func#!$) Stored as a signed 16-bit value (-32768 to 32767).",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 16
            }
        },
        {
            "name": "mod # min",
            "altNames": [
                "mod 1 min",
                "mod 2 min",
                "mod 3 min",
                "mod 4 min",
                "mod 5 min",
                "b mod 1 min",
                "b mod 2 min",
                "b mod 3 min",
                "b mod 4 min",
                "b mod 5 min",
                "c mod 1 min",
                "c mod 2 min",
                "c mod 3 min",
                "c mod 4 min",
                "c mod 5 min"
            ],
            "description": "The \"min\" value to assign to the listed property (mod). Usage depends on the property function (See $!Properties#func#!$) Stored as a signed 16-bit value (-32768 to 32767).",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 16
            }
        },
        {
            "name": "mod # max",
            "altNames": [
                "mod 1 max",
                "mod 2 max",
                "mod 3 max",
                "mod 4 max",
                "mod 5 max",
                "b mod 1 max",
                "b mod 2 max",
                "b mod 3 max",
                "b mod 4 max",
                "b mod 5 max",
                "c mod 1 max",
                "c mod 2 max",
                "c mod 3 max",
                "c mod 4 max",
                "c mod 5 max"
            ],
            "description": "The \"max\" value to assign to the listed property (mod). Usage depends on the property function (See $!Properties#func#!$) Stored as a signed 16-bit value (-32768 to 32767).",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 16
            }
        }
    ]
}
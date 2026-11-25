// To let users open the HTML files directly without a local server, we need to eliminate any CORS requests like "fetch".
// Workaround is to place json into .js files and then load them via html script tags.
// https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS/Errors/CORSRequestNotHttp
files["SharedItemMods"] = {
    "title": "Shared Item Mods",
    "referenceFiles": [
        "PlayerClass",
        "colors"
    ],
    "notSearchable": true,
    "noHtml": true,
    "guideOnly": true,
    "codeDependency": "automagic",
    "overview": "The item mods files are loaded together and share most fields. These are the shared fields.",
    "fields": [
        {
            "name": "Name",
            "description": "Defines the item affix name. This is a string key (maximum 31 characters) used to look up the displayed affix name.",
            "type": {
                "type": "text",
                "dataLength": 31,
                "memSize": 0
            }
        },
        {
            "name": "version",
            "description": "Defines which game version to use this item affix (<100 = Classic mode | 100 = Expansion mode).",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 16
            }
        },
        {
            "name": "spawnable",
            "description": "Boolean Field. If equals 1, then this item affix is used as part of the game's randomizer for assigning item modifiers when an item spawns. If equals 0, then this item affix is never used by the randomizer.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "rare",
            "description": "Boolean Field. If equals 1, then this item affix can be used when randomly assigning item modifiers to Rare, Crafted (and other quality 8/9) items. If equals 0, then this item affix is not used for those items (it can still be used for Magic items).",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "level",
            "description": "The minimum affix level required for this item affix to spawn on the item. The affix level is calculated from the item level (ilvl) and the base item's level (qlvl): if the base item has a magic lvl, affix level = max(ilvl, qlvl) + magic lvl; otherwise affix level = max(ilvl, qlvl) - qlvl/2, or 2*max(ilvl, qlvl) - 99 when max(ilvl, qlvl) >= 99 - qlvl/2. The result is clamped to 1-99.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "maxlevel",
            "description": "The maximum affix level for this item affix to spawn on the item (see $!#level!$ for how the affix level is calculated). If the affix level is above this value, then the item affix will not spawn on the item. If equals 0, there is no maximum.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "levelreq",
            "description": "The minimum character level required to equip an item that has this item affix",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "classspecific",
            "description": "Controls if this item affix should only be used for class specific items. This relies on the class code specified in $!ItemTypes#Class!$, for the specific item.",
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
            "name": "class",
            "description": "Controls which character class is required for the class specific level requirement defined by $!#classlevelreq!$.",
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
            "name": "classlevelreq",
            "description": "The minimum character level required for a specific class in order to equip an item that has this item affix. This relies on the class specified in the $!#class!$ field. For characters of that class, this value is used instead of $!#levelreq!$ (if it is empty, characters of that class get no level requirement from this affix); all other classes use $!#levelreq!$.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "frequency",
            "description": "Controls the probability that the affix appears on the item (a higher value means that the item affix will appear on the item more often). This value gets summed together with other $!#frequency!$ values from all possible item affixes that can spawn on the item, and then is used as a denominator value for the randomizer. Whichever item affix is randomly selected will be the one to appear on the item. The formula is calculated as the following: [Item Affix Selected] = [$!#frequency!$] / [Total Frequency]. If the item has a magic level (from $!armor#magic lvl!$, $!weapons#magic lvl!$, or $!misc#magic lvl!$ greater than 0), then this value is multiplied by the affix's own $!#level!$ value, which makes higher level affixes more likely. If equals 0, then this item affix will never appear on an item.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "group",
            "description": "Assigns an item affix to a specific group number. Items cannot spawn with more than 1 item affix with the same group number. This is used to guarantee that certain item affixes do not overlap on the same item. If this field is null, then the group number will default to group 0.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "mod#code",
            "altNames": [
                "mod1code",
                "mod2code",
                "mod3code"
            ],
            "description": "Controls the item properties for the item affix.",
            "type": {
                "type": "parse",
                "dataLength": 255,
                "memSize": 0,
                "description": "References a $!Properties#code!$ or a $!PropertyGroups#code!$"
            }
        },
        {
            "name": "mod#param",
            "altNames": [
                "mod1param",
                "mod2param",
                "mod3param"
            ],
            "description": "The parameter value associated with the related property ($!#mod#code!$). Usage depends on the property function (See $!Properties#func#!$).",
            "type": {
                "type": "parse",
                "dataLength": 255,
                "memSize": 0,
                "description": "A number or references $!skills#skill!$, $!MonType#type!$, or $!states#state!$"
            }
        },
        {
            "name": "mod#min",
            "altNames": [
                "mod1min",
                "mod2min",
                "mod3min"
            ],
            "description": "The min value to assign to the listed related ($!#mod#code!$). Usage depends on the property function (See $!Properties#func#!$).",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "mod#max",
            "altNames": [
                "mod1max",
                "mod2max",
                "mod3max"
            ],
            "description": "The max value to assign to the listed related ($!#mod#code!$). Usage depends on the property function (See $!Properties#func#!$).",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "transformcolor",
            "description": "Controls the color change of the item after spawning with this item affix. If empty, then the item affix will not change the item's color.<br>If an item has several affixes with a color, only the first one found is used. Only Magic and Rare items use the colors of their prefixes and suffixes; other items (for example Normal, Superior or Crafted items) only use the color of their automagic affix (a socketed item first uses the color of its socketed items). On Unique and Set items affix colors are ignored. The color only shows if the baseline item's $!armor#Transform!$ / $!armor#InvTrans!$ (or weapons/misc equivalents) value is a palette that supports tinting (1, 2, 5, 6, 7 or 8).",
            "type": {
                "type": "reference",
                "dataLength": 4,
                "memSize": 8,
                "file": "colors",
                "field": "Code"
            },
            "appendField": {
                "file": "colors",
                "field": "Code"
            }
        },
        {
            "name": "itype#",
            "altNames": [
                "itype1",
                "itype2",
                "itype3",
                "itype4",
                "itype5",
                "itype6",
                "itype7"
            ],
            "description": "Controls what Item Types are allowed to spawn with this item affix. The item must be one of these types (or a type equivalent to it). The columns are read in order and the first empty column ends the list.",
            "type": {
                "type": "reference",
                "dataLength": 4,
                "memSize": 16,
                "file": "ItemTypes",
                "field": "Code"
            }
        },
        {
            "name": "etype#",
            "altNames": [
                "etype1",
                "etype2",
                "etype3",
                "etype4",
                "etype5"
            ],
            "description": "Controls what Item Types are forbidden to spawn with this item affix.",
            "type": {
                "type": "reference",
                "dataLength": 4,
                "memSize": 16,
                "file": "ItemTypes",
                "field": "Code"
            }
        },
        {
            "name": "multiply",
            "description": "Multiplicative modifier for the item's buy, sell and repair costs, based on the item affix: each cost is increased by [cost] * [multiply] / 1024.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "add",
            "description": "Flat integer modification to the item's buy, sell and repair costs, based on the item affix.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        }
    ]
}
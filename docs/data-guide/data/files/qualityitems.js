// To let users open the HTML files directly without a local server, we need to eliminate any CORS requests like "fetch".
// Workaround is to place json into .js files and then load them via html script tags.
// https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS/Errors/CORSRequestNotHttp
files["qualityitems"] = {
    "title": "qualityitems.txt",
    "d2rExcel": {
        "freezeColumns": 1
    },
    "overview": "This file controls the groups item modifiers for High Quality (Superior) item types. The game will randomly choose between one of these High Quality groups, if it is allowed for the item type. Each try picks a random row with equal chance; if the row is not allowed for the item, another untried row is picked until an allowed row is found or all rows were tried (then the item gets no Superior modifier).<br>For items whose item type is throwable ($!ItemTypes#Throwable!$) or that have $!weapons#nodurability!$ set, only the first 4 rows of this file can be chosen.<br>The file must not have more than 10 rows: the game tracks tried rows in a fixed 10-entry buffer.<br>Any column field name starting with \"*\" is considered a comment field and is not used by the game.",
    "fields": [
        {
            "name": "mod#code",
            "altNames": [
                "mod1code",
                "mod2code"
            ],
            "description": "Controls the item properties that are added to the item. There are 2 properties (mod1 and mod2); if mod1code is empty or invalid, mod2 is ignored as well. The code is searched first in $!Properties#code!$ and then in $!PropertyGroups#code!$.",
            "type": {
                "type": "parse",
                "dataLength": 255,
                "memSize": 0,
                "description": "Reference of $!Properties#code!$ or $!PropertyGroups#code!$"
            }
        },
        {
            "name": "mod#param",
            "altNames": [
                "mod1param",
                "mod2param"
            ],
            "description": "The stat's \"parameter\" value associated with the related property ($!#mod#code!$). Usage depends on the property function (See the $!Properties#func#!$ field). This field only accepts a number (skill, monster type or state names are not converted in this file).",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "mod#min",
            "altNames": [
                "mod1min",
                "mod2min"
            ],
            "description": "The stat's \"min\" value to assign to the related property ($!#mod#code!$). Usage depends on the property function (See the $!Properties#func#!$ field)",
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
                "mod2max"
            ],
            "description": "The stat's \"max\" value to assign to the related property ($!#mod#code!$). Usage depends on the property function (See the $!Properties#func#!$ field)",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "armor",
            "description": "Boolean Field. If equals 1, then allow this High Quality (Superior) modifier to be applied on armor item types, except items whose $!weapons#type!$ is exactly Shield, Boots, Gloves or Belt (those use the $!#shield!$, $!#boots!$, $!#gloves!$ and $!#belt!$ fields). This includes torso armor, helmets, circlets, class-specific helmets and class-specific shields. If equals 0, then ignore this.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "weapon",
            "description": "Boolean Field. If equals 1, then allow this High Quality (Superior) modifier to be applied on weapon item types, except items whose $!weapons#type!$ is exactly Scepter, Wand, Staff, Bow or Crossbow (those use the $!#scepter!$, $!#wand!$, $!#staff!$ and $!#bow!$ fields). This includes throwing weapons and class-specific weapons (for example Amazon bows, claws and orbs). If equals 0, then ignore this.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "shield",
            "description": "Boolean Field. If equals 1, then allow this High Quality (Superior) modifier to be applied on items whose $!weapons#type!$ is exactly the Shield item type (class-specific shields are controlled by $!#armor!$). If equals 0, then ignore this.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "scepter",
            "description": "Boolean Field. If equals 1, then allow this High Quality (Superior) modifier to be applied on scepter item types. If equals 0, then ignore this.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "wand",
            "description": "Boolean Field. If equals 1, then allow this High Quality (Superior) modifier to be applied on wand item types. If equals 0, then ignore this.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "staff",
            "description": "Boolean Field. If equals 1, then allow this High Quality (Superior) modifier to be applied on staff item types. If equals 0, then ignore this.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "bow",
            "description": "Boolean Field. If equals 1, then allow this High Quality (Superior) modifier to be applied on items whose $!weapons#type!$ is exactly the Bow or Crossbow item type (Amazon bows use $!#weapon!$). If equals 0, then ignore this.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "boots",
            "description": "Boolean Field. If equals 1, then allow this High Quality (Superior) modifier to be applied on boots item types. If equals 0, then ignore this.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "gloves",
            "description": "Boolean Field. If equals 1, then allow this High Quality (Superior) modifier to be applied on gloves item types. If equals 0, then ignore this.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "belt",
            "description": "Boolean Field. If equals 1, then allow this High Quality (Superior) modifier to be applied on belt item types. If equals 0, then ignore this.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        }
    ]
}
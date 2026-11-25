// To let users open the HTML files directly without a local server, we need to eliminate any CORS requests like "fetch".
// Workaround is to place json into .js files and then load them via html script tags.
// https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS/Errors/CORSRequestNotHttp
files["monequip"] = {
    "title": "monequip.txt",
    "referenceFiles": [
        "bodylocs",
        "enums"
    ],
    "d2rExcel": {
        "freezeColumns": 1
    },
    "overview": "This file controls how a monster may be created with specific type of inventory equipment items. These equipment items are randomly generated on the monster, based on the specified parameters in this file. This data relies on the $!monstats#inventory!$ field being enabled for the listed monster. For a monster, the game finds its first row whose $!#level!$ is less than or equal to the monster's level, then processes that row and every following row of the same monster. Each processed row equips one item picked at random among its filled $!#item#!$ columns, unless that body location is already occupied. The file must have fewer than 32767 rows. Any column field name starting with \"*\" is considered a comment field and is not used by the game.",
    "fields": [
        {
            "name": "monster",
            "description": "Defines the monster that should be equipped. If the monster has multiple defined equipment possibilities, then they should always be grouped together. The game will go through the list in order to match what is best to use for the monster.",
            "type": {
                "type": "reference",
                "dataLength": 47,
                "memSize": 16,
                "file": "monstats",
                "field": "Id"
            }
        },
        {
            "name": "oninit",
            "description": "Defines if the monster equipment is added on initialization during the monster's creation, depending how the monster is spawned. If the monster's first row has this value set to 0, then monsters spawned normally (such as by a level) do not receive this equipment and it is only applied when the game equips the monster through other code paths (such as monsters created by a skill). Only the value on the monster's first row is checked.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "level",
            "description": "Defines the level requirement for the monster in order to gain this equipment. The game starts at the first row of the monster whose level is less than or equal to the monster's level, and then also processes all following rows of that monster. So the order of these equipment should be from highest level to lowest level.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 16
            }
        },
        {
            "name": "item#",
            "altNames": [
                "item1",
                "item2",
                "item3"
            ],
            "description": "Item that can be equipped on the monster (Uses an item code). The game picks one of the filled item columns of the row at random and equips only that item. An item code of four spaces means to copy the item from the same body location of the unit the monster was created from, when there is one.",
            "type": {
                "type": "text",
                "dataLength": 4,
                "memSize": 32
            }
        },
        {
            "name": "loc#",
            "altNames": [
                "loc1",
                "loc2",
                "loc3"
            ],
            "description": "Specifies the inventory slot where the item will be equipped. Once an item is equipped on that body location, then the game will skip any duplicate calls to equipping the same body location. This is another reason why the equipment should be ordered from highest level to lowest level. Only body locations 1 to 10 are valid; the item columns are read in order and the first column with an invalid body location ends the list for that row.",
            "type": {
                "type": "reference",
                "dataLength": 4,
                "memSize": 8,
                "file": "bodylocs",
                "field": "Code"
            },
            "appendField": {
                "file": "bodylocs",
                "field": "Code"
            }
        },
        {
            "name": "mod#",
            "altNames": [
                "mod1",
                "mod2",
                "mod3"
            ],
            "description": "Controls the quality level of the related item. Values above 7 (Unique) are not allowed and are treated as 0.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            },
            "appendField": {
                "file": "enums",
                "field": "EITEMMODTYPE"
            },
            "d2rExcel": {
                "validation": {
                    "type": "foreign",
                    "foreignFile": "enums",
                    "foreignField": "EITEMMODTYPE"
                }
            }
        }
    ]
}
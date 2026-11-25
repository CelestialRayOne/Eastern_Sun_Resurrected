// To let users open the HTML files directly without a local server, we need to eliminate any CORS requests like "fetch".
// Workaround is to place json into .js files and then load them via html script tags.
// https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS/Errors/CORSRequestNotHttp
files["inventory"] = {
    "title": "inventory.txt",
    "d2rExcel": {
        "freezeColumns": 1
    },
    "overview": "This file controls the grid sizes of the inventory slots for the game's various UI windows. The file must contain exactly 30 rows: 15 inventory pages for each of the 2 game resolutions. Rows 0-14 are the pages for the first resolution and rows 15-29 repeat the same 15 pages for the second resolution (the game fetches a row as \"page + 15 * resolution\"). The game asserts on load if the row count is not 30. In the current code every lookup passes resolution 0, so rows 15-29 are only kept for compatibility.<br>The page order is fixed by the game code: 0 = Amazon, 1 = Sorceress, 2 = Necromancer, 3 = Paladin, 4 = Barbarian, 5 = Monster, 6 = Trade Page 1, 7 = Trade Page 2, 8 = Bank Page (classic games), 9 = Transmogrify Box (Horadric Cube), 10 = Big Bank Page (expansion games), 11 = Hireling equipment, 12 = Druid, 13 = Assassin, 14 = player class 7. A player uses the page of its class from $!PlayerClass!$.<br>Any column field name starting with \"*\" is considered a comment field and is not used by the game.",
    "fields": [
        {
            "name": "class",
            "description": "This is a reference field to define the type of inventory screen",
            "type": {
                "type": "comment",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "invLeft",
            "description": "Starting X coordinate pixel position of the inventory panel",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "invRight",
            "description": "Ending X coordinate pixel position of the inventory panel (Includes the $!#invLeft!$ value with the inventory width size)",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "invTop",
            "description": "Starting Y coordinate pixel position of the inventory panel",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "invBottom",
            "description": "Ending Y coordinate pixel position of the inventory panel (Includes the $!#invTop!$ value with the inventory height size)",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "gridX",
            "description": "Column number size of the inventory grid, measured in the number of grid boxes to use",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "gridY",
            "description": "Row size of the inventory grid, measured in the number of grid boxes to use",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "gridLeft",
            "description": "Starting X coordinate location of the inventory's left grid side",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "gridRight",
            "description": "Ending X coordinate location of the inventory's right grid side (Includes the $!#gridLeft!$ value with the grid width size)",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "gridTop",
            "description": "Starting Y coordinate location of the inventory's top grid side",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "gridBottom",
            "description": "Ending Y coordinate location of the inventory's bottom grid side (Includes the $!#gridTop!$ value with the grid height size)",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "gridBoxWidth",
            "description": "Width size of an inventory's box cell",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "gridBoxHeight",
            "description": "Height size of an inventory's box cell",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "Left",
            "altNames": [
                "rArmLeft",
                "lArmLeft",
                "torsoLeft",
                "headLeft",
                "neckLeft",
                "rHandLeft",
                "lHandLeft",
                "beltLeft",
                "feetLeft",
                "glovesLeft"
            ],
            "description": "Starting X coordinate location of the associated slot. A body slot is only usable on this page if at least one of its $!#Left!$, $!#Right!$, $!#Top!$ or $!#Bottom!$ values is 0 or greater; setting all four to a negative value (for example -1) disables that equipment slot for this inventory page.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "Right",
            "altNames": [
                "rArmRight",
                "lArmRight",
                "torsoRight",
                "headRight",
                "neckRight",
                "rHandRight",
                "lHandRight",
                "beltRight",
                "feetRight",
                "glovesRight"
            ],
            "description": "Ending X coordinate location of the associated slot (Includes the $!#Left!$ value with the $!#Width!$ value)",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "Top",
            "altNames": [
                "rArmTop",
                "lArmTop",
                "torsoTop",
                "headTop",
                "neckTop",
                "rHandTop",
                "lHandTop",
                "beltTop",
                "feetTop",
                "glovesTop"
            ],
            "description": "Starting Y coordinate location of the associated slot",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "Bottom",
            "altNames": [
                "rArmBottom",
                "lArmBottom",
                "torsoBottom",
                "headBottom",
                "neckBottom",
                "rHandBottom",
                "lHandBottom",
                "beltBottom",
                "feetBottom",
                "glovesBottom"
            ],
            "description": "Ending Y coordinate location of the associated slot (Includes the $!#Top!$ value with the $!#Height!$ value)",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "Width",
            "altNames": [
                "rArmWidth",
                "lArmWidth",
                "torsoWidth",
                "headWidth",
                "neckWidth",
                "rHandWidth",
                "lHandWidth",
                "beltWidth",
                "feetWidth",
                "glovesWidth"
            ],
            "description": "The pixel width of the associated slot",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "Height",
            "altNames": [
                "rArmHeight",
                "lArmHeight",
                "torsoHeight",
                "headHeight",
                "neckHeight",
                "rHandHeight",
                "lHandHeight",
                "beltHeight",
                "feetHeight",
                "glovesHeight"
            ],
            "description": "The pixel Height of the associated slot",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        }
    ]
}
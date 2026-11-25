// To let users open the HTML files directly without a local server, we need to eliminate any CORS requests like "fetch".
// Workaround is to place json into .js files and then load them via html script tags.
// https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS/Errors/CORSRequestNotHttp
files["books"] = {
    "title": "books.txt",
    "referenceFiles": [
        "misc"
    ],
    "d2rExcel": {
        "freezeColumns": 1
    },
    "overview": "This file controls functionalities of book items (also called Tomes). This includes how they interact with their related scroll items. Any column field name starting with \"*\" is considered a comment field and is not used by the game.<br>When an item of the Scroll item type is created, the game uses the first row whose $!#ScrollSpellCode!$ equals the item's code; for an item of the Book (tome) item type it uses the first row whose $!#BookSpellCode!$ equals the item's code. The chosen row index is stored on the item and is used for its skill, item spell function and charge cost.",
    "fields": [
        {
            "name": "Name",
            "description": "This is a reference field to define the book.",
            "type": {
                "type": "string",
                "dataLength": 255,
                "memSize": 16
            }
        },
        {
            "name": "ScrollSpellCode",
            "description": "Uses an item's code to define as the scroll item for the book. When an item of the Scroll item type is created, the first row whose ScrollSpellCode equals the item's code is assigned to it.",
            "type": {
                "type": "text",
                "dataLength": 4,
                "memSize": 32
            }
        },
        {
            "name": "BookSpellCode",
            "description": "Uses an item's code to define as the book item. When an item of the Book (tome) item type is created, the first row whose BookSpellCode equals the item's code is assigned to it.",
            "type": {
                "type": "text",
                "dataLength": 4,
                "memSize": 32
            }
        },
        {
            "name": "pSpell",
            "description": "Defines the item spell function to use when using the book or its scroll. See $!misc#pSpell!$ for possible values. For items using this row, this value is used instead of the item's own $!misc#pSpell!$; only if it is outside the valid range (0 to 19) does the game fall back to the item's $!misc#pSpell!$.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            },
            "appendField": {
                "file": "misc",
                "field": "pSpell"
            }
        },
        {
            "name": "SpellIcon",
            "description": "This field is not used by the game. The cursor icon shown when using the scroll or book comes from the item's $!misc#spellicon!$ field.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "ScrollSkill",
            "description": "Defines which Skill to use for the scroll item.",
            "type": {
                "type": "reference",
                "dataLength": 47,
                "memSize": 32,
                "file": "skills",
                "field": "skill"
            }
        },
        {
            "name": "BookSkill",
            "description": "Defines which Skill to use for the book item.",
            "type": {
                "type": "reference",
                "dataLength": 47,
                "memSize": 32,
                "file": "skills",
                "field": "skill"
            }
        },
        {
            "name": "BaseCost",
            "description": "This field is not used by the game. The starting gold cost of the book is the item's $!misc#cost!$ value (see $!#CostPerCharge!$).",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "CostPerCharge",
            "description": "The additional gold cost added to the book's $!misc#cost!$ value for each charge the book has (book cost = cost + CostPerCharge x current quantity, with a minimum quantity of 1). The normal buy/sell/repair price modifiers are then applied to this value.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        }
    ]
}
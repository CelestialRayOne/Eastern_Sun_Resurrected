// To let users open the HTML files directly without a local server, we need to eliminate any CORS requests like "fetch".
// Workaround is to place json into .js files and then load them via html script tags.
// https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS/Errors/CORSRequestNotHttp
files["experience"] = {
    "title": "experience.txt",
    "d2rExcel": {
        "freezeColumns": 1
    },
    "overview": "This file controls the experience required for each level by each class. The first row must be the \"MaxLvl\" row: its class columns define the maximum character level for each class (a character at or above this level gains no more experience) and its $!#ExpRatio!$ value defines the divisor used by all other $!#ExpRatio!$ values. The rows after it are the levels in order starting from level 0, so the row for level N is the row N + 2 of the data. The value in the row of level N is the total experience at which a character advances past level N (the level 0 row should be 0, the level 1 row is the experience needed to reach level 2). Any column field name starting with \"*\" is considered a comment field and is not used by the game.",
    "fields": [
        {
            "name": "Level",
            "description": "This is a reference field to define the level",
            "type": {
                "type": "comment",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "Amazon",
            "description": "Controls the experience required for each level with the Amazon class. Each value is the total amount of experience at which the character advances past that row's level. In the \"MaxLvl\" row, this is the maximum level the class can reach.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "Sorceress",
            "description": "Controls the experience required for each level with the Sorceress class",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "Necromancer",
            "description": "Controls the experience required for each level with the Necromancer class",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "Paladin",
            "description": "Controls the experience required for each level with the Paladin class",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "Barbarian",
            "description": "Controls the experience required for each level with the Barbarian class",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "Druid",
            "description": "Controls the experience required for each level with the Druid class",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "Assassin",
            "description": "Controls the experience required for each level with the Assassin class",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "Warlock",
            "description": "Controls the experience required for each level with the Warlock class",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "ExpRatio",
            "description": "This multiplier affects the percentage of experienced earned, based on the level (Calculated in 1024ths by default, but this can be changed by updating the \"10\" value in the \"Maxlvl\" row). The experience from a kill is multiplied by the $!#ExpRatio!$ of the character's current level and then divided by 2 to the power of the \"MaxLvl\" row value (10 means 1024). The \"MaxLvl\" row value must be between 1 and 31, otherwise the ratio is not applied at all. This is applied after the level difference penalty and before bonus experience from items (such as +% Experience Gained).",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        }
    ]
}
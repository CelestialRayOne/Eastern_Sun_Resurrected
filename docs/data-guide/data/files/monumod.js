// To let users open the HTML files directly without a local server, we need to eliminate any CORS requests like "fetch".
// Workaround is to place json into .js files and then load them via html script tags.
// https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS/Errors/CORSRequestNotHttp
files["monumod"] = {
    "title": "monumod.txt",
    "d2rExcel": {
        "freezeColumns": 2
    },
    "overview": "This file controls the different monster modifiers for special monsters, including Unique and Champion monsters. Each row's position in the file is its numeric monster modifier ID: the special behavior of each modifier is hardcoded to that ID, so rows should not be reordered or removed. The game only keeps the first 256 rows. Row 0 is never picked randomly.<br>When a special monster is created, the game first rolls the Champion chance (the value of the $!#constants!$ column on row 0, as a percent). A Champion gets one modifier picked from the rows with $!#champion!$ = 1, weighted by $!#cpick!$. A Unique monster gets a number of modifiers picked one by one from the rows with $!#champion!$ = 0, weighted by $!#upick!$, never picking the same modifier twice. In both cases only rows that are $!#enabled!$, allowed for the game version, pass the $!#fPick!$ check and are not excluded by $!#exclude#!$ are candidates.<br>The \"(N)\" text in field names signifies to use that specific value for games in Nightmare difficulty. The \"(H)\" text in field names signifies to use that specific value for games in Hell difficulty. Any column field name starting with \"*\" is considered a comment field and is not used by the game.",
    "fields": [
        {
            "name": "uniquemod",
            "description": "This is a reference field to define the monster modifier",
            "type": {
                "type": "text",
                "dataLength": 47,
                "memSize": 16
            }
        },
        {
            "name": "id",
            "description": "Comment field showing the numeric ID of the monster modifier. The game does not read this column: the actual ID is the row's position in the file (starting at 0), which is what other data files such as $!SuperUniques#Mod#!$ reference. Hardcoded modifier behaviors are tied to this row index.",
            "type": {
                "type": "comment",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "enabled",
            "description": "Boolean Field. If equals 1, then this monster modifier will be an available option for monsters to spawn with. If equals 0, then this monster modifier will never be used.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "version",
            "description": "Defines which game version to use this monster modifier (<100 = Classic mode | 100 = Expansion mode). Modifiers with a value of 100 or higher are not used in Classic games; modifiers with a value below 100 are used in both Classic and Expansion games.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 16
            }
        },
        {
            "name": "xfer",
            "description": "Boolean Field. If equals 1, then this monster modifier can be transferred from the Boss monster to his Minion monsters, including auras. If equals 0, then the monster modifier will never be transferred.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "champion",
            "description": "Boolean Field. If equals 1, then this monster modifier can only be randomly picked for Champion monsters. If equals 0, then this monster modifier can only be randomly picked for Unique monsters (never for Champions). Modifiers assigned directly (such as $!SuperUniques#Mod#!$) are not affected by this field.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "fPick",
            "description": "Controls if this monster modifier is allowed on the monster based on the function code and the parameters it checks. Any value not listed below applies no restriction.",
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
                    "Descriptioin"
                ],
                [
                    "0",
                    "None",
                    "Ignore this"
                ],
                [
                    "1",
                    "Attack 1",
                    "Monster class must have the Attack 1 mode (checks the $!monstats2#mA1!$ field)"
                ],
                [
                    "2",
                    "Multishot/No Melee",
                    "Monster class cannot be flagged as Melee (checks the $!monstats#isMelee!$ field)<br>Monster class cannot have the No Multishot flag (checks the $!monstats#nomultishot!$ field)"
                ],
                [
                    "3",
                    "Walk",
                    "Monster class must have the Walk mode (checks $!monstats2#mWL!$ field)"
                ]
            ]
        },
        {
            "name": "exclude#",
            "altNames": [
                "exclude1",
                "exclude2"
            ],
            "description": "This controls which Monster Types should not have this monster modifier (Uses the $!MonType#type!$ field). A monster is excluded if its $!monstats#MonType!$ is the listed type, or is one of the listed type's parents through $!MonType#equiv#!$ (monsters whose type only inherits from the listed type are not excluded). The columns are checked in order and the game stops at the first empty column.",
            "type": {
                "type": "reference",
                "dataLength": 47,
                "memSize": 16,
                "file": "MonType",
                "field": "type"
            }
        },
        {
            "name": "cpick",
            "altNames": [
                "cpick (N)",
                "cpick (H)"
            ],
            "description": "Modifies the chances that this monster modifier will be chosen for a Champion monster, compared to other monster modifiers. Only rows with $!#champion!$ equal to 1 are considered, and a value of 0 or less means the modifier is never chosen. The higher the value is, then the more likely this modifier will be chosen. This value acts as a numerator and a denominator. All $!#cpick!$ values of the eligible modifiers get summed together to give a total denominator, used for the random roll. For example, if there are 3 possible monster modifiers, and their $!#cpick!$ values are 3, 4, 6, then their chances to be chosen are 3/13, 4/13, and 6/13 respectively.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 16
            }
        },
        {
            "name": "upick",
            "altNames": [
                "upick (N)",
                "upick (H)"
            ],
            "description": "Modifies the chances that this monster modifier will be chosen for a Unique monster, compared to other monster modifiers. Only rows with $!#champion!$ equal to 0 are considered, a value of 0 or less means the modifier is never chosen, and modifiers the monster already has are skipped. The higher the value is, then the more likely this modifier will be chosen. This value acts as a numerator and a denominator. All $!#upick!$ values of the eligible modifiers get summed together to give a total denominator, used for the random roll. For example, if there are 3 possible monster modifiers, and their $!#upick!$ values are 3, 4, 6, then their chances to be chosen are 3/13, 4/13, and 6/13 respectively.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 16
            }
        },
        {
            "name": "constants",
            "description": "These values control a special list of numeric parameters for special monsters. The row that each constant appears in the data file is unrelated to the modifier on that row. You can treat this column almost like a separate data file that controls other aspects of special monsters. Only the values on rows 0 to 33 are used (a missing row counts as 0). See the description next to each value for more specific clarification on each constant. For example: row 0 is the percent chance for a special monster to become a Champion, rows 1-3 are the Life percent bonus for Minions (Normal/Nightmare/Hell), rows 4-6 the Life percent bonus for Champions and rows 7-9 the Life percent bonus for Unique monsters.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        }
    ]
}
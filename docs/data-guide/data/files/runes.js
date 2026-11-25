// To let users open the HTML files directly without a local server, we need to eliminate any CORS requests like "fetch".
// Workaround is to place json into .js files and then load them via html script tags.
// https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS/Errors/CORSRequestNotHttp
files["Runes"] = {
    "title": "Runes.txt",
    "d2rExcel": {
        "freezeColumns": 2
    },
    "overview": "This file controls the creation of Rune Words and their various modifiers. Any column field name starting with \"*\" is considered a comment field and is not used by the game.<br>An item is recognized as a Rune Word when all of these are true: the item's quality is Low, Normal or Superior (not Magic, Set, Rare, Unique, Crafted or Tempered); the item is not a quest item ($!weapons#quest!$); every socket of the item is filled; the socketed items match $!#Rune#!$ exactly, in order, with the same count as the number of sockets; the item is not one of the $!#etype#!$ types; and the item is one of the $!#itype#!$ types. Rows are checked from top to bottom and the first row with $!#complete!$ enabled that matches is used.<br>The ladder/season checks only happen at the moment the Rune Word is created by socketing the last rune. The game re-identifies the Rune Word from the sockets whenever it needs it (for example for the name), so editing a row's runes or item types also affects already-crafted items.",
    "fields": [
        {
            "name": "Name",
            "description": "Controls the string key that is used to the display the name of the item when the Rune Word is complete. The game also uses this string key as the Rune Word's identifier (for example in item logs and the item chronicle), so each Rune Word should use a unique string key.",
            "type": {
                "type": "text",
                "dataLength": 63,
                "memSize": 0
            }
        },
        {
            "name": "complete",
            "description": "Boolean field. If equals 1, then the Rune Word can be crafted in-game. If equals 0, then the Rune Word cannot be crafted in-game. Rows with 0 are skipped entirely when the game identifies Rune Words, so existing items with that rune combination are no longer recognized as this Rune Word either.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "disallowCraftingInLadder",
            "description": "If 1, then the Rune Word cannot be crafted in online-ladder games. This does not affect already-crafted Rune Words. See also: $!#disallowCraftingInNonLadder!$",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "disallowCraftingInNonLadder",
            "description": "If 1, then the Rune Word cannot be crafted in online-nonladder or offline games. This does not affect already-crafted Rune Words. See also: $!#disallowCraftingInLadder!$",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "firstLadderSeason",
            "description": "The first ladder season the Rune Word can be made on (inclusive). If blank or 0 then it is available in non-ladder. This value is checked (as a signed number) only when the Rune Word is created by socketing. In the analyzed game version the check is: the Rune Word can be created if this value is 0, or if $!#lastLadderSeason!$ is negative, or (in a ladder game) if this value is 0 or less; in all other cases it cannot be created (the current season used by this version is effectively 0). Some games (an internal game flag, probably offline/single player) skip this check entirely.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 16
            }
        },
        {
            "name": "lastLadderSeason",
            "description": "The last ladder season the Rune Word is ladder-only (inclusive). Must be used in conjunction with $!#firstLadderSeason!$. In the analyzed game version this value is compared with a current season of 0, so only a negative value lifts the ladder restriction (making a Rune Word with a positive $!#firstLadderSeason!$ creatable everywhere).",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 16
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
                "itype6"
            ],
            "description": "Controls what item types are allowed for this Rune Word. There are 6 columns (itype1 to itype6); the item matches if it is one of these types (including types it inherits through $!ItemTypes#Equiv1!$/$!ItemTypes#Equiv2!$). The list ends at the first empty column.",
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
                "etype3"
            ],
            "description": "Controls what item types are excluded for this Rune Word. There are 3 columns (etype1 to etype3); if the item is one of these types (including inherited types) the Rune Word does not match, even if it also matches an $!#itype#!$. The list ends at the first empty column.",
            "type": {
                "type": "reference",
                "dataLength": 4,
                "memSize": 16,
                "file": "ItemTypes",
                "field": "Code"
            }
        },
        {
            "name": "Rune#",
            "altNames": [
                "Rune1",
                "Rune2",
                "Rune3",
                "Rune4",
                "Rune5",
                "Rune6"
            ],
            "description": "Controls what runes are required to make the Rune Word. The order of each of these fields matters. There are 6 columns (Rune1 to Rune6) and the list ends at the first empty column. The item must have exactly as many sockets as listed runes, all sockets must be filled, and each socketed item must be the listed item in the same order. Any socketable item code can be used here, but only Rune type items show their $!gems#letter!$ in the tooltip.",
            "type": {
                "type": "reference",
                "dataLength": 4,
                "memSize": 32,
                "file": "misc",
                "field": "code"
            }
        },
        {
            "name": "T1Code#",
            "altNames": [
                "T1Code1",
                "T1Code2",
                "T1Code3",
                "T1Code4",
                "T1Code5",
                "T1Code6",
                "T1Code7"
            ],
            "description": "Controls the item properties that the Rune Word provides. There are 7 properties (T1Code1 to T1Code7); the game stops at the first empty or invalid code, so any properties after it are ignored. The code is searched first in $!Properties#code!$ and then in $!PropertyGroups#code!$.",
            "type": {
                "type": "parse",
                "dataLength": 255,
                "memSize": 0,
                "description": "Reference of $!Properties#code!$ or $!PropertyGroups#code!$"
            }
        },
        {
            "name": "T1Param#",
            "altNames": [
                "T1Param1",
                "T1Param2",
                "T1Param3",
                "T1Param4",
                "T1Param5",
                "T1Param6",
                "T1Param7"
            ],
            "description": "The stat's \"parameter\" value associated with the related property ($!#T1Code#!$). Usage depends on the property function (See the $!Properties#func#!$ field). If the value starts with a digit or \"-\" it is read as a number; otherwise it is looked up as a $!skills#skill!$ name, then as a $!MonType#type!$, then as a $!states#state!$; if nothing matches, the parameter is 0.",
            "type": {
                "type": "parse",
                "dataLength": 255,
                "memSize": 0,
                "description": "A number or references $!skills#skill!$, $!MonType#type!$, or $!states#state!$"
            }
        },
        {
            "name": "T1Min#",
            "altNames": [
                "T1Min1",
                "T1Min2",
                "T1Min3",
                "T1Min4",
                "T1Min5",
                "T1Min6",
                "T1Min7"
            ],
            "description": "The stat's \"min\" value to assign to the related property ($!#T1Code#!$). Usage depends on the property function (See the $!Properties#func#!$ field)",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "T1Max#",
            "altNames": [
                "T1Max1",
                "T1Max2",
                "T1Max3",
                "T1Max4",
                "T1Max5",
                "T1Max6",
                "T1Max7"
            ],
            "description": "The stat's \"max\" value to assign to the related property ($!#T1Code#!$). Usage depends on the property function (See the $!Properties#func#!$ field)",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        }
    ]
}
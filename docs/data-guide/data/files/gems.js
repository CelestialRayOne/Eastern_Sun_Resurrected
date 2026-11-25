// To let users open the HTML files directly without a local server, we need to eliminate any CORS requests like "fetch".
// Workaround is to place json into .js files and then load them via html script tags.
// https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS/Errors/CORSRequestNotHttp
files["gems"] = {
    "title": "gems.txt",
    "referenceFiles": [
        "colors"
    ],
    "d2rExcel": {
        "freezeColumns": 1
    },
    "overview": "This file controls the item modifiers of gems and runes for each item type. This file is used by the following files: $!armor!$, $!weapons!$, $!misc!$.<br>When the game loads this file, each row is linked to the item named by its $!#code!$ field, and the row index is written into that item's $!misc#gemoffset!$ value (so the value typed in $!misc#gemoffset!$ for those items is ignored). Rows are only used for socketed items whose item type is a Gem or a Rune; other socket fillers such as jewels use their own magic modifiers instead.<br>When the gem/rune is socketed, the game applies one of the three mod sets based on the $!weapons#gemapplytype!$ value of the item it is socketed into: 0: weaponMod, 1: helmMod (the gem tooltip lists this set for both Armor and Helms), 2: shieldMod.<br>Any column field name starting with \"*\" is considered a comment field and is not used by the game.",
    "fields": [
        {
            "name": "name",
            "description": "This is a reference field to define the gem/rune name",
            "type": {
                "type": "text",
                "dataLength": 31,
                "memSize": 0
            }
        },
        {
            "name": "letter",
            "description": "Defines the string that is concatenated together in the item tooltip when a rune is socketed into an item. The tooltip lists, between quotes, this value for each socketed item of the Rune item type, in socket order. The value is treated as a string key and its localized text is displayed (for example \"r01L\"); if no string with that key exists, the raw text of this field is shown (max 5 characters). The first row of the file (index 0) never shows its letter.",
            "type": {
                "type": "text",
                "dataLength": 5,
                "memSize": 0
            }
        },
        {
            "name": "transform",
            "description": "Controls the color change of the item after being socketed by the gem/rune. (Corresponds to $!colors#Code!$, valid values are 0 to 20). The color is only applied when the item that receives the gem/rune has a $!weapons#Transform!$ value of 1, 2, 5, 6, 7 or 8; with other Transform values (0, 3, 4) or a value above 20 here, no color change is applied.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            },
            "appendField": {
                "file": "colors",
                "field": "Code"
            }
        },
        {
            "name": "code",
            "description": "Links this entry to a specific item's code. When the file is loaded, the linked item's $!misc#gemoffset!$ is set to this row's index, which is how a gem/rune item finds its row. If the code does not match any item, the row is not linked to anything and is never used. Each item should be referenced by only one row (a later row overwrites an earlier one).",
            "type": {
                "type": "reference",
                "dataLength": 4,
                "memSize": 32,
                "file": "misc",
                "field": "code"
            }
        },
        {
            "name": "Mod#Code",
            "altNames": [
                "weaponMod1Code",
                "weaponMod2Code",
                "weaponMod3Code",
                "helmMod1Code",
                "helmMod2Code",
                "helmMod3Code",
                "shieldMod1Code",
                "shieldMod2Code",
                "shieldMod3Code"
            ],
            "description": "Controls the item properties that the gem/rune provides when socketed into an item with a $!weapons#gemapplytype!$ value that equals (weapon=0, helm=1, shield=2). The weaponMod columns are used for gemapplytype 0, the helmMod columns for gemapplytype 1 (the gem tooltip lists this set for both Armor and Helms) and the shieldMod columns for gemapplytype 2. Each set has 3 properties; the game stops at the first empty or invalid code, so any properties after it in the same set are ignored. The code is searched first in $!Properties#code!$ and then in $!PropertyGroups#code!$.",
            "type": {
                "type": "parse",
                "dataLength": 255,
                "memSize": 0,
                "description": "References a $!Properties#code!$ or a $!PropertyGroups#code!$"
            }
        },
        {
            "name": "Mod#Param",
            "altNames": [
                "weaponMod1Param",
                "weaponMod2Param",
                "weaponMod3Param",
                "helmMod1Param",
                "helmMod2Param",
                "helmMod3Param",
                "shieldMod1Param",
                "shieldMod2Param",
                "shieldMod3Param"
            ],
            "description": "The stat's \"parameter\" value associated with the listed property. Usage depends on the property function (See $!Properties#func#!$). If the value starts with a digit or \"-\" it is read as a number; otherwise it is looked up as a $!skills#skill!$ name, then as a $!MonType#type!$, then as a $!states#state!$; if nothing matches, the parameter is 0.",
            "type": {
                "type": "parse",
                "dataLength": 255,
                "memSize": 0,
                "description": "A number or references $!skills#skill!$, $!MonType#type!$, or $!states#state!$"
            }
        },
        {
            "name": "Mod#Min",
            "altNames": [
                "weaponMod1Min",
                "weaponMod2Min",
                "weaponMod3Min",
                "helmMod1Min",
                "helmMod2Min",
                "helmMod3Min",
                "shieldMod1Min",
                "shieldMod2Min",
                "shieldMod3Min"
            ],
            "description": "The stat's \"min\" value associated with the listed property. Usage depends on the property function (See $!Properties#func#!$)",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "Mod#Max",
            "altNames": [
                "weaponMod1Max",
                "weaponMod2Max",
                "weaponMod3Max",
                "helmMod1Max",
                "helmMod2Max",
                "helmMod3Max",
                "shieldMod1Max",
                "shieldMod2Max",
                "shieldMod3Max"
            ],
            "description": "The stat's \"max\" value associated with the listed property. Usage depends on the property function (See $!Properties#func#!$)",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        }
    ]
}
// To let users open the HTML files directly without a local server, we need to eliminate any CORS requests like "fetch".
// Workaround is to place json into .js files and then load them via html script tags.
// https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS/Errors/CORSRequestNotHttp
files["itemratio"] = {
    "title": "itemratio.txt",
    "d2rExcel": {
        "freezeColumns": 1
    },
    "overview": "This file determines the quality of items when being spawned. After the game determines what Item Type should spawn, it then uses this file to calculate the quality of that item. These Item Quality checks are used for most item drops in the game such as monster drops and chest drops. For a writeup on how these fields are used, see  Item Ratio Calculations .<br>For each item the game picks one row: the row whose $!itemratio#Uber!$ and $!itemratio#Class Specific!$ values both exactly match the item, and among those the row with the highest $!itemratio#Version!$ that is not greater than the requested version (if several rows tie, the last one wins). Every combination of Uber (0/1) and Class Specific (0/1) must therefore have a row, otherwise the game asserts and crashes when such an item drops.<br>Monster/chest drop roll: the quality checks are done in the order Unique -> Set -> Rare -> Magic -> HiQuality -> Normal. For each check the game computes a value = (Rarity - (Item Level - item base level) / Divisor) * 128, reduces it by Magic Find (Unique, Set, Rare and Magic only), raises it to the Min value, reduces it by the Treasure Class quality bonus, and then the quality is chosen with a chance of 128 / value. If the value ends up 0 or less, that quality is chosen automatically. Rare is only checked for item types that allow rare items, and item types that are always magic stop at Magic. If HiQuality fails, the Normal check decides between Normal (success) and Low Quality (failure).<br>Any column field name starting with \"*\" is considered a comment field and is not used by the game.",
    "fields": [
        {
            "name": "Function",
            "description": "This is a reference field to define the item ratio name",
            "type": {
                "type": "comment",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "Version",
            "description": "Defines which game version to use this item ratio (0 = Classic mode | 100 = Expansion mode). Among the rows whose $!itemratio#Uber!$ and $!itemratio#Class Specific!$ match the item, the game uses the row with the highest Version that is not greater than the requested version. The quality roll for monster and chest drops always requests version 100, so a Version 100 row overrides the matching Version 0 row for those drops. The simpler quality roll used for items created without a preset quality requests the item's own version (0 for Classic items, 100 for Expansion items).",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 16
            }
        },
        {
            "name": "Uber",
            "description": "Boolean Field. If equals 1, then the item ratio will apply to items with Exceptional or Elite Quality. If equals 0, then the item ratio will apply to Normal Quality items (This is determined by the $!armor#normcode!$, $!armor#ubercode!$, and $!armor#ultracode!$ fields in $!weapons!$ / $!armor!$). An item counts as Exceptional/Elite only if it is a weapon or armor item type, its own code equals its $!armor#ubercode!$ or $!armor#ultracode!$, it is not a quest item, and its type is not item type index 38. Every other item (including misc items) uses the rows with Uber = 0. The game compares this value exactly, so only 0 and 1 can match.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "Class Specific",
            "description": "Boolean Field. If equals 1, then the item ratio will apply to class-based items (This will compare to the $!ItemTypes#Class!$ field to determine if the item is class specific). An item counts as class specific when its item type has any class set in $!ItemTypes#Class!$. The game compares this value exactly, so only 0 and 1 can match, and both values need a row.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "Rarity",
            "altNames": [
                "Unique",
                "Set",
                "Rare",
                "Magic",
                "HiQuality",
                "Normal"
            ],
            "description": "Base value for calculating the specific Quality chance. Higher value means rarer chance. (Calculation order is Unique -> Set -> Rare -> Magic -> HiQuality -> Normal)<br>For each quality the game calculates: value = (Rarity - (Item Level - item base level) / Divisor) * 128. For Unique, Set, Rare and Magic this value is then divided by Magic Find: value * 100 / (100 + effective Magic Find), where the effective Magic Find has diminishing returns for Unique (MF * 250 / (MF + 250)), Set (MF * 500 / (MF + 500)) and Rare (MF * 600 / (MF + 600)) when Magic Find is above 10, and the full Magic Find for Magic. The result is raised to the Min value and then lowered by the Treasure Class quality bonus. The quality is chosen with a chance of 128 / value; if the value is 0 or less the quality is chosen automatically.<br>Rare is only checked if the item type allows rare items ($!ItemTypes#Rare!$), and item types that are always magic ($!ItemTypes#Magic!$) become Magic if Unique/Set/Rare fail. With Magic Find of -100 or lower the Unique, Set, Rare and Magic checks are skipped.<br>HiQuality: chance for Superior quality (no Magic Find or Min).<br>Normal: if this check succeeds the item is Normal quality, otherwise it is Low Quality (no Magic Find or Min).",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "Divisor",
            "altNames": [
                "UniqueDivisor",
                "SetDivisor",
                "RareDivisor",
                "MagicDivisor",
                "HiQualityDivisor",
                "NormalDivisor"
            ],
            "description": "Modifier for changing the specific Quality chance, based on the difference between the Monster Level and the Item's base level. The game subtracts (Item Level - $!weapons#level!$) / Divisor from the Rarity value, using integer division (fractions are dropped). A higher Divisor makes the level difference matter less. This value must not be 0 (division by zero).",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "Min",
            "altNames": [
                "UniqueMin",
                "SetMin",
                "RareMin",
                "MagicMin"
            ],
            "description": "The minimum value of the probability denominator for specific Quality. This is compared to the calculated specific Quality value after Magic Find calculations and is chosen if it is greater than that value. (Calculated in 128ths: a Min of 6400 caps the chance at 128 / 6400 = 1 in 50, before the Treasure Class quality bonus is applied). Only Unique, Set, Rare and Magic have a Min column.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        }
    ]
}
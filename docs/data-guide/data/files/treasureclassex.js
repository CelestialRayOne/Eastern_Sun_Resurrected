// To let users open the HTML files directly without a local server, we need to eliminate any CORS requests like "fetch".
// Workaround is to place json into .js files and then load them via html script tags.
// https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS/Errors/CORSRequestNotHttp
files["TreasureClassEx"] = {
    "title": "TreasureClassEx.txt",
    "referenceFiles": [
        "enums"
    ],
    "d2rExcel": {
        "freezeColumns": 1
    },
    "overview": "This file controls the Treasure Class linked to a monster drop. Treasure Classes are groups of item types and their chances of dropping from a monster. The first row of the file (index 0) is treated as \"no Treasure Class\" and can never drop anything. The file must have fewer than 65535 rows. A single treasure class drop creates at most 6 items by default; further picks are discarded. Sub Treasure Classes can be nested up to 64 levels deep. Any column field name starting with \"*\" is considered a comment field and is not used by the game.",
    "fields": [
        {
            "name": "Treasure Class",
            "description": "Defines the unique Treasure Class ID, that is referenced in other files.",
            "type": {
                "type": "text",
                "dataLength": 48,
                "memSize": 0
            }
        },
        {
            "name": "group",
            "description": "Assigns the Treasure Class to a group ID value, which will connect this Treasure Class with other Treasure Classes, as a potential Treasure Class to use for an itemdrop. When a monster's Treasure Class has a non-zero group, the game starts at that Treasure Class and moves forward through the following rows while they have the same group and a $!#level!$ value less than or equal to the monster's level, using the last one reached. Treasure Classes that share the same group must therefore be in contiguous order sorted by ascending $!#level!$, and the referenced Treasure Class should be the first of its group. A value of 0 means no group.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 16
            }
        },
        {
            "name": "level",
            "description": "Defines the level of a Treasure Class. When the group upgrade applies, monsters will pick the last Treasure Class of the group that has a level value less than or equal to the monster's level (see $!#group!$). The upgrade only applies in Expansion games on Nightmare or Hell difficulty, for monsters that are not flagged as $!monstats#boss!$ or $!monstats#noRatio!$, or for any desecrated (Terrorized) monster. The level of the referenced (first) Treasure Class itself is not checked.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 16
            }
        },
        {
            "name": "Picks",
            "description": "Controls how to handle the calculations for item drops. If this value is positive, then this value will control how many item drop chances will be rolled for the Treasure Class using the $!#Prob#!$ fields as probability values. If this value is negative, then this value functions as the total guaranteed quantity of item drops from the Treasure Class, and each $!#Prob#!$ field now defines the quantity of items generated from its related $!#Item#!$ field, handed out in column order ($!#NoDrop!$ is ignored and any picks beyond the sum of the $!#Prob#!$ values produce nothing). If this field is empty or 0, then default to a value of 1. A single drop creates at most 6 items by default.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "Unique",
            "description": "Modifies the item ratio drop for a Unique Quality item. A higher value means a better chance of being chosen: the Unique quality roll's denominator is reduced by [Value]/1024 (so 1024 or higher guarantees the check succeeds). When a Treasure Class picks a sub Treasure Class, the higher of the two values is used. (See $!itemratio!$ for an explanation for how the Item Quality is chosen)",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 16
            }
        },
        {
            "name": "Set",
            "description": "Modifies the item ratio drop for a Set Quality item. A higher value means a better chance of being chosen: the Set quality roll's denominator is reduced by [Value]/1024. When a Treasure Class picks a sub Treasure Class, the higher of the two values is used. (See $!itemratio!$ for an explanation for how the Item Quality is chosen)",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 16
            }
        },
        {
            "name": "Rare",
            "description": "Modifies the item ratio drop for a Rare Quality item. A higher value means a better chance of being chosen: the Rare quality roll's denominator is reduced by [Value]/1024. When a Treasure Class picks a sub Treasure Class, the higher of the two values is used. (See $!itemratio!$ for an explanation for how the Item Quality is chosen)",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 16
            }
        },
        {
            "name": "Magic",
            "description": "Modifies the item ratio drop for a Magic Quality item. A higher value means a better chance of being chosen: the Magic quality roll's denominator is reduced by [Value]/1024. When a Treasure Class picks a sub Treasure Class, the higher of the two values is used. (See $!itemratio!$ for an explanation for how the Item Quality is chosen)",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 16
            }
        },
        {
            "name": "NoDrop",
            "description": "Controls the probability of no item dropping by the Treasure Class. The higher this value, then the more likely no item will drop from the monster. It is ignored when $!#Picks!$ is negative, and when the drop is forced to always drop (unless $!#noAlwaysSpawn!$ is set). The value is adjusted by the number of players: with N = [party members of the killer, 1 to 8] + ([players in the game] - [party members]) / 2 (for a monster, N is also limited to the monster's own player count stat, at least 1), the effective NoDrop = [Total Prob] * R / (1 - R), where R = ([NoDrop] / ([NoDrop] + [Total Prob]))^N.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "Item#",
            "altNames": [
                "Item1",
                "Item2",
                "Item3",
                "Item4",
                "Item5",
                "Item6",
                "Item7",
                "Item8",
                "Item9",
                "Item10"
            ],
            "description": "Defines an entry in the treasure class. This can be a specific item code, another $!#Treasure Class!$, a $!UniqueItems#index!$, or a $!SetItems#index!$ (checked in that order; an unknown value causes an assertion on load). Entries pointing to an Expansion item, a Unique item or a Set item (or to a Treasure Class that has no Classic entries) are only used in Expansion games. Linking another Treasure Class in this field means that there is a chance to use that Treasure Class group of items which the game will then calculate a selection from that Treasure Class, and so on. Additional modifiers can also be defined, separated by a comma \",\". The modifier must have an equal sign \"=\" then a value. For example \"gld,mul=1280\"",
            "type": {
                "type": "text",
                "dataLength": 64,
                "memSize": 0
            },
            "table": [
                [
                    "Modifier",
                    "Description"
                ],
                [
                    "mul",
                    "Modify the \"spec mod\". For gold, the dropped amount is multiplied by [value] / 256 (for example \"gld,mul=1280\" gives 5 times the gold). For Unique and Set entries this value is the unique/set index itself, so setting it overrides which item is generated. \"ma\" and \"mg\" set the same value."
                ],
                [
                    "cu",
                    "Modify chance to be a unique item. Uses the same scale as the $!#Unique!$ column (out of 1024); the higher of this value and the Treasure Class value is used."
                ],
                [
                    "cs",
                    "Modify chance to be a set item. Uses the same scale as the $!#Set!$ column (out of 1024); the higher of this value and the Treasure Class value is used."
                ],
                [
                    "cr",
                    "Modify chance to be a rare item. Uses the same scale as the $!#Rare!$ column (out of 1024); the higher of this value and the Treasure Class value is used."
                ],
                [
                    "cm",
                    "Modify chance to be a magic item. Uses the same scale as the $!#Magic!$ column (out of 1024); the higher of this value and the Treasure Class value is used."
                ],
                [
                    "ce",
                    "Chance out of 1024 to make the item ethereal."
                ],
                [
                    "cg",
                    "Chance out of 1024 to make the item socketed."
                ],
                [
                    "ma",
                    "Same as \"mul\"."
                ],
                [
                    "mg",
                    "Same as \"mul\"."
                ]
            ]
        },
        {
            "name": "Prob#",
            "altNames": [
                "Prob1",
                "Prob2",
                "Prob3",
                "Prob4",
                "Prob5",
                "Prob6",
                "Prob7",
                "Prob8",
                "Prob9",
                "Prob10"
            ],
            "description": "The individual probability for each related $!#Item#!$ drop. The higher this value, then the more likely the $!#Item#!$ field will be chosen. The chance a drop is picked is calculated by summing all $!#Prob#!$ field values and the $!#NoDrop!$ value for a total denominator value, and then having each $!#Prob#!$ value and the $!#NoDrop!$ value rolling their chance out of the total denominator value for a drop. Entries that are not available (Expansion-only entries in Classic games, or sub Treasure Classes / items whose conditions fail) are removed from the total.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "ConditionCalc",
            "description": "If the evaluated result of this condition is 0, then prevent this treasure class from being rolled. If this is a sub-treasure class, its $!#Prob#!$ is completely removed from the roll.",
            "type": {
                "type": "parse",
                "dataLength": 255,
                "memSize": 0,
                "description": "Treasure Class scope BBE. See <a href=\"../docs/bbe-calc.html\" target=\"_blank\" class=\"reference-link\">BBE/Calc Fields</a>"
            }
        },
        {
            "name": "firstLadderSeason",
            "description": "Integer field. If this has a value, it will only roll in ladder games starting at the season specified (inclusive). If blank or 0 then it will roll in ladder and non-ladder.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 16
            }
        },
        {
            "name": "lastLadderSeason",
            "description": "Integer field. The last ladder season the treasure class is ladder-only (inclusive). Must be used in conjunction with $!#firstLadderSeason!$. Note: in the analyzed game build only the sign of this value matters (a negative value disables the ladder-only restriction); the season number itself is not compared.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 16
            }
        },
        {
            "name": "noAlwaysSpawn",
            "description": "Boolean field. If equals 1, then this treasure class will roll normally when being forced to always drop, like with the Find Item skill. If 0 then this treasure class will always drop an item when forced to.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "QuestFlag",
            "description": "Controls which quest must be completed in the game before this treasure class can be rolled, while playing in Classic Mode. The value is a quest ID (0 to 41); the treasure class is allowed if that quest has its completed (0), 13 or 15 quest record set in the game's quest status. If both this field and $!#QuestFlagEx!$ are 0 or empty, then no quest check is done (if only $!#QuestFlagEx!$ is set, a 0 here checks quest 0). Values above 41 or below 0 are treated as always allowed. If this is a sub-treasure class, its $!#Prob#!$ is completely removed from the roll.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            },
            "appendField": {
                "file": "enums",
                "field": "Quest Flags"
            },
            "d2rExcel": {
                "validation": {
                    "type": "foreign",
                    "foreignFile": "enums",
                    "foreignField": "Quest Flags"
                }
            }
        },
        {
            "name": "QuestFlagEx",
            "description": "Controls which quest must be completed in the game before this treasure class can be rolled, while playing in Expansion Mode. The value is a quest ID (0 to 41); the treasure class is allowed if that quest has its completed (0), 13 or 15 quest record set in the game's quest status. If both this field and $!#QuestFlag!$ are 0 or empty, then no quest check is done (if only $!#QuestFlag!$ is set, a 0 here checks quest 0). Values above 41 or below 0 are treated as always allowed. If this is a sub-treasure class, its $!#Prob#!$ is completely removed from the roll.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            },
            "appendField": {
                "file": "enums",
                "field": "Quest Flags"
            },
            "d2rExcel": {
                "validation": {
                    "type": "foreign",
                    "foreignFile": "enums",
                    "foreignField": "Quest Flags"
                }
            }
        }
    ]
}
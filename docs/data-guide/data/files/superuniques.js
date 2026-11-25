// To let users open the HTML files directly without a local server, we need to eliminate any CORS requests like "fetch".
// Workaround is to place json into .js files and then load them via html script tags.
// https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS/Errors/CORSRequestNotHttp
files["SuperUniques"] = {
    "title": "SuperUniques.txt",
    "d2rExcel": {
        "freezeColumns": 1
    },
    "overview": "This file defines the Super Unique monsters and their properties. Super Unique monsters are considered the special boss monsters that have static encounters in the game. The game looks Super Unique monsters up by their $!#hcIdx!$ value, and every $!#hcIdx!$ value from 0 to 65 must exist in the file (the game asserts on load if one is missing). The file is limited to 32768 rows. In Nightmare and Hell, Super Unique monsters get 1 or 2 extra random Unique monster modifiers (see $!monumod#upick!$) on top of their $!#Mod#!$ values, and their minion group sizes are increased. Any column field name starting with \"*\" is considered a comment field and is not used by the game.",
    "fields": [
        {
            "name": "Superunique",
            "description": "Defines the unique name ID for the Super Unique monster",
            "type": {
                "type": "text",
                "dataLength": 47,
                "memSize": 16
            }
        },
        {
            "name": "Name",
            "description": "Uses a string for the Super Unique monster's name",
            "type": {
                "type": "string",
                "dataLength": 255,
                "memSize": 16
            }
        },
        {
            "name": "Class",
            "description": "Defines the baseline monster type for the Super Unique monster, which this monster will use for default values. If this is empty or invalid, the Super Unique monster will not spawn.",
            "type": {
                "type": "reference",
                "dataLength": 47,
                "memSize": 32,
                "file": "monstats",
                "field": "Id"
            }
        },
        {
            "name": "hcIdx",
            "description": "Defines the unique numeric ID for the Super Unique monster. The existing IDs are hardcoded for specific scripts with the specified Super Unique monsters. The game builds a lookup from this ID to the row for its hardcoded references: values from 0 to 65 are used, every value in that range must be present in the file (otherwise the game asserts on load), and if a value is duplicated only the first row with it is found by those lookups. Values outside 0 to 65 are left out of the lookup.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "MonSound",
            "description": "Defines what set of sounds to use for the Super Unique monster. If this field is empty, then the Super Unique monster will default to using the monster class sounds.",
            "type": {
                "type": "reference",
                "dataLength": 47,
                "memSize": 32,
                "file": "monsounds",
                "field": "Id"
            }
        },
        {
            "name": "Mod#",
            "altNames": [
                "Mod1",
                "Mod2",
                "Mod3"
            ],
            "description": "Controls which monster modifier to assign to the Super Unique monster. Uses the index of an entry from $!monumod!$ (See that file for details on the available modifiers). The columns are read in order and the game stops at the first column equal to 0. Modifier 24 is ignored in these columns. In Nightmare and Hell difficulty the monster also receives 1 or 2 additional random Unique modifiers, respectively.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "MinGrp",
            "description": "Controls the min amount of Minion monsters that will spawn with the Super Unique monster. If both $!#MinGrp!$ and $!#MaxGrp!$ are greater than 0, then both values are increased by 1 in Nightmare and by 2 in Hell difficulty.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "MaxGrp",
            "description": "Controls the max amount of Minion monsters that will spawn with the Super Unique monster. This value must be equal to or higher than $!#MinGrp!$. If this value is greater than $!#MinGrp!$ then a random number will be chosen between the $!#MinGrp!$ and $!#MaxGrp!$ values. If both $!#MinGrp!$ and $!#MaxGrp!$ are greater than 0, then both values are increased by 1 in Nightmare and by 2 in Hell difficulty.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "AutoPos",
            "description": "Boolean Field. If equals 1, then the Super Unique monster ignores the exact coordinates of its designated position and the game picks a free spawn position for it. If equals 0, then the Super Unique monster will spawn at exact coordinates of its designated position.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "Stacks",
            "description": "Boolean Field. If equals 1, then this Super Unique monster can spawn more than once in the same game. If equals 0, then this Super Unique monster can only spawn once in the same game.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "Replaceable",
            "description": "Boolean Field. If equals 1, then the room where the Super Unique monster spawns in can be replaced during the creation of a level preset. If equals 0, then the room cannot be replaced and will remain static.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "Utrans",
            "altNames": [
                "Utrans(N)",
                "Utrans(H)"
            ],
            "description": "Modifies the color transform for the unique monster respectively in Normal, Nightmare, or Hell difficulty. If this value is greater than or equal to 30, then the value will default to 2, which is the monster's default color palette shift. If the value is 0 or is empty, then the monster's own $!monstats2#Utrans!$ value for that difficulty is used instead; if that is also 0, then a random value will be chosen (or the default 2 if $!monstats2#noUniqueShift!$ is enabled).",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "TC",
            "altNames": [
                "TC(N)",
                "TC(H)"
            ],
            "description": "Controls the Treasure Class to use when the Super Unique monster is killed respectively in Normal, Nightmare, or Hell difficulty. If empty, the monster drops nothing (the first Treasure Class row can never drop).",
            "type": {
                "type": "reference",
                "dataLength": 47,
                "memSize": 16,
                "file": "TreasureClassEx",
                "field": "Treasure Class"
            }
        },
        {
            "name": "TC Desecrated",
            "altNames": [
                "TC(N) Desecrated",
                "TC(H) Desecrated"
            ],
            "description": "Controls the Treasure Class to use when the Super Unique monster is desecrated (Terrorized) and killed respectively in Normal, Nightmare, or Hell difficulty. If empty, the regular $!#TC!$ value is used.",
            "type": {
                "type": "reference",
                "dataLength": 47,
                "memSize": 16,
                "file": "TreasureClassEx",
                "field": "Treasure Class"
            }
        }
    ]
}
// To let users open the HTML files directly without a local server, we need to eliminate any CORS requests like "fetch".
// Workaround is to place json into .js files and then load them via html script tags.
// https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS/Errors/CORSRequestNotHttp
files["pettype"] = {
    "title": "pettype.txt",
    "d2rExcel": {
        "freezeColumns": 1
    },
    "overview": "This file controls the various statistics for each type of pet from all the classes summon Skills. Each row's position in the file is the pet type ID referenced by skills; the first row (ID 0) is not handled by the player's pet list and ID 7 has hardcoded handling (it is not killed or warped by the generic pet code), so rows should not be reordered. Any column field name starting with \"*\" is considered a comment field and is not used by the game.",
    "fields": [
        {
            "name": "pet type",
            "description": "Defines the name of the pet type.",
            "type": {
                "type": "text",
                "dataLength": 47,
                "memSize": 32
            }
        },
        {
            "name": "group",
            "description": "Used as an ID field: when the player gets a new pet of this type, all of the player's pets of other pet types that share the same group value are removed, so only one pet type of that group can be active at any time (the number of pets of that type is still limited by its own maximum). If equals 0 (or null), then ignore this.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 16
            }
        },
        {
            "name": "pool",
            "description": "Marks a pet type as belonging to a pool. The value is a pool ID number: all pet types with the same non-zero value share one pool, and 0 means the pet type is not in a pool. Pets from all pet types in the pool share the max amount of pets active. The pool's max is not set directly: it is the highest current max (see $!#basemax!$ and the summoning skill) among the pet types in the pool. Individual pet types are still constrained by their own max. When a new pet would exceed the pet type's max or the pool's max, existing pets are removed to make room, first pets of the same pet type, then pets of the other pet types in the pool. For example, if \"demon\" and \"bind demon\" are in the same pool, a pet of type \"bind demon\" will take up a slot in the \"demon\" pet type's max, the pool will have a max of 3, allowing for 2 \"demon\" and 1 \"bind demon\".",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "basemax",
            "description": "This sets a baseline maximum number of pets allowed to be alive when skill levels are reset or changed.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 16
            }
        },
        {
            "name": "warp",
            "description": "Boolean field. If equals 1, then the Pet will teleport to the player when the player teleports or warps to another area. If equals 0, then the pet will die instead (unless $!#range!$ is enabled, in which case only pets too far from the player die).",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "range",
            "description": "Boolean field. Only used when $!#warp!$ equals 0. If equals 1, then the Pet will die if the player teleports or warps to another area and is located more than 40 grid tiles in distances from the Pet; closer pets are kept. If equals 0 (and $!#warp!$ equals 0), then the pets of this type die when the player teleports or warps.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "partysend",
            "description": "Boolean field. If equals 1, then tell the Pet to do the Party Location Update command (find the location of its Player) when its health changes. If equals 0, then ignore this.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "unsummon",
            "description": "Boolean field. If equals 1, then the Pet can be unsummoned by the Unsummon skill function (only by the Pet's own owner). If equals 0, then the Pet cannot be unsummoned.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "automap",
            "description": "Boolean field. If equals 1, then display the Pet on the Automap (with a different marker for the player's own Pets and for Pets of party members). If equals 0, then the Pet does not get a Pet marker on the Automap.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "name",
            "description": "String Key. Used to define the Pet's name on its party frame. This can be replaced for specific monster classes with the $!#overridename#!$ fields.",
            "type": {
                "type": "string",
                "dataLength": 255,
                "memSize": 16
            }
        },
        {
            "name": "drawhp",
            "description": "Boolean field. If equals 1, then display the Pet's Life bar under the party frame. If equals 0, then hide the Pet's Life bar under the party icon. When $!#icontype!$ equals 2 (Icon and Counter), the Life bar is only shown while there is exactly 1 Pet of this type.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "icontype",
            "description": "Controls the functionality for how to display the Pet Icon and number of Pets counter. Values other than those listed (besides 0) behave like 1. Pet icons are only added while free slots remain in the party frame's pet icon row.",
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
                    "Description"
                ],
                [
                    "0",
                    "None",
                    "Do not display the Pet icon"
                ],
                [
                    "1",
                    "Icon",
                    "Display the Pet icon and do not show the Pet counter"
                ],
                [
                    "2",
                    "Icon and Counter",
                    "Display the Pet icon and show the Pet counter"
                ],
                [
                    "3",
                    "Individual Icon",
                    "Display individual icons for each Pet of this type. Do not show the Pet counter."
                ]
            ]
        },
        {
            "name": "baseicon",
            "description": "Defines the image to use for the default Pet's icon in its party frame. The game loads it as \"HIREABLES/\" followed by this value (for example, a value of \"Necro_Skeleton\" loads HIREABLES/Necro_Skeleton). It is used when no $!#mclass#!$ entry matches the Pet's monster class.",
            "type": {
                "type": "text",
                "dataLength": 32,
                "memSize": 0
            }
        },
        {
            "name": "mclass#",
            "altNames": [
                "mclass1",
                "mclass2",
                "mclass3",
                "mclass4"
            ],
            "description": "Maps a monster class index defined in $!monstats!$ to an alternate icon in the corresponding $!#micon#!$. The entry is only used when the related $!#micon#!$ is not empty. The first matching entry (1 to 4) is used, and it also selects the related $!#overridename#!$.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 16
            }
        },
        {
            "name": "micon#",
            "altNames": [
                "micon1",
                "micon2",
                "micon3",
                "micon4"
            ],
            "description": "Defines the image to use for the related $!#mclass#!$ Pet's icon in its party frame (loaded as \"HIREABLES/\" followed by this value, see $!#baseicon!$). If empty, the related $!#mclass#!$ entry is ignored.",
            "type": {
                "type": "text",
                "dataLength": 32,
                "memSize": 0
            }
        },
        {
            "name": "overridename#",
            "altNames": [
                "overridename1",
                "overridename2",
                "overridename3",
                "overridename4"
            ],
            "description": "Override the string for the related $!#mclass#!$ Pet's icon. Only used when that $!#mclass#!$ entry matches (which requires its $!#micon#!$ to be set). If blank, the $!#name!$ field is used.",
            "type": {
                "type": "string",
                "dataLength": 255,
                "memSize": 16
            }
        }
    ]
}
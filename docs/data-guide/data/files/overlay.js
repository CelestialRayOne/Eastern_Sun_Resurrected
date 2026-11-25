// To let users open the HTML files directly without a local server, we need to eliminate any CORS requests like "fetch".
// Workaround is to place json into .js files and then load them via html script tags.
// https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS/Errors/CORSRequestNotHttp
files["Overlay"] = {
    "title": "Overlay.txt",
    "referenceFiles": [
        "enums"
    ],
    "d2rExcel": {
        "freezeColumns": 2
    },
    "overview": "This file controls the overlay graphics related to states, auras, cast animations, curses, and buffs. Monsters with the $!monstats2#noOvly!$ field enabled never display overlays. Some overlay rows are referenced by their row index in the code (for example rows 87 to 94, 151 and 152 have hardcoded start sounds), so existing rows should not be reordered. Any column field name starting with \"*\" is considered a comment field and is not used by the game.",
    "fields": [
        {
            "name": "overlay",
            "description": "Defines the name of the overlay, used in other data files",
            "type": {
                "type": "text",
                "dataLength": 47,
                "memSize": 16
            }
        },
        {
            "name": "Filename",
            "description": "Defines which DCC file to use for the Overlay",
            "type": {
                "type": "text",
                "dataLength": 64,
                "memSize": 0
            }
        },
        {
            "name": "version",
            "description": "Defines which game version to use this Overlay (0 = Classic mode | 100 = Expansion mode)",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 16
            }
        },
        {
            "name": "Character",
            "description": "Used for name categorizing Overlays for unit translation mapping",
            "type": {
                "type": "text",
                "dataLength": 47,
                "memSize": 0
            }
        },
        {
            "name": "PreDraw",
            "description": "Boolean field. If equals 1, then the Overlay is drawn before the unit's sprite, so it appears behind the unit. If equals 0, then the Overlay is drawn after the unit's sprite, so it appears in front of the unit.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "1ofN",
            "description": "Controls how to randomly display Overlays. This value will randomly add to the current index of the Overlay to possibly use another Overlay that is indexed after this current Overlay. The formula is as follows: Index = Index + RANDOM(0, [$!#1ofN!$]-1).",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "Xoffset",
            "description": "Sets the horizontal offset of the overlay on the unit, in pixels. Positive values move it towards the right and negative values move it towards the left.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "Yoffset",
            "description": "Sets the vertical offset of the overlay on the unit, in pixels. Positive values move it down and negative values move it up. The $!#Height1!$ to $!#Height4!$ value matching the unit's overlay height class is added to this value (75 is added instead for class -1).",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "Height#",
            "altNames": [
                "Height1",
                "Height2",
                "Height3",
                "Height4"
            ],
            "description": "These are additional values added to $!#Yoffset!$. Only 1 of these $!#Height#!$ fields are added, and which field that gets selected depends on the $!monstats2#OverlayHeight!$ field value (Example: If the $!monstats2#OverlayHeight!$ value is 4, then use the $!#Height4!$ field). If the $!monstats2#OverlayHeight!$ value is 0, then ignore these $!#Height#!$ fields and add a default value of 75 to $!#Yoffset!$; values above 4 add nothing. Player unit types will always use $!#Height2!$, and other unit types (objects, missiles, items) always use $!#Height1!$.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "AnimRate",
            "description": "Controls the animation speed of the Overlay. Each game frame the Overlay advances AnimRate / 16 animation frames, so a value of 16 plays 1 frame per game frame (25 frames per second), 8 plays at half that speed, and so on.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "LoopWaitTime",
            "description": "Controls the number of game frames to wait after each complete animation cycle before the Overlay is shown and played again. This only works with Overlays that are created as a periodic loop type (the game picks the type depending on what creates the Overlay); other loop types ignore it.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "Trans",
            "description": "Controls the alpha mode for how the Overlay is displayed, which can affect transparency and blending",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            },
            "appendField": {
                "file": "enums",
                "field": "ETRANSTYPE"
            },
            "d2rExcel": {
                "validation": {
                    "type": "foreign",
                    "foreignFile": "enums",
                    "foreignField": "ETRANSTYPE"
                }
            }
        },
        {
            "name": "InitRadius",
            "description": "Controls the starting Light Radius value for the Overlay (Max = 18). The overlay only creates a light when $!#Radius!$ is not 0.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "Radius",
            "description": "Controls the maximum Light Radius value for the Overlay. If equals 0, then the overlay has no light. This can only be greater than or equal to $!#InitRadius!$. If greater than $!#InitRadius!$, then the Light Radius will increase in size per frame, starting from $!#InitRadius!$ until it matches the $!#Radius!$ value (Max = 18)",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "Red",
            "description": "Controls the Red color gradient of the Light Radius",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "Green",
            "description": "Controls the Green color gradient of the Light Radius",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "Blue",
            "description": "Controls the Blue color gradient of the Light Radius",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "NumDirections",
            "description": "The number of directions in the cell file",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "LocalBlood",
            "description": "Controls how to display green blood or VFX on a unit.",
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
                    "Nothing"
                ],
                [
                    "1",
                    "Green Blood",
                    "Transform the default red blood splatter to green blood"
                ],
                [
                    "2",
                    "Green Palette",
                    "Change the monster palette to green"
                ]
            ]
        },
        {
            "name": "WeaponStateFlags",
            "description": "Controls a bit field flag where each value specifies which state the overlay can react to (used for vfx). If equals 0, then the overlay reacts to all weapon states. The bit values match $!states#vfxweaponstate!$. Only used for overlays on players and monsters.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            },
            "bittable": [
                "None",
                "Hex Bane",
                "Hex Siphon",
                "Hex Purge",
                "Levitate"
            ]
        },
        {
            "name": "WeaponStateGroup",
            "description": "Specify a filter to have the overlay react only for states that belong to the specified group.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "StartSound",
            "description": "Optional sound to play when the overlay is started. It is only played when the overlay is started through the general overlay-start path (for example overlays sent by the server for skills); overlays created by states ($!states#overlay1!$, $!states#castoverlay!$, ...) do not play it. Overlay rows 87 to 94, 151 and 152 ignore this field and always play hardcoded sounds.",
            "type": {
                "type": "reference",
                "dataLength": 47,
                "memSize": 16,
                "file": "sounds",
                "field": "Sound"
            }
        }
    ]
}
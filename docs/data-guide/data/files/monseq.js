// To let users open the HTML files directly without a local server, we need to eliminate any CORS requests like "fetch".
// Workaround is to place json into .js files and then load them via html script tags.
// https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS/Errors/CORSRequestNotHttp
files["monseq"] = {
    "title": "monseq.txt",
    "referenceFiles": [
        "MonMode"
    ],
    "d2rExcel": {
        "freezeColumns": 1
    },
    "overview": "This file controls the sequence table used for specifying events during certain animation frames, such as when using skills. A sequence is divided into multiple lines in this file: each line is one step of the sequence and defines which animation mode, animation frame and direction to display during that step, and which event to use during that step. The number of lines of a sequence is its length. Sequences are used by monsters through the skill's $!skills#seqtrans!$ field (the first sequence, index 0, can not be used). Any column field name starting with \"*\" is considered a comment field and is not used by the game.",
    "fields": [
        {
            "name": "sequence",
            "description": "Establishes the Monster Sequence index. An entire monster sequence can be composed of multiple sequence lines, which means that each line needs to have matching $!#sequence!$ fields and must be in contiguous order.",
            "type": {
                "type": "text",
                "dataLength": 47,
                "memSize": 16
            }
        },
        {
            "name": "mode",
            "description": "Defines which monster mode animation to use for the sequence. (Corresponds to $!MonMode#code!$)",
            "type": {
                "type": "reference",
                "dataLength": 4,
                "memSize": 8,
                "file": "MonMode",
                "field": "code"
            },
            "appendField": {
                "file": "MonMode",
                "field": "name"
            }
        },
        {
            "name": "frame",
            "description": "The animation frame number of the $!#mode!$ animation to display during this step of the sequence. For the first line in the sequence, this value will establish the starting frame for the animation. Values are normally in contiguous order, but the game simply displays whichever frame each line specifies.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "dir",
            "description": "Defines the numeric animation direction that the frame use. Most animations have between 8 to 64 maximum directions.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "event",
            "description": "Defines what type of event will be used when the frame triggers. If the sequence advances by more than one line in a single update, the last non-zero event among the skipped lines is used.",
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
                    "No event, do nothing"
                ],
                [
                    "1",
                    "Melee",
                    "Do Melee attack"
                ],
                [
                    "2",
                    "Missile",
                    "Do Missile attack"
                ],
                [
                    "3",
                    "Sound",
                    "Play a sound"
                ],
                [
                    "4",
                    "Skill",
                    "Use a Skill"
                ]
            ]
        }
    ]
}
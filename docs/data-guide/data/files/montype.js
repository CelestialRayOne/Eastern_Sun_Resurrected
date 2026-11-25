// To let users open the HTML files directly without a local server, we need to eliminate any CORS requests like "fetch".
// Workaround is to place json into .js files and then load them via html script tags.
// https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS/Errors/CORSRequestNotHttp
files["MonType"] = {
    "title": "MonType.txt",
    "referenceFiles": [
        "ElemTypes"
    ],
    "d2rExcel": {
        "freezeColumns": 1
    },
    "overview": "This file handles the classification, naming conventions and element of monsters.<br>Any column field name starting with \"*\" is considered a comment field and is not used by the game.",
    "fields": [
        {
            "name": "type",
            "description": "Defines the unique monster type ID",
            "type": {
                "type": "text",
                "dataLength": 47,
                "memSize": 16
            }
        },
        {
            "name": "equiv#",
            "altNames": [
                "equiv1",
                "equiv2",
                "equiv3"
            ],
            "description": "Points to another Monster Type (by its $!#type!$ value) to reference as a parent. This is used to create a hierarchy for Monster Types: when the game checks whether a monster is of a given Monster Type, the type also matches through its parent, grandparent and so on. The columns are read in order: $!#equiv2!$ is only used if $!#equiv1!$ is filled, and $!#equiv3!$ only if $!#equiv2!$ is filled. The first row (index 0) can never be matched as a parent.",
            "type": {
                "type": "reference",
                "dataLength": 47,
                "memSize": 16,
                "file": "MonType",
                "field": "type"
            }
        },
        {
            "name": "strplur",
            "description": "Uses a string for the plural form of the monster type. This is used for the $!ItemStatCost#descfunc!$ code 22 function, based on the monster type selected.",
            "type": {
                "type": "string",
                "dataLength": 255,
                "memSize": 16
            }
        },
        {
            "name": "element",
            "description": "Defines the monster's element type. This can be used for the Necromancer's Raise Skeletal Mage skill for determining what elemental type a Skeletal Mage should be based on the monster it was raised from. Only fire, lightning, cold and poison are used; if the monster has no element or any other element (such as magic), then the skeletal mage element will be randomly selected.",
            "type": {
                "type": "reference",
                "dataLength": 4,
                "memSize": 8,
                "file": "ElemTypes",
                "field": "Code"
            },
            "appendField": {
                "file": "ElemTypes",
                "field": "Code"
            }
        }
    ]
}
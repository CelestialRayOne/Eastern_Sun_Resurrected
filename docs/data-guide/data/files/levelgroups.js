// To let users open the HTML files directly without a local server, we need to eliminate any CORS requests like "fetch".
// Workaround is to place json into .js files and then load them via html script tags.
// https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS/Errors/CORSRequestNotHttp
files["LevelGroups"] = {
    "title": "LevelGroups.txt",
    "d2rExcel": {
        "freezeColumns": 1
    },
    "overview": "This file controls how the game groups levels together. This is mainly used for condensing level names in desecrated (terror) zone messaging. Groups form a tree: each area level belongs to a group through $!Levels#LevelGroup!$, and each group can belong to a parent group through $!#ParentLevelGroupId!$. When the game lists the levels of a desecrated zone, it shows the name of a group instead of its members if that group is completed, otherwise it lists the members. The first row is treated as \"no group\" and cannot be used as a group or a parent.",
    "fields": [
        {
            "name": "LevelGroupId",
            "description": "Defines the unique name pointer for the level group, which is used in other files",
            "type": {
                "type": "text",
                "dataLength": 47,
                "memSize": 32
            }
        },
        {
            "name": "ParentLevelGroupId",
            "description": "Defines a parent for this level group. If the parent group is completed then this level group will not be displayed (the parent's name is shown instead). Each group counts as one member of its parent group when the game calculates the parent's $!#CompleteThreshold!$.",
            "type": {
                "type": "reference",
                "dataLength": 47,
                "memSize": 32,
                "file": "LevelGroups",
                "field": "LevelGroupId"
            }
        },
        {
            "name": "CompleteThreshold",
            "description": "Percent amount of the level group to satisfy before it is marked as completed. This is the percentage of the group's direct members (area levels and child level groups, each counting as 1) that must be completed. Values are clamped between 0 and 100, and a value of 0 means that the group is never marked as completed.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "Effect",
            "description": "Controls what effect to play for this level group when it is completed. Any value other than 1 does nothing.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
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
                    "",
                    "Do nothing"
                ],
                [
                    "1",
                    "Cows",
                    "Play a random cow attack, hit, or death sound"
                ]
            ]
        },
        {
            "name": "NameString",
            "description": "String Field. Used for displaying the name of the level group, such as when all levels in a group have been desecrated.",
            "type": {
                "type": "string",
                "dataLength": 255,
                "memSize": 16
            }
        }
    ]
}
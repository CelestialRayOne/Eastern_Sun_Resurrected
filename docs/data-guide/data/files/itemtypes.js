// To let users open the HTML files directly without a local server, we need to eliminate any CORS requests like "fetch".
// Workaround is to place json into .js files and then load them via html script tags.
// https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS/Errors/CORSRequestNotHttp
files["ItemTypes"] = {
    "title": "ItemTypes.txt",
    "referenceFiles": [
        "bodylocs",
        "PlayerClass",
        "StorePage"
    ],
    "d2rExcel": {
        "freezeColumns": 2
    },
    "overview": "This file controls the general statistics for each type of item, which is then used for the item type fields in other files. Each item in $!weapons#type!$, $!armor#type!$ and $!misc#type!$ points to one of these item types (its primary type). All the per-type settings in this file (Repair, Body, BodyLoc, Throwable, Magic, MaxSockets, StorePage, etc.) are read only from the item's primary type; they are not inherited from parent types through the $!#Equiv#!$ fields. The Equiv hierarchy is only used to decide whether an item \"is a\" given item type, which is what all item type references in other data files use (for example item type columns in Runes, Cube recipes, affix and treasure class files).<br>The order of rows matters: the game refers to several item types directly by their row index, so existing rows should not be reordered or removed, and new item types should be added at the end. Every Item Type automatically counts as being of the first row (index 0), so that row cannot usefully be used as a parent or as an item type filter; it should remain a placeholder.<br>Any column field name starting with \"*\" is considered a comment field and is not used by the game.",
    "fields": [
        {
            "name": "ItemType",
            "description": "This is a reference field to define the Item Type name",
            "type": {
                "type": "comment",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "Code",
            "description": "Defines the unique pointer for this Item Type, which is used by other data files. If $!#TreasureClass!$ is enabled, this code is also used to name the automatic treasure classes for this Item Type (the code followed by a level number, such as the code plus 3, 6, 9 ... 96).",
            "type": {
                "type": "text",
                "dataLength": 4,
                "memSize": 32
            }
        },
        {
            "name": "Equiv#",
            "altNames": [
                "Equiv1",
                "Equiv2"
            ],
            "description": "Points to the $!#Code!$ of another Item Type to reference as a parent. This is used to create a hierarchy for Item Types: an item counts as being of its own type and of every parent type reachable through Equiv1 and Equiv2, recursively. Every place in the data files that asks whether an item is of a certain item type (for example item type columns in other files) uses this hierarchy. The other settings in this file are not inherited by children; each Item Type must define its own values.<br>The hierarchy is resolved once when the game loads. The search uses a stack of at most 124 pending types, so very deep or circular hierarchies cause an assertion. Every Item Type automatically counts as being of the first Item Type row (index 0), so that row does not need to be (and cannot usefully be) listed as a parent.",
            "type": {
                "type": "reference",
                "dataLength": 4,
                "memSize": 16,
                "file": "ItemTypes",
                "field": "Code"
            }
        },
        {
            "name": "Repair",
            "description": "Boolean Field. If equals 1, then the item can be repaired by an NPC in the shop UI: lost durability is restored and, for stackable throwing weapons (see $!#Throwable!$), the quantity is refilled. If equals 0, then the item cannot be repaired. Ethereal items can never be repaired. Items with charged skills that are missing charges can still be recharged by the NPC even if this field equals 0.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "Body",
            "description": "Boolean Field. If equals 1, then the item can be equipped by a character (also will require the $!#BodyLoc#!$ fields as parameters). If equals 0, then the item can only be carried in the inventory, stash, or Horadric Cube. If both $!#BodyLoc#!$ fields are empty, this field is treated as 0.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "BodyLoc#",
            "altNames": [
                "BodyLoc1",
                "BodyLoc2"
            ],
            "description": "These are required parameters if the $!#Body!$ field is enabled. These fields specify the inventory slots where the item can be equipped. If either field uses body location 4 or 5 (the two hand slots in $!bodylocs#Code!$), the item can also be equipped in body locations 11 and 12 (the alternate weapon set hand slots).",
            "type": {
                "type": "reference",
                "dataLength": 4,
                "memSize": 8,
                "file": "bodylocs",
                "field": "Code"
            },
            "appendField": {
                "file": "bodylocs",
                "field": "Code"
            }
        },
        {
            "name": "Shoots",
            "description": "Points to the index of another Item Type as the required equipped Item Type to be used as ammo",
            "type": {
                "type": "reference",
                "dataLength": 4,
                "memSize": 16,
                "file": "ItemTypes",
                "field": "Code"
            }
        },
        {
            "name": "Quiver",
            "description": "Points to the index of another Item Type as the required equipped Item Type to be used as this ammos weapon. An item with this field set can only be equipped in the other hand slot next to an item whose $!#Shoots!$ field matches it.",
            "type": {
                "type": "reference",
                "dataLength": 4,
                "memSize": 16,
                "file": "ItemTypes",
                "field": "Code"
            }
        },
        {
            "name": "Throwable",
            "description": "Boolean Field. If equals 1, then it determines that this item is a throwing weapon. The item's throw damage is taken from the $!weapons#minmisdam!$ and $!weapons#maxmisdam!$ fields. When the quantity of a throwing weapon runs out, the game handles it like ammo (see $!#Reload!$), and stackable throwing weapons can have their quantity refilled by repairing (see $!#Repair!$). If equals 0, then ignore this.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "Reload",
            "description": "Boolean Field. If equals 1, then the item (considered ammo in this case) will be automatically transferred from the inventory to the required $!#BodyLoc#!$ when the equipped stack runs out. The replacement must be an item of the same base item (same item code) in the inventory. This applies to stackable items and throwing weapons whose quantity reaches 0. If equals 0, then ignore this.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "ReEquip",
            "description": "Boolean Field. If equals 1, then the item in the inventory will replace a matching equipped item if that equipped item was destroyed. If equals 0, then ignore this.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "AutoStack",
            "description": "Boolean Field. If equals 1, then when the player picks up or buys an item of this Item Type, it will try to automatically stack together with a matching item already in the inventory. This only works for items that are stackable ($!misc#stackable!$). If equals 0, then ignore this.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "Magic",
            "description": "Boolean Field. If equals 1, then this item will always have at least the Magic quality: if the item would be created with a quality lower than Magic, it becomes Magic instead (higher qualities such as Rare, Set or Unique are kept). If the item is a Quest item ($!misc#quest!$), it is given the Unique quality instead. If equals 0, then ignore this.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "Rare",
            "description": "Boolean Field. If equals 1, then this item can spawn as a Rare quality. If equals 0, then an item of this type that would be created with Rare quality is created as Magic quality instead.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "Normal",
            "description": "Boolean Field. If equals 1, then this item will always have the Normal quality. This overrides every other quality rule, including the $!#Magic!$ field. If equals 0, then ignore this.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "Beltable",
            "description": "Boolean Field. If equals 1, then this item can be placed in the character's belt slots. If equals 0, then ignore this.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "MaxSockets#",
            "altNames": [
                "MaxSockets1",
                "MaxSockets2",
                "MaxSockets3"
            ],
            "description": "Determines the maximum possible number of sockets that can be spawned on the item, depending on the item level. $!#MaxSockets1!$ is used when the item level is less than or equal to $!#MaxSocketsLevelThreshold1!$, $!#MaxSockets2!$ is used when the item level is greater than $!#MaxSocketsLevelThreshold1!$ and less than or equal to $!#MaxSocketsLevelThreshold2!$, and $!#MaxSockets3!$ is used when the item level is greater than $!#MaxSocketsLevelThreshold2!$ (an item level below 1 is treated as 1). The number of sockets is capped by the $!armor#gemsockets!$, $!weapons#gemsockets!$, $!misc#gemsockets!$ value.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "MaxSocketsLevelThreshold#",
            "altNames": [
                "MaxSocketsLevelThreshold1",
                "MaxSocketsLevelThreshold2"
            ],
            "description": "Defines the item level threshold between successive $!#MaxSockets#!$ fields. Ex: If the item level is greater than $!#MaxSocketsLevelThreshold1!$, use $!#MaxSockets2!$. If the item level is greater than $!#MaxSocketsLevelThreshold2!$, use $!#MaxSockets3!$.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "TreasureClass",
            "description": "Boolean Field. If equals 1, then the game automatically fills treasure classes for this Item Type, named with this type's $!#Code!$ followed by a number from 3 to 96 in steps of 3 (for example the code followed by 3, then 6, up to 96). Each of these treasure classes contains every item that is of this Item Type (including child types through $!#Equiv#!$), is spawnable, is not a quest item, and whose $!weapons#level!$ is in the 3 levels ending at that number. If equals 0, then ignore this.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "Rarity",
            "description": "Determines the probability weight of items of this Item Type inside the automatic Item Type treasure classes (see $!#TreasureClass!$). Each item added to such a treasure class uses the Rarity of the item's own Item Type (its $!weapons#type!$) as its probability. Values below 1 are treated as 1.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "StaffMods",
            "description": "Determines if the Item Type should have class specific item skill modifiers. Uses a $!PlayerClass#Code!$ value. When a magic item of this type is generated, the game can add random skill bonuses chosen from that class's skills. If empty, no class skill modifiers are added.",
            "type": {
                "type": "reference",
                "dataLength": 4,
                "memSize": 8,
                "file": "PlayerClass",
                "field": "Code"
            },
            "appendField": {
                "file": "PlayerClass",
                "field": "Code"
            }
        },
        {
            "name": "Class",
            "description": "Determines if this item should be useable only by a specific class",
            "type": {
                "type": "reference",
                "dataLength": 4,
                "memSize": 8,
                "file": "PlayerClass",
                "field": "Code"
            },
            "appendField": {
                "file": "PlayerClass",
                "field": "Code"
            }
        },
        {
            "name": "VarInvGfx",
            "description": "Tracks the number of inventory graphics used for this item type. This number should match the number of $!#InvGfx#!$ fields used (maximum 6). When an item of this type is created, the game picks a random graphic index from 0 to this value minus 1 and saves it on the item. If equals 0, then the $!#InvGfx#!$ fields are not used.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "InvGfx#",
            "altNames": [
                "InvGfx1",
                "InvGfx2",
                "InvGfx3",
                "InvGfx4",
                "InvGfx5",
                "InvGfx6"
            ],
            "description": "Defines a DC6 file to use for the item's inventory graphics. The amount of this fields used should match the value used in $!#VarInvGfx!$. The item uses the InvGfx field matching the random graphic index it was created with (clamped to the $!#VarInvGfx!$ range). Identified Set and Unique items use their own inventory graphic instead when one is defined: first the $!SetItems#invfile!$ / $!UniqueItems#invfile!$ of their set or unique entry, otherwise the $!weapons#setinvfile!$ / $!weapons#uniqueinvfile!$ of the base item.",
            "type": {
                "type": "text",
                "dataLength": 31,
                "memSize": 0
            }
        },
        {
            "name": "StorePage",
            "description": "Uses a code to determine which UI tab page on the NPC shop UI to display this Item Type, such as after it is sold to the NPC. If the item does not fit on its page and the page is the 2nd entry in $!StorePage#Code!$, the game tries the 3rd entry. If empty, the item is not placed on a store page by this rule.",
            "type": {
                "type": "reference",
                "dataLength": 4,
                "memSize": 8,
                "file": "StorePage",
                "field": "Code"
            },
            "appendField": {
                "file": "StorePage",
                "field": "Code"
            }
        },
        {
            "name": "UICategory",
            "description": "Determines what UI Category this item type will be displayed in (used for loot filter and chronicle uniques page). All items that have this type as their type1 will display in the loot filter under this category, unless the item overrides it with the UICatOverride field in misc/armor/weapon files. Quest items are not categorized.",
            "type": {
                "type": "reference",
                "dataLength": 47,
                "memSize": 8,
                "file": "ItemUICategories",
                "field": "Name"
            }
        },
        {
            "name": "RunewordCategory#",
            "altNames": [
                "RunewordCategory1",
                "RunewordCategory2"
            ],
            "description": "Determines what Runeword UI Category this item type will be displayed in (used the chronicle runewords page). Different item types have different runeword UI categories assigned to them. This is then used in the Chronicle runewords page, where it checks each runeword's $!Runes#itype#!$, and then the associated $!#RunewordCategory#!$ for each valid itype to decide which runewords should be filtered on each category. Only the Item Types listed directly in the runeword's itype fields are checked (their parent or child types are not), and only runewords that are enabled ($!Runes#complete!$) are listed. There are 2 fields, so one Item Type can appear in up to 2 categories.",
            "type": {
                "type": "reference",
                "dataLength": 47,
                "memSize": 8,
                "file": "RunewordUICategories",
                "field": "Name"
            }
        },
        {
            "name": "Restricted",
            "description": "Boolean Field. If equals 1, this item type is now restricted. This applies to items inserted into sockets: only one socketed item of a given restricted type may be present across all equipped items. The game blocks inserting such an item into an item that already holds one of the same type, or into an equipped item when another equipped item holds one, and blocks equipping an item whose socketed restricted types are already present on other equipped items. The check uses the socketed item's own type ($!misc#type!$), not its parent types. Multiple different restricted types are allowed.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        }
    ]
}
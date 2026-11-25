// To let users open the HTML files directly without a local server, we need to eliminate any CORS requests like "fetch".
// Workaround is to place json into .js files and then load them via html script tags.
// https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS/Errors/CORSRequestNotHttp
files["charstats"] = {
    "title": "charstats.txt",
    "referenceFiles": [
        "enums",
        "bodylocs"
    ],
    "d2rExcel": {
        "freezeColumns": 1
    },
    "overview": "This file controls the starting stats for each of the classes.<br>Any column field name starting with \"*\" is considered a comment field and is not used by the game.",
    "fields": [
        {
            "name": "class",
            "description": "The name of the character class (this cannot be changed).",
            "type": {
                "type": "text",
                "dataLength": 15,
                "memSize": 0
            }
        },
        {
            "name": "str",
            "description": "Starting amount of the Strength attribute.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "dex",
            "description": "Starting amount of the Dexterity attribute.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "int",
            "description": "Starting amount of the Energy attribute. This value is also the starting amount of Mana.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "vit",
            "description": "Starting amount of the Vitality attribute.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "stamina",
            "description": "Starting amount of Stamina.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "hpadd",
            "description": "Bonus starting Life value (This value gets added with the $!#vit!$ field value to determine the overall starting amount of Life).",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "ManaRegen",
            "description": "Number of seconds to regain max Mana (If this equals 0 then it will default to 300 seconds). Stored as a byte, so the maximum value is 255.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "ToHitFactor",
            "description": "Starting amount of Attack Rating.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "WalkVelocity",
            "description": "Base Walk movement speed.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "RunVelocity",
            "description": "Base Run movement speed.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "RunDrain",
            "description": "Rate at which Stamina is lost while running. The drain per frame is 2 x this value, multiplied by a factor from the equipped body armor (armors with higher values make running drain more stamina), and then modified by the \"stamina drain\" item stat.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "LifePerLevel",
            "description": "Amount of Life added for each level gained, in fourths of a point (for example 8 adds 2 Life per level). When the character levels up, the game also refills the character's current Life (if alive), Mana and Stamina to the new maximum.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "StaminaPerLevel",
            "description": "Amount of Stamina added for each level gained, in fourths of a point (for example 8 adds 2 Stamina per level). When the character levels up, the game also refills the character's current Life (if alive), Mana and Stamina to the new maximum.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "ManaPerLevel",
            "description": "Amount of Mana added for each level gained, in fourths of a point (for example 8 adds 2 Mana per level). When the character levels up, the game also refills the character's current Life (if alive), Mana and Stamina to the new maximum.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "LifePerVitality",
            "description": "Amount of Life added for each point in Vitality, in fourths of a point (for example 8 adds 2 per point).",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "StaminaPerVitality",
            "description": "Amount of Stamina added for each point in Vitality, in fourths of a point (for example 8 adds 2 per point).",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "ManaPerMagic",
            "description": "Amount of Mana added for each point in Energy, in fourths of a point (for example 8 adds 2 per point).",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "StatPerLevel",
            "description": "Amount of Attribute stat points earned for each level gained. The value is read as a signed number, so values above 127 give negative points.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "SkillsPerLevel",
            "description": "Amount of Skill points earned for each level gained. The value is read as a signed number, so values above 127 give negative points.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "LightRadius",
            "description": "Baseline radius size of the character's Light Radius.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 16
            }
        },
        {
            "name": "BlockFactor",
            "description": "Baseline percent chance for Blocking.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "MinimumCastingDelay",
            "description": "Minimum casting delay on all Skills after using a Skill with a $!skills#localdelay!$ or $!skills#globaldelay!$ (Calculated in Frames, where 25 Frames = 1 Second).",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "StartSkill",
            "description": "Controls what skill will be added by default to the character's starting weapon and will be slotted in the Right Skill selection. The skill is added as a +1 bonus to that skill on the first starting item ($!#item#!$ entry 1, normally the starting weapon), and only when that item's $!#item#quality!$ equals 2 (Normal). After the starting items are created, if the character has this skill, it is set as the Right Skill. This is only applied when a new character is created, so changing it does not affect existing characters. Leave blank to disable.",
            "type": {
                "type": "reference",
                "dataLength": 47,
                "memSize": 16,
                "file": "skills",
                "field": "skill"
            }
        },
        {
            "name": "Skill #",
            "altNames": [
                "Skill 1",
                "Skill 2",
                "Skill 3",
                "Skill 4",
                "Skill 5",
                "Skill 6",
                "Skill 7",
                "Skill 8",
                "Skill 9",
                "Skill 10"
            ],
            "description": "Skill that the character starts with and will always have available. There are 10 of these columns (Skill 1 to Skill 10). When the player's skill list is initialized the game always adds the Attack skill (skill ID 0) and then each of these skills; blank or invalid skill names are ignored. If no left/right skill is selected after this, both default to Attack.",
            "type": {
                "type": "reference",
                "dataLength": 47,
                "memSize": 16,
                "file": "skills",
                "field": "skill"
            }
        },
        {
            "name": "StrAllSkills",
            "description": "String key for displaying the item modifier bonus to all skills for the class (Ex: \"+1 to Barbarian Skill Levels\").",
            "type": {
                "type": "string",
                "dataLength": 255,
                "memSize": 16
            }
        },
        {
            "name": "StrSkillTab#",
            "altNames": [
                "StrSkillTab1",
                "StrSkillTab2",
                "StrSkillTab3"
            ],
            "description": "String key for displaying the item modifier bonus to all skills for the class's skill tabs (Ex: Tab 1 is \"+1 to Warcries\", tab 2 is \"+1 to Combat Skills\", tab 3 is \"+1 to Masteries\").",
            "type": {
                "type": "string",
                "dataLength": 255,
                "memSize": 16
            }
        },
        {
            "name": "StrClassOnly",
            "description": "String key for displaying on item modifier exclusive to the class or for class specific items (Ex: \"Barbarian only\").",
            "type": {
                "type": "string",
                "dataLength": 255,
                "memSize": 16
            }
        },
        {
            "name": "HealthPotionPercent",
            "description": "This scales the amount of Life that a Healing potion will restore based on the class.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "ManaPotionPercent",
            "description": "This scales the amount of Mana that a Mana potion will restore based on the class.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "baseWClass",
            "description": "Base weapon class that the character will use by default when no weapon is equipped. Defaults to \"hth\". Corresponds to $!enums#EWEAPONCLASS!$.",
            "type": {
                "type": "text",
                "dataLength": 4,
                "memSize": 32
            },
            "appendField": {
                "file": "enums",
                "field": "EWEAPONCLASS"
            },
            "d2rExcel": {
                "validation": {
                    "type": "foreign",
                    "foreignFile": "enums",
                    "foreignField": "EWEAPONCLASS"
                }
            }
        },
        {
            "name": "item#",
            "altNames": [
                "item1",
                "item2",
                "item3",
                "item4",
                "item5",
                "item6",
                "item7",
                "item8",
                "item9",
                "item10"
            ],
            "description": "Item code that the character starts with. There are 10 of these entries (item1 to item10). Blank or invalid item codes are skipped. Starting items are only created when a new character is made.",
            "type": {
                "type": "text",
                "dataLength": 4,
                "memSize": 32
            }
        },
        {
            "name": "item#loc",
            "altNames": [
                "item1loc",
                "item2loc",
                "item3loc",
                "item4loc",
                "item5loc",
                "item6loc",
                "item7loc",
                "item8loc",
                "item9loc",
                "item10loc"
            ],
            "description": "Location where the related item will be placed in the character's inventory. Note: this field is not used by the game. Starting items are placed automatically: the game first tries to equip the item in a free, valid body location, then tries the belt (for items that can go in the belt), then the inventory grid. An item that cannot be placed anywhere is not given to the character.",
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
            "name": "item#count",
            "altNames": [
                "item1count",
                "item2count",
                "item3count",
                "item4count",
                "item5count",
                "item6count",
                "item7count",
                "item8count",
                "item9count",
                "item10count"
            ],
            "description": "The amount of the related item that the character starts with. Each count creates a separate copy of the item (each copy is placed individually), so this is not a stack size; for stackable items the game sets each copy's quantity itself. A value of 0 means the item is not given.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "item#quality",
            "altNames": [
                "item1quality",
                "item2quality",
                "item3quality",
                "item4quality",
                "item5quality",
                "item6quality",
                "item7quality",
                "item8quality",
                "item9quality",
                "item10quality"
            ],
            "description": "Controls the quality level of the related item. Corresponds to $!enums#EITEMMODTYPE!$. If the quality is 2 (Normal), any magical stat list on the created item is removed, and for the first item entry this is also the condition for adding the $!#StartSkill!$ bonus.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            },
            "appendField": {
                "file": "enums",
                "field": "EITEMMODTYPE"
            },
            "d2rExcel": {
                "validation": {
                    "type": "foreign",
                    "foreignFile": "enums",
                    "foreignField": "EITEMMODTYPE"
                }
            }
        },
        {
            "name": "TwoHandedOffHandRestrictItemType",
            "description": "Optional item type to restrict off-hand item to when a two-handed weapon is currently equipped.",
            "type": {
                "type": "reference",
                "dataLength": 4,
                "memSize": 16,
                "file": "ItemTypes",
                "field": "Code"
            }
        },
        {
            "name": "TwoHandedDamageAsOneHanded",
            "description": "If greater than 0, use one-handed damage values for two-handed equipped weapons.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        }
    ]
}
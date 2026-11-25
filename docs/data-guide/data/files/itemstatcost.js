// To let users open the HTML files directly without a local server, we need to eliminate any CORS requests like "fetch".
// Workaround is to place json into .js files and then load them via html script tags.
// https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS/Errors/CORSRequestNotHttp
files["ItemStatCost"] = {
    "title": "ItemStatCost.txt",
    "referenceFiles": [
        "events",
        "enums"
    ],
    "d2rExcel": {
        "freezeColumns": 2
    },
    "overview": "This file controls the functionalities for each possible stat on a unit. These defined stats are used to form modifiers for the $!Properties!$ and $!PropertyGroups!$ files. The row index of each stat is its stat ID, so rows should never be reordered or removed.<br>The file can contain at most 32768 rows; the game asserts on load if there are more.<br>When the file is loaded, the game links each stat with its $!#op stat#!$ targets (each target stat can receive at most 16 operator entries, and each $!#op base!$ stat can track at most 64 dependent stats). Any $!#op!$ value outside 1-13 is reset to 0.<br>Any column field name starting with \"*\" is considered a comment field and is not used by the game.",
    "fields": [
        {
            "name": "Stat",
            "description": "Defines the unique pointer for this stat, which is used in other files",
            "type": {
                "type": "text",
                "dataLength": 47,
                "memSize": 16
            }
        },
        {
            "name": "Send Other",
            "description": "Boolean Field. If equals 1, then this stat is included in the data sent to clients when a monster is first sent to them (only for stats in the monster's base modifier stat list that is not tied to a state). The stat is only sent if $!#Send Bits!$ is greater than 0. If equals 0, then ignore this.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "Signed",
            "description": "Boolean Field. If equals 1, then the stat will be treated as a signed integer, meaning that it can be either a positive or negative value. If equals 0, then stat will be treated as an unsigned integer, meaning that it can only be a positive value. When the stat is sent to the client in stat packets (such as the stats of a state), a signed stat is clamped to the range -(2^(Send Bits-1)) to 2^(Send Bits-1)-1 and read back as a signed number, and an unsigned stat is clamped to 0 to 2^(Send Bits)-1. When $!#Send Bits!$ is 32 or more, no clamping is done.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "Send Bits",
            "description": "Controls how many bits of data for the stat to send to the game client, essentially controlling the max value possible for the stat. If equals 0, then the stat is not sent in these packets at all. Values that do not fit are clamped (see $!#Signed!$). Values of 32 or more send the raw 32-bit value without clamping.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "Send Param Bits",
            "description": "Controls how many bits of data for the stat's parameter value to send to the client for a unit. If equals 0, then no parameter is sent. The server requires the parameter to be less than 2^(Send Param Bits), but the client reads it back as a signed integer, so parameter values that use the highest bit are received incorrectly (keep parameters below 2^(Send Param Bits - 1)).",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "UpdateAnimRate",
            "description": "Boolean Field. If equals 1, then the stat will notify that game to handle and adjust the speed of the unit when the stat changes. If equals 0, then ignore this. This is only checked for stats with states or for specific skill server functions including 30, 61, 71.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "Saved",
            "description": "Boolean Field. If equals 1, then whenever this stat changes on a unit with a full stat list, it will be inserted in the change list (used to update the stat for the character). The stats hitpoints, mana, stamina, experience and gold are never inserted even if this is enabled. If equals 0, then ignore this. Note that writing the stat to the Character Save file is controlled by $!#CSvBits!$, not by this field.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "CSvSigned",
            "description": "Boolean Field. If equals 1, then the stat will be saved as a signed integer in the Character Save file (values are clamped to the signed range of $!#CSvBits!$ and read back sign-extended). If equals 0, then the stat will be saved as an unsigned integer (clamped to 0 to 2^CSvBits-1). This is only used when $!#CSvBits!$ is less than 32.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "CSvBits",
            "description": "Controls how many bits of data for the stat to save in the Character Save file. If greater than 0, the stat's base value is written to the Character Save file; if equals 0, the stat is not saved. Values that do not fit are clamped (see $!#CSvSigned!$). Signed values should have less than 32 bits, otherwise they will be treated as unsigned values.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "CSvParam",
            "description": "Controls how many bits of data for the stat's parameter value to save in the Character Save file. The parameter is written as an unsigned value and must be less than 2^(CSvParam), but it is read back as a signed integer, so parameter values that use the highest bit are restored incorrectly (keep parameters below 2^(CSvParam - 1)). This is only used if the $!#Saved!$ field is enabled.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "fCallback",
            "description": " Boolean Field. If equals 1, then any changes to the stat will call the Callback function which will update the character's states, skills, or item events based on the changed stat value. If equals 0, then ignore this.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "fMin",
            "description": "Boolean Field. If equals 1, then the stat will have a minimum value that cannot be reduced further than that value (See $!#MinAccr!$ field). If equals 0, then ignore this.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "MinAccr",
            "description": "The minimum value of a stat. This is only used if the $!#fMin!$ field is enabled, and only for players and monsters. If the stored stat value is lower than this value, the stat is read as this value shifted left by $!#ValShift!$. Note that the comparison uses this value unshifted against the stored (already shifted) stat value, so for stats with a $!#ValShift!$ the minimum check is done in the stored units.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "Encode",
            "description": "Controls how the stat will modify an item's buy, sell, and repair costs. This field uses a code value to select a function to handle the calculations. This field relies on the $!#Add!$, $!#Multiply!$ and $!#ValShift!$ fields. The baseline Stat Value is first shifted right by the $!#ValShift!$ field. This Stat Value is then used in the calculations by one of the selected functions. In all formulas, [Cost] is the item's buy, sell or repair cost before stat modifiers are applied. The sum of all stat modifiers is divided by the item's quantity (for stackable items) before being added. Values other than 1 to 4 use function 0.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            },
            "d2rExcel": {
                "validation": {
                    "type": "table",
                    "tableModelColumn": 0,
                    "tableViewColumn": 0,
                    "tableStartRow": 1
                }
            },
            "table": [
                [
                    "Code",
                    "Parameters",
                    "Description"
                ],
                [
                    "0",
                    "$!#Add!$<br>$!#Multiply!$",
                    "Buy Cost += [Cost] * [Stat Value] * [$!#Multiply!$] / 1024 + [$!#Add!$]<br>Sell Cost += [Cost] * [Stat Value] * [$!#Multiply!$] / 1024 + [$!#Add!$]<br>Repair Cost += [Cost] * [Stat Value] * [$!#Multiply!$] / 1024 + [$!#Add!$]"
                ],
                [
                    "1",
                    "",
                    "Use the stat's parameter value to determine the skill ID used. Use the stat's value to determine the skill level. Obtain the $!skills#cost mult!$ and $!skills#cost add!$ values from the skill linked in this stat's parameter. The Stat Value is considered the skill's level.<br>Buy Cost += [Cost] * [Stat Value] * [$!skills#cost mult!$] / 1024 + [$!skills#cost add!$]<br>Sell Cost += [Cost] * [Stat Value] * [$!skills#cost mult!$] / 4096 + [$!skills#cost add!$]<br>Repair Cost += [Cost] * [Stat Value] * [$!skills#cost mult!$] / 1024 + [$!skills#cost add!$]"
                ],
                [
                    "2",
                    "",
                    "Use the stat's parameter value to determine both the skill ID (parameter >> $!#stuff!$) and the skill level (the low $!#stuff!$ bits of the parameter). The stat value itself (for example the number of charges) is not used. Obtain the $!skills#cost mult!$ and $!skills#cost add!$ values from the determined skill ID.<br>Buy Cost += [Cost] * [Skill Level] * [$!skills#cost mult!$] / 1024 + [$!skills#cost add!$]<br>Sell Cost += [Cost] * [Skill Level] * [$!skills#cost mult!$] / 4096 + [$!skills#cost add!$]<br>Repair Cost += [Cost] * [Skill Level] * [$!skills#cost mult!$] / 1024 + [$!skills#cost add!$]"
                ],
                [
                    "3",
                    "",
                    "Same as function 2"
                ],
                [
                    "4",
                    "$!#Add!$<br>$!#Multiply!$",
                    "Obtains the stat's min and max values based on the By Time bit masks and uses them to calculate the average value or Baseline stat value.<br>Buy Cost += [Cost] * [Baseline] * [$!#Multiply!$] / 1024 + [$!#Add!$]<br>Sell Cost += [Cost] * [Baseline] * [$!#Multiply!$] / 1024 + [$!#Add!$]<br>Repair Cost += [Cost] * [Baseline] * [$!#Multiply!$] / 1024 + [$!#Add!$]"
                ]
            ]
        },
        {
            "name": "Add",
            "description": "Used as a possible parameter value for the $!#Encode!$ function. Flat integer modification to the item's buy, sell, and repair costs. This is added after the $!#Multiply!$ field has modified the costs.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "Multiply",
            "description": "Used as a possible parameter value for the $!#Encode!$ function. Multiplicative modifier for the item's buy, sell, and repair costs: the item's base cost is multiplied by the stat value and by this field, then divided by 1024. Only used by $!#Encode!$ functions 0 and 4.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "ValShift",
            "description": "Used to shift the stat's input value by a number of bits to obtain the actual value. Stats are stored internally as [displayed value] << ValShift (for example, properties shift their value left by this amount when they are applied), and the game shifts the stored value right by this amount when displaying the stat, calculating item costs ($!#Encode!$), applying $!#op base!$ values, and in the Advanced Stats UI.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "1.09-Save Bits",
            "description": "Controls how many bits of data are allocated for the stat when saving/reading an item from a Character Save. This field is only used when reading items whose saved item version is older than 93 (items saved in Patch 1.09d or older).",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "1.09-Save Add",
            "description": "An offset applied to the stat's value when reading an item from a Character Save: the stored number minus this value gives the actual stat value. This field is only used when reading items whose saved item version is older than 93 (Patch 1.09d or older).",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "Save Bits",
            "description": "Controls how many bits of data are allocated for the overall size of the stat when saving/reading an item from a Character Save. This value can be treated as a signed or unsigned integer, depending on the stat.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "Save Add",
            "description": "An offset applied to the stat's value when saving/reading an item from a Character Save. When saving, this value is added to the stat value before it is written using $!#Save Bits!$; when reading, it is subtracted from the stored number. This allows negative stat values to be saved.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "Save Param Bits",
            "description": "Controls how many bits of data for the stat's parameter value to use when saving/reading an item from a Character Save. This value is always treated as an unsigned integer. If 0, no parameter is saved for this stat. The maximum is 32, but the game stores stat parameters as 16-bit values, so parameters that need more than 16 bits are not kept.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "keepzero",
            "description": "Boolean Field. If equals 1, then this stat will remain on the stat change list, when being updated, even if that stat value is 0. If equals 0, then ignore this.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "op",
            "description": "This is the stat operator, used for advanced stat modification when calculating the value of a stat. This involves using this stat and its value to modify another stat's value (the $!#op stat#!$ stats). This uses a function ID to determine what to calculate. Values outside 1 to 13 are reset to 0 (no operator) when the file is loaded. In the formulas below, [value] is this stat's value, [op stat#] is the target stat's value before operators, and >> means a bit shift right (division by a power of 2).",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            },
            "d2rExcel": {
                "validation": {
                    "type": "table",
                    "tableModelColumn": 0,
                    "tableViewColumn": 0,
                    "tableStartRow": 1
                }
            },
            "table": [
                [
                    "Code",
                    "Parameters",
                    "Description"
                ],
                [
                    "0",
                    "",
                    "No operator. Just add the stat normally"
                ],
                [
                    "1",
                    "$!#op stat#!$",
                    "Percent Operator. Gets the value of $!#op stat#!$ and multiplies it by a percentage increase equal to this stat's value:<br>[$!#op stat#!$] += [$!#op stat#!$] * value / 100"
                ],
                [
                    "2",
                    "$!#op param!$<br>$!#op base!$<br>$!#op stat#!$",
                    "By Level Operator. Only applies to stat lists of players and monsters. Uses the value of $!#op base!$ (shifted right by the op base stat's $!#ValShift!$) multiplied by this stat's value, divided by 2 to the power of $!#op param!$:<br>[$!#op stat#!$] += ([$!#op base!$] * value) >> [$!#op param!$]"
                ],
                [
                    "3",
                    "$!#op param!$<br>$!#op base!$<br>$!#op stat#!$",
                    "By Level Percent Operator. Only applies to stat lists of players and monsters. Calculates a percentage from $!#op base!$ (shifted right by the op base stat's $!#ValShift!$) and this stat's value, then uses it as a percentage increase to $!#op stat#!$:<br>percent = ([$!#op base!$] * value) >> [$!#op param!$]<br>[$!#op stat#!$] += [$!#op stat#!$] * percent / 100"
                ],
                [
                    "4",
                    "$!#op param!$<br>$!#op base!$<br>$!#op stat#!$",
                    "By Level Source Operator. Same as operator 2, except that the value of $!#op base!$ is read from the unit that owns the stat list (for example the character holding the item), which must be a player or monster:<br>[$!#op stat#!$] += ([$!#op base!$ of the owner] * value) >> [$!#op param!$]"
                ],
                [
                    "5",
                    "$!#op param!$<br>$!#op base!$<br>$!#op stat#!$",
                    "By Level Source Percent Operator. Same as operator 3, except that the value of $!#op base!$ is read from the unit that owns the stat list (for example the character holding the item), which must be a player or monster:<br>percent = ([$!#op base!$ of the owner] * value) >> [$!#op param!$]<br>[$!#op stat#!$] += [$!#op stat#!$] * percent / 100"
                ],
                [
                    "6",
                    "$!#op stat#!$",
                    "By Time Operator. Adds a value which depends on game's time of day. The value is decoded from this stat's value (its min, max and period, see $!Properties!$ function 17), biased by the current progress of the game's time of day:<br>[$!#op stat#!$] += [time value]"
                ],
                [
                    "7",
                    "$!#op stat#!$",
                    "By Time Percent Operator. Same as operator 6, but the time of day value is used as a percentage increase:<br>percent = [time value]<br>[$!#op stat#!$] += [$!#op stat#!$] * percent / 100"
                ],
                [
                    "8",
                    "$!#op stat#!$",
                    "Energy Operator. This will only apply for stats on the player. Only the bonus part of this stat counts (its total value minus its base value), multiplied by the related $!charstats#ManaPerMagic!$ field (in fourths) and shifted to the Mana precision (MANA_SHIFT = 8):<br>[$!#op stat#!$] += ([value] - [base value]) * [$!charstats#ManaPerMagic!$] << (MANA_SHIFT - 2)"
                ],
                [
                    "9",
                    "$!#op stat#!$",
                    "Vitality Operator. This will only apply for stats on the player. Only the bonus part of this stat counts (its total value minus its base value).<br>If the target stat is \"maxstamina\", then the bonus is multiplied by the related $!charstats#StaminaPerVitality!$ field (in fourths):<br>[$!#op stat#!$] += ([value] - [base value]) * [$!charstats#StaminaPerVitality!$] << (STAMINA_SHIFT - 2)<br>Otherwise, the bonus is multiplied by the related $!charstats#LifePerVitality!$ field (in fourths):<br>[$!#op stat#!$] += ([value] - [base value]) * [$!charstats#LifePerVitality!$] << (LIFE_SHIFT - 2)"
                ],
                [
                    "10",
                    "",
                    "Currently not being used. Does nothing."
                ],
                [
                    "11",
                    "$!#op stat#!$",
                    "Player Percent Operator. This will only apply for stats on players and monsters. Gets the value of $!#op stat#!$ and multiplies it by a percentage increase equal to this stat's value:<br>[$!#op stat#!$] += [$!#op stat#!$] * value / 100"
                ],
                [
                    "12",
                    "",
                    ""
                ],
                [
                    "13",
                    "$!#op stat#!$",
                    "Item Percent Operator. This will only apply for stats on items. Gets the value of $!#op stat#!$ and multiplies it by a percentage increase equal to this stat's value:<br>[$!#op stat#!$] += [$!#op stat#!$] * value / 100"
                ]
            ]
        },
        {
            "name": "op param",
            "description": "Used as a possible parameter value for the $!#op!$ function. For operators 2 to 5, the calculated value is shifted right by this many bits (divided by 2 to the power of this value).",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "op base",
            "description": "Used as a possible parameter value for the $!#op!$ function. This is the stat whose value scales operators 2 to 5 (for example the character's level). Its value is shifted right by its own $!#ValShift!$ before use. Operators 2 to 5 do nothing if this is empty. Whenever this stat changes, the game recalculates every stat that uses it as an op base.",
            "type": {
                "type": "reference",
                "dataLength": 47,
                "memSize": 16,
                "file": "ItemStatCost",
                "field": "Stat"
            }
        },
        {
            "name": "op stat#",
            "altNames": [
                "op stat1",
                "op stat2",
                "op stat3"
            ],
            "description": "Used as a possible parameter value for the $!#op!$ function. These are the stats that are modified by this stat's operator (op stat1 to op stat3). The columns are read in order and the first empty column ends the list. Each target stat can receive at most 16 operators from other stats.",
            "type": {
                "type": "reference",
                "dataLength": 47,
                "memSize": 16,
                "file": "ItemStatCost",
                "field": "Stat"
            }
        },
        {
            "name": "direct",
            "description": "Boolean Field. If equals 1, then when the stat is granted by a skill's state (aura) stats, the value is added directly to the unit's own current value of the stat instead of being stored in the state's stat list, and the result is capped at the unit's value of the $!#maxstat!$ stat. This is how stats like life or mana are restored by such skills. If equals 0, then the stat is placed in the state's stat list normally.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "maxstat",
            "description": "Controls which stat is associated with this stat to be treated as the maximum version of this stat. This means that 2 stats are essentially linked so that there can be a current version of the stat and a maximum version to control the cap of stat's value. This is used for Life, Mana, Stamina, and Durability. This field relies on the $!#direct!$ field to be enabled unless it is being used for the healing potion item spell.",
            "type": {
                "type": "reference",
                "dataLength": 47,
                "memSize": 16,
                "file": "ItemStatCost",
                "field": "Stat"
            }
        },
        {
            "name": "damagerelated",
            "description": "Boolean Field. If equals 1, then this stat will be exclusive to the item and will not add to the unit: when the unit's total for this stat is calculated, the stat lists of items that are kept separate (such as weapons when dual wielding) are skipped. If equals 0, then ignore this, and the stat will always add to the unit. This is typically used for weapons and is important when dual wielding weapons so that when a unit attacks, then one weapon's stats do not stack with another weapon's stats.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "itemevent#",
            "altNames": [
                "itemevent1",
                "itemevent2"
            ],
            "description": "Uses an event that will activate the specified function defined by $!#itemeventfunc#!$. This points to the ID of an event defined in the events.txt file. There are 2 event columns. The events are registered when the stat's value becomes non-zero and removed when it becomes 0; this happens in the stat change callback, so $!#fCallback!$ must be enabled for the events to work.",
            "type": {
                "type": "reference",
                "dataLength": 47,
                "memSize": 16,
                "file": "events",
                "field": "event"
            },
            "appendField": {
                "file": "events",
                "field": "event"
            }
        },
        {
            "name": "itemeventfunc#",
            "altNames": [
                "itemeventfunc1",
                "itemeventfunc2"
            ],
            "description": "Specifies the functiion to use after the related item event occurred. Functions are defined by a numeric ID code and correspond to $!enums#Server Event Functions!$. This is only applied based on the $!#itemevent#!$ field definition.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 16
            },
            "appendField": {
                "file": "enums",
                "field": "Server Event Functions"
            },
            "d2rExcel": {
                "validation": {
                    "type": "foreign",
                    "foreignFile": "enums",
                    "foreignField": "Server Event Functions"
                }
            }
        },
        {
            "name": "descpriority",
            "description": "Controls how this stat is sorted in item tooltips. This field is compared to the same field on other stats to determine how to order the stats. The higher the value means that the stat will be sorted higher than other stats. Only stats with a $!#descfunc!$ value are sorted. If more than 1 stat has the same $!#descpriority!$ value, then their relative order is not guaranteed.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 16
            }
        },
        {
            "name": "descfunc",
            "description": "In the table fix replace '28: formats with value (capped to 3 if the skill belongs to the viewer's class) and skill name.' with '28: formats with value and skill name.' and replace 'descval 0: nothing is shown' (functions 1/6/12) with 'descval 0: the value and descstr are not shown (function 6 still appends descstr2)'. Rest unchanged.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            },
            "d2rExcel": {
                "validation": {
                    "type": "table",
                    "tableModelColumn": 0,
                    "tableViewColumn": 0,
                    "tableStartRow": 1
                }
            },
            "table": [
                [
                    "Code",
                    "Parameters",
                    "Description"
                ],
                [
                    "0",
                    "",
                    "No display. Do nothing"
                ],
                [
                    "1",
                    "$!#descval!$<br>$!#descstrpos!$<br>$!#descstrneg!$",
                    "Plus or Minus<br>If value > 0, \"+[value] [descstr]\"<br>If value < 0, \"-[value] [descstr]\""
                ],
                [
                    "2",
                    "$!#descval!$<br>$!#descstrpos!$<br>$!#descstrneg!$",
                    "Percent<br>\"[value]% [descstr]\""
                ],
                [
                    "3",
                    "$!#descval!$<br>$!#descstrpos!$<br>$!#descstrneg!$",
                    "String<br>\"[value] [descstr]\""
                ],
                [
                    "4",
                    "$!#descval!$<br>$!#descstrpos!$<br>$!#descstrneg!$",
                    "Plus Percent<br>\"+[value]% [descstr]\""
                ],
                [
                    "5",
                    "$!#descval!$<br>$!#descstrpos!$<br>$!#descstrneg!$",
                    "Percent 128<br>The \"descstr\" string is used as a format string and filled with [value * 100 / 128] ($!#descval!$ is ignored)"
                ],
                [
                    "6",
                    "$!#descval!$<br>$!#descstrpos!$<br>$!#descstrneg!$<br>$!#descstr2!$",
                    "Plus or Minus Per Level<br>If value > 0, \"+[value] [descstr] [descstr2]\"<br>If value < 0, \"-[value] [descstr] [descstr2]\""
                ],
                [
                    "7",
                    "$!#descval!$<br>$!#descstrpos!$<br>$!#descstrneg!$<br>$!#descstr2!$",
                    "Percent Per Level<br>\"[value]% [descstr] [descstr2]\""
                ],
                [
                    "8",
                    "$!#descval!$<br>$!#descstrpos!$<br>$!#descstrneg!$<br>$!#descstr2!$",
                    "Plus Percent Per Level<br>\"+[value]% [descstr] [descstr2]\""
                ],
                [
                    "9",
                    "$!#descval!$<br>$!#descstrpos!$<br>$!#descstrneg!$<br>$!#descstr2!$",
                    "String Per Level<br>\"[value] [descstr] [descstr2]\""
                ],
                [
                    "10",
                    "$!#descval!$<br>$!#descstrpos!$<br>$!#descstrneg!$<br>$!#descstr2!$",
                    "Percent 128 Per Level<br>The \"descstr\" string is used as a format string and filled with [value * 100 / 128] ($!#descval!$ is ignored), followed by $!#descstr2!$"
                ],
                [
                    "11",
                    "",
                    "Repair<br>Uses the string \"ModStre9t\" and inserts the value into this string"
                ],
                [
                    "12",
                    "$!#descval!$<br>$!#descstrpos!$<br>$!#descstrneg!$",
                    "Plus Sub One<br>Same as function 1, except that if value equals 1, then only \"[descstr]\" is shown (without the number)"
                ],
                [
                    "13",
                    "",
                    "Add Class Skill<br>Uses the $!charstats#StrAllSkills!$"
                ],
                [
                    "14",
                    "",
                    "Add Tab Skill<br>Uses $!charstats#StrSkillTab#!$ based on related tab being modified"
                ],
                [
                    "15",
                    "$!#descstrpos!$",
                    "Proc Skill<br>Gets the skill name, skill level, and chance percent to insert into the $!#descstrpos!$ string"
                ],
                [
                    "16",
                    "$!#descstrpos!$<br>$!#descstrneg!$",
                    "Aura<br>Gets the skill name, and uses the stat's value for the skill level and inserts these values into the designated \"descstr\" string"
                ],
                [
                    "17",
                    "$!#descstrpos!$<br>$!#descstrneg!$",
                    "Plus Minus By Time<br>Gets the proper value based on the time of day and inserts this value into the \"descstr\" string<br>Uses the following strings for the second part of the description, depending on the time selected: \"ModStre9d\", \"ModStre9e\", \"ModStre9f\", \"ModStre9g\""
                ],
                [
                    "18",
                    "$!#descstrpos!$<br>$!#descstrneg!$",
                    "(Same as function 17)"
                ],
                [
                    "19",
                    "$!#descstrpos!$<br>$!#descstrneg!$<br>$!#descstr2!$",
                    "Sprintf Num<br>Uses the Sprintf string function with the designated \"descstr\" string and adds $!#descstr2!$ if that value is not empty"
                ],
                [
                    "20",
                    "$!#descval!$<br>$!#descstrpos!$<br>$!#descstrneg!$",
                    "Minus Percent<br>\"[value * -1]% [descstr]\""
                ],
                [
                    "21",
                    "$!#descstrpos!$<br>$!#descstrneg!$<br>$!#descstr2!$",
                    "Minus Percent Per Level<br>\"[value * -1]% [descstr] [descstr2]\"<br>If $!#descstr2!$ is empty, then default to using the \"increaseswithplaylevelX\" string"
                ],
                [
                    "22",
                    "$!#descstrpos!$<br>$!#descstrneg!$",
                    "Versus Monster Percent<br>Uses $!MonType#strplur!$ based on the monster type selected, and inserts this value into the designated \"descstr\" string"
                ],
                [
                    "23",
                    "$!#descstrpos!$<br>$!#descstrneg!$",
                    "Reanimate<br>Obtains the related $!monstats#NameStr!$ string and inserts this string into the designated \"descstr\" string"
                ],
                [
                    "24",
                    "$!#descstrpos!$<br>$!#descstrneg!$",
                    "Charges<br>Obtains the skill, skill level, max charges, and current charges and inserts these values into the designated \"descstr\" string"
                ],
                [
                    "25",
                    "$!#descval!$<br>$!#descstrpos!$<br>$!#descstrneg!$",
                    "Minus<br>If desval equals 1, then use \"+[value * -1] [descstr]\"<br>If desval equals 2, then use \"[descstr] +[value * -1]\""
                ],
                [
                    "26",
                    "$!#descval!$<br>$!#descstrpos!$<br>$!#descstrneg!$<br>$!#descstr2!$",
                    "Minus Per Level<br>(Same as function 25)"
                ],
                [
                    "27",
                    "$!#descstrpos!$<br>$!#descstrneg!$",
                    "Single Skill<br>Obtains the $!skilldesc#str name!$ and the $!charstats#StrClassOnly!$<br>Uses the stat value as the skill level<br>Combines these values into the designated \"descstr\" string"
                ],
                [
                    "28",
                    "$!#descstrpos!$<br>$!#descstrneg!$",
                    "Non Class Skill<br>Obtains the $!skilldesc#str name!$<br>Uses the stat value as the skill level<br>Combines these values into the designated \"descstr\" string"
                ],
                [
                    "29",
                    "$!#descstrpos!$<br>$!#descstrneg!$<br>$!#descstr2!$",
                    "Sprintf num positive<br>Same as function 19, except the it uses the absolute value of [value]"
                ],
                [
                    "30",
                    "",
                    "Single Skill Random"
                ],
                [
                    "31",
                    "",
                    "Non Class Skill"
                ]
            ]
        },
        {
            "name": "descval",
            "description": "Used as a possible parameter value for the $!#descfunc!$ function. This controls the how the value of the stat is displayed. It is only used by description functions 1 to 4, 6 to 9, 12, 20, 21, 25 and 26.",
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
                    "Do not show the value of the stat (for description functions 1, 12, 25 and 26, nothing is shown at all; function 6 still shows its descstr2)"
                ],
                [
                    "1",
                    "Start",
                    "Shows the value of the stat at the start of its description"
                ],
                [
                    "2",
                    "End",
                    "Shows the value of the stat at the end of its description"
                ]
            ]
        },
        {
            "name": "descstrpos",
            "description": "Used as a possible parameter value for the $!#descfunc!$ function. This uses a string to display the item stat in a tooltip when its value is positive.",
            "type": {
                "type": "string",
                "dataLength": 255,
                "memSize": 16
            }
        },
        {
            "name": "descstrneg",
            "description": "Used as a possible parameter value for the $!#descfunc!$ function. This uses a string to display the item stat in a tooltip when its value is negative.",
            "type": {
                "type": "string",
                "dataLength": 255,
                "memSize": 16
            }
        },
        {
            "name": "descstr2",
            "description": "Used as a possible parameter value for the $!#descfunc!$ function. This uses a string to append to an item stat's string in a tooltip. It is used by functions 6 to 10, 19, 21 and 29. For functions 6 to 10 and 21, if this is empty a default string (based on character level) is appended instead.",
            "type": {
                "type": "string",
                "dataLength": 255,
                "memSize": 16
            }
        },
        {
            "name": "dgrp",
            "description": "Assigns the stat to a group ID value. If every stat with a matching $!#dgrp!$ value has the same displayed value on the item, then instead of displaying each stat individually, a single group description is shown (see $!#dgrpfunc!$ field). If the values differ, each stat is displayed individually. 0 means no group.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 16
            }
        },
        {
            "name": "dgrpfunc",
            "description": "Controls how the shared group of stats is displayed in tooltips. Uses an ID value to select a description function to format the string value. This function IDs are exactly the same as the $!#descfunc!$ field, see that description for more details.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "dgrpval",
            "description": "Used as a possible parameter value for the $!#dgrpfunc!$ function. This controls the how the value of the stat is displayed. (Functions the same as the $!#descval!$ field)",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "dgrpstrpos",
            "description": "Used as a possible parameter value for the $!#dgrpfunc!$ function. This uses a string to display the item stat in a tooltip when its value is positive.",
            "type": {
                "type": "string",
                "dataLength": 255,
                "memSize": 16
            }
        },
        {
            "name": "dgrpstrneg",
            "description": "Used as a possible parameter value for the $!#dgrpfunc!$ function. This uses a string to display the item stat in a tooltip when its value is negative.",
            "type": {
                "type": "string",
                "dataLength": 255,
                "memSize": 16
            }
        },
        {
            "name": "dgrpstr2",
            "description": "Used as a possible parameter value for the $!#dgrpfunc!$ function. This uses a string to append to an item stat's string in a tooltip.",
            "type": {
                "type": "string",
                "dataLength": 255,
                "memSize": 16
            }
        },
        {
            "name": "stuff",
            "description": "Used as a bit shift value for handling the conversion of skill IDs and skill levels to bit values for the stat. Controls the numeric range of possible skill IDs and skill levels for charge based items (skill = parameter >> stuff, level = parameter & (2^stuff - 1)). This value cannot be less than or equal to 0, or greater than 8, otherwise it will default to 6. This is a universally applied value that is only read from the first row of the data file; it is ignored in all other rows.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "advdisplay",
            "description": "Controls how the stat appears in the Advanced Stats UI",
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
                    "Name"
                ],
                [
                    "0",
                    "None",
                    "The stat will never appear on the Advanced Stats UI"
                ],
                [
                    "1",
                    "Always",
                    "The stat will always show on the Advanced Stats UI"
                ],
                [
                    "2",
                    "Non-zero",
                    "The stat will only show on the Advanced Stats UI if the value is not 0 (negative values are shown too)"
                ]
            ]
        }
    ]
}
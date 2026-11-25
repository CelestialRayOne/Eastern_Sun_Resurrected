// To let users open the HTML files directly without a local server, we need to eliminate any CORS requests like "fetch".
// Workaround is to place json into .js files and then load them via html script tags.
// https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS/Errors/CORSRequestNotHttp
files["skilldesc"] = {
    "title": "skilldesc.txt",
    "referenceFiles": [
        "ElemTypes"
    ],
    "d2rExcel": {
        "freezeColumns": 1
    },
    "overview": "This file controls a skill's tooltip description and how it is displayed on the Skill Tree, the skill select list, the Character Screen and item 'chance to cast' properties. Each row is linked from $!skills#skilldesc!$. The file can contain at most 32767 rows. Note that $!#SkillPage!$ also has a gameplay effect: it decides which skill-tab item bonus applies to the skill. Any column field name starting with \"*\" is considered a comment field and is not used by the game.",
    "fields": [
        {
            "name": "skilldesc",
            "description": "The name of the skill description, as a reference for associated Data files",
            "type": {
                "type": "text",
                "dataLength": 47,
                "memSize": 16
            }
        },
        {
            "name": "SkillPage",
            "description": "Determines which page on the Skill Tree shows the skill (1 to 3; 0 or any other value means it is not shown on any page). For class skills it also selects which '+ to [tab] skills' bonus (the item_addskill_tab stat from $!ItemStatCost!$, stat parameter = class index x 8 + SkillPage - 1) adds to the skill's level, so a skill with SkillPage 0 never gets a skill-tab bonus.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            },
            "table": [
                [
                    "Code",
                    "Description"
                ],
                [
                    "0",
                    "Do not display on any skill tree page (the skill also gets no skill tab item bonus)"
                ],
                [
                    "1",
                    "Skill Tree Page 1"
                ],
                [
                    "2",
                    "Skill Tree Page 2"
                ],
                [
                    "3",
                    "Skill Tree Page 3"
                ]
            ]
        },
        {
            "name": "SkillRow",
            "description": "Determines which row of the Skill Tree page shows the skill (1 to 6, top to bottom). The value is clamped: 0 or less is shown in row 1, and 6 or more in row 6. Whether the skill is shown at all depends only on $!#SkillPage!$.",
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
                    "Description"
                ],
                [
                    "0",
                    "Treated as Row 1"
                ],
                [
                    "1",
                    "Row 1"
                ],
                [
                    "2",
                    "Row 2"
                ],
                [
                    "3",
                    "Row 3"
                ],
                [
                    "4",
                    "Row 4"
                ],
                [
                    "5",
                    "Row 5"
                ],
                [
                    "6",
                    "Row 6"
                ]
            ]
        },
        {
            "name": "SkillColumn",
            "description": "Determines which column of the Skill Tree page shows the skill (1 = Left, 2 = Middle, 3 = Right). The value is clamped: 0 or less is shown in the left column, and 3 or more in the right column.",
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
                    "Description"
                ],
                [
                    "0",
                    "Treated as Left (1)"
                ],
                [
                    "1",
                    "Left"
                ],
                [
                    "2",
                    "Middle"
                ],
                [
                    "3",
                    "Right"
                ]
            ]
        },
        {
            "name": "ListRow",
            "description": "Determines which group the skill is listed in on the skill select UI. Uses a signed value: 0 = common skills group; 1 to 3 = the class tree groups (used only when the skill's $!skills#charclass!$ matches the player's class; a skill of another class with ListRow 1 to 3 goes into a separate 'other class' group); any other value (for example -1 or 4) means the skill is not listed. Item-granted skills with charges/quantity are grouped separately no matter what this value is.",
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
                    "Description"
                ],
                [
                    "-1",
                    "None"
                ],
                [
                    "0",
                    "Common Skill"
                ],
                [
                    "1",
                    "Tree 1"
                ],
                [
                    "2",
                    "Tree 2"
                ],
                [
                    "3",
                    "Tree 3"
                ],
                [
                    "4",
                    "None"
                ]
            ]
        },
        {
            "name": "IconCel",
            "description": "Determines the icon asset for displaying the skill. This requires an ID value (0 to 255) based on the skillicon files. Class specific skills use their designated class skillicon files (controlled by the $!skills#charclass!$), and non-class skills use the global skillicon file. This will use the value as the standard icon to display, and the next value (value + 1) as the button pressed icon display.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "HireableIconCel",
            "description": "Determines the icon asset for displaying the skill on a hireable (mercenary). This requires an ID value (0 to 255) based on the hireable skillicon files.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "str name",
            "description": "Uses a string to display as the skill name",
            "type": {
                "type": "string",
                "dataLength": 255,
                "memSize": 16
            }
        },
        {
            "name": "str short",
            "description": "Uses a string to display as the skill description in shortcuts or when selecting a skill",
            "type": {
                "type": "string",
                "dataLength": 255,
                "memSize": 16
            }
        },
        {
            "name": "str long",
            "description": "Uses a string to display as the skill description on the Skill Tree",
            "type": {
                "type": "string",
                "dataLength": 255,
                "memSize": 16
            }
        },
        {
            "name": "str alt",
            "description": "Uses a string to display the skill name on the Character Screen when the skill is selected. The text is cut to 47 characters.",
            "type": {
                "type": "string",
                "dataLength": 255,
                "memSize": 16
            }
        },
        {
            "name": "descdam",
            "description": "Use a function to calculate a skill's damage and determine how to display it on the Character Screen. These functions sometimes require certain skill fields, especially the damage related fields. Valid values are 1 to 28; 0 or any other value shows no damage.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 16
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
                    "0",
                    "",
                    "null"
                ],
                [
                    "1",
                    "$!#ddam calc1!$<br>$!#ddam calc2!$",
                    "Calculates the basic Attack damage (Uses function 7)<br>$!#ddam calc1!$ is used as a percent bonus<br>$!#ddam calc2!$ is used as a flat number bonus"
                ],
                [
                    "2",
                    "",
                    "Calculates the character's kick damage"
                ],
                [
                    "3",
                    "",
                    "Calculates the character's throwing weapon damage"
                ],
                [
                    "4",
                    "",
                    "Calculates the character's left throwing weapon damage"
                ],
                [
                    "5",
                    "",
                    "Calculates damage using the equipped weapon damage and the linked skill's physical and elemental damage"
                ],
                [
                    "6",
                    "",
                    "Similar to function 5<br>Calculates the damage of the skill but with carry-over of elemental damage from the source, such as a missile direct hit and then a missile explosion"
                ],
                [
                    "7",
                    "$!#ddam calc1!$<br>$!#ddam calc2!$",
                    "Calculates the damage of a skill, including damage bonuses<br>$!#ddam calc1!$ is used as a percent bonus<br>$!#ddam calc2!$ is used as a flat number bonus"
                ],
                [
                    "8",
                    "$!#ddam calc1!$<br>$!#ddam calc2!$",
                    "Calculates the elemental damage of a skill as a periodic damage (every 25 frames = 1 second)<br>$!#ddam calc1!$ is used as a multiplier of the damage (If equals 0 then default to 1)<br>$!#ddam calc2!$ is used as a divisor of the damage (If equals 0 then default to 1)"
                ],
                [
                    "9",
                    "",
                    "Calculates the elemental damage of a skill as a periodic damage (every 25 frames = 1 second)<br>The damage is always multiplied by 3"
                ],
                [
                    "10",
                    "",
                    "Calculates damage based on the shield equipped and the damage provided by the skill Holy Shield.<br>Also adds a damage percent bonus based on the linked skill's Param3 & Param4 values, plus the stat bonuses from Strength and Dexterity "
                ],
                [
                    "11",
                    "",
                    "Calculates damage by obtaining the current weapon damage, and then adds the following:<br>Fire percent damage based on the linked skill's Calc1 field<br>Cold percent damage based on the linked skill's Calc2 field<br>Lightning percent damage based on the linked skill's Calc3 field"
                ],
                [
                    "12",
                    "",
                    "Calculates a skill's damage based on the status of the Concentration Aura state<br>If the game is in Expansion, then use the linked skill's Calc1 field to define the bonus damage when using Concentration<br>If the game is in Classic, then use the Concentration skill's damage percent increase to define the bonus damage when using Concentration"
                ],
                [
                    "13",
                    "",
                    "Calculates throwing damage, where it adds a damage percent bonus defined by the linked skill's Calc1 field"
                ],
                [
                    "14",
                    "",
                    "Calculates the damage of a skill, and uses the linked skill's Param5 field as an overall damage percent penalty"
                ],
                [
                    "15",
                    "",
                    "Calculates the total damage by adding a damage percent bonus from the linked skill's Param1 & Param2 linear increase calculation, the progressive increase from charges from the linked skill, and the boot damage"
                ],
                [
                    "16",
                    "",
                    "Calculates the total damage by adding a damage percent bonus from the linked skill's Calc1 value, the progressive increase from charges from the linked skill, and the boot damage"
                ],
                [
                    "17",
                    "$!#ddam calc1!$<br>$!#ddam calc2!$",
                    "Calculates the damage of a skill and displays the physical damage and the elemental damage separately<br>$!#ddam calc1!$ is used as a percent bonus<br>$!#ddam calc2!$ is used as a flat number bonus"
                ],
                [
                    "18",
                    "$!#ddam calc1!$<br>$!#ddam calc2!$",
                    "Calculates the damage of a skill, including damage bonuses (Uses function 7)<br>$!#ddam calc1!$ is used as a percent bonus<br>$!#ddam calc2!$ is used as a flat number bonus"
                ],
                [
                    "19",
                    "$!#ddam calc1!$<br>$!#ddam calc2!$",
                    "Calculates the damage of a dual wielding attack. If not dual wielding, then it calculates a normal attack damage<br>$!#ddam calc1!$ is used as a percent bonus<br>$!#ddam calc2!$ is used as a flat number bonus"
                ],
                [
                    "20",
                    "$!#ddam calc1!$<br>$!#ddam calc2!$",
                    "Same as function 19, but does not add elemental damage"
                ],
                [
                    "21",
                    "",
                    "Calculates the throwing weapon damage with the linked skill's elemental damage added"
                ],
                [
                    "22",
                    "",
                    "Calculates the throwing weapon damage for dual wielding throwing weapons and displays them as two values"
                ],
                [
                    "23",
                    "",
                    "Calculates the damage of a skill and displays the physical damage and elemental damage separately<br>(Similar to function 17)"
                ],
                [
                    "24",
                    "",
                    "Calculates damage using the equipped weapon damage and the linked skill's physical and elemental damage<br>(Similar to function 5)"
                ],
                [
                    "25",
                    "$!#ddam calc1!$<br>$!#ddam calc2!$",
                    "Same as function 5 with a percentage multiplier to min and max."
                ],
                [
                    "26",
                    "$!#ddam calc1!$<br>$!#ddam calc2!$",
                    "Calculates weapon damage and skill damage as two values."
                ],
                [
                    "27",
                    "$!#descmissile1!$<br>$!#ddam calc1!$<br>$!#ddam calc2!$",
                    "Calculates skill and missile Damage over Time (DoT) damage. Calculate the skill's elemental damage. Calculate $!#descmissile1!$ elemental damage, using $!#ddam calc1!$ as a multiplier and $!#ddam calc2!$ as a divisor."
                ],
                [
                    "28",
                    "$!#ddam calc1!$",
                    "Combine the skill's physical damage and elemental damage with the character's damage. Multiply the final result by $!#ddam calc1!$."
                ]
            ]
        },
        {
            "name": "ddam calc#",
            "altNames": [
                "ddam calc1",
                "ddam calc2"
            ],
            "description": "Integer calc value used as a possible parameter for the $!#descdam!$ function",
            "type": {
                "type": "parse",
                "dataLength": 255,
                "memSize": 0,
                "description": "Skill scope BBE. See <a href=\"../docs/bbe-calc.html\" target=\"_blank\" class=\"reference-link\">BBE/Calc Fields</a>"
            }
        },
        {
            "name": "p#dmelem",
            "altNames": [
                "p1dmelem",
                "p2dmelem",
                "p3dmelem"
            ],
            "description": "Used for skills that have charge-ups to display the damage on the Character Screen, controls the elemental type for that charge",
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
        },
        {
            "name": "p#dmmin",
            "altNames": [
                "p1dmmin",
                "p2dmmin",
                "p3dmmin"
            ],
            "description": "Used for skills that have charge-ups to display the damage on the Character Screen, controls the minimum damage for that charge",
            "type": {
                "type": "parse",
                "dataLength": 255,
                "memSize": 0,
                "description": "Skill scope BBE. See <a href=\"../docs/bbe-calc.html\" target=\"_blank\" class=\"reference-link\">BBE/Calc Fields</a>"
            }
        },
        {
            "name": "p#dmmax",
            "altNames": [
                "p1dmmax",
                "p2dmmax",
                "p3dmmax"
            ],
            "description": "Used for skills that have charge-ups to display the damage on the Character Screen, controls the maximum damage for that charge",
            "type": {
                "type": "parse",
                "dataLength": 255,
                "memSize": 0,
                "description": "Skill scope BBE. See <a href=\"../docs/bbe-calc.html\" target=\"_blank\" class=\"reference-link\">BBE/Calc Fields</a>"
            }
        },
        {
            "name": "descatt",
            "description": "Used to display the overall Attack Rating of the skill in the Character Screen",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 16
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
                    "Description"
                ],
                [
                    "0",
                    "null"
                ],
                [
                    "1",
                    "Displays the overall Attack Rating the character's primary weapon"
                ],
                [
                    "2",
                    "If the character can dual wield two weapons, then display the overall Attack Rating for each weapon"
                ],
                [
                    "3",
                    "Displays the overall Attack Rating for throwing the right-hand weapon"
                ],
                [
                    "4",
                    "Displays the overall Attack Rating for throwing the left-hand weapon"
                ],
                [
                    "5",
                    "Displays the overall Attack Rating for a skill marked with the \"finishing\" flag"
                ]
            ]
        },
        {
            "name": "descmissile#",
            "altNames": [
                "descmissile1",
                "descmissile2",
                "descmissile3"
            ],
            "description": "Links a missile to be used as a reference value for calculations. $!#descmissile1!$ is used by several $!#descline#!$ functions (22, 23, 28, 29, 30, 50). All three are read by the skill-scope BBE codes for missile values (skillcalc m1en/m1ex/m1el, m2.., m3.., m1rn-m3rn, m1eo/m1ey.., m1nm/m1xm..), where the 1/2/3 in the code selects descmissile1/2/3.",
            "type": {
                "type": "reference",
                "dataLength": 47,
                "memSize": 16,
                "file": "Missiles",
                "field": "Missile"
            }
        },
        {
            "name": "descline#",
            "altNames": [
                "descline1",
                "descline2",
                "descline3",
                "descline4",
                "descline5",
                "descline6"
            ],
            "description": "Uses an ID value to select a description function to format the string value. There are 6 lines (descline1 to descline6). In the skill tooltip, the lines are shown twice: once for the current skill level (only if the skill has at least 1 point) and once for the next level (hidden when the skill is at its maximum level). Uses the same function codes as $!#dsc2line#!$ and $!#dsc3line#!$. Valid values are 1 to 79; 0 or any higher value displays nothing. The table lists every description function in the game code. In the descriptions, [ta]/[tb] mean $!#desctexta#!$/$!#desctextb#!$ and [ca]/[cb] mean $!#desccalca#!$/$!#desccalcb#!$, all evaluated at the line's skill level. Values of 0 or above 79 print nothing.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            },
            "table": [
                [
                    "0",
                    "",
                    "None"
                ],
                [
                    "1",
                    "",
                    "Mana cost line: [ta] followed by the mana cost computed from skills mana/lvlmana/manashift/minmana for the level (one decimal place when fractional; if [ca] > 10 it is used as the decimal scale)."
                ],
                [
                    "2",
                    "",
                    "[ta] +N [tb] (N=[ca])."
                ],
                [
                    "3",
                    "",
                    "[ta] N [tb]."
                ],
                [
                    "4",
                    "",
                    "[ta] +N."
                ],
                [
                    "5",
                    "",
                    "[ta] N."
                ],
                [
                    "6",
                    "",
                    "+N [ta]."
                ],
                [
                    "7",
                    "",
                    "N [ta]."
                ],
                [
                    "8",
                    "",
                    "Appends [ta] and [tb] verbatim, then an Attack Rating bonus line computed from the linked skill's ToHit/LevToHit/ToHitCalc."
                ],
                [
                    "9",
                    "",
                    "Appends [ta] and [tb], then a physical damage line: skill min/max physical damage increased by [ca] percent plus [cb] flat."
                ],
                [
                    "10",
                    "",
                    "Appends [ta] and [tb], then the skill's elemental damage (min-max) with an element label chosen from skills EType."
                ],
                [
                    "11",
                    "",
                    "Appends [ta] and [tb], then the elemental duration in seconds (ELen) if skills EType is cold or poison."
                ],
                [
                    "12",
                    "",
                    "Appends [tb], then [ta] N seconds, where N = [ca] frames / 25 (one decimal place)."
                ],
                [
                    "13",
                    "$!#desctexta#!$<br>$!#desccalca#!$<br>$!#desccalcb#!$",
                    "Calculates the Life value of the monster referenced from the $!skills#summon!$ field in the linked skill. Also multiplies this value with [$!#desccalca#!$] as a Life Percent bonus or adds to this value with [$!#desccalcb#!$] as a Life Add bonus.<br><br>Inserts this calculated Life value into [$!#desctexta#!$] and output that string"
                ],
                [
                    "14",
                    "",
                    "Appends [ta] and [tb], then a duration line (ELen in seconds) and the elemental damage dealt over that duration (EMin/EMax x ELen / 256) with the element label."
                ],
                [
                    "15",
                    "",
                    "[ta]: [tb] (both strings required)."
                ],
                [
                    "16",
                    "",
                    "label + [ca]-[cb] seconds (both are frame counts divided by 25)."
                ],
                [
                    "17",
                    "",
                    "Appends [tb], then [ta] N or N-M ([ca], [cb]) followed by a fixed label."
                ],
                [
                    "18",
                    "",
                    "[ta] printed in the color given by [ca] (same color codes as function 40; [ca] <= 0 keeps the default color)."
                ],
                [
                    "19",
                    "",
                    "Appends [tb], then [ta] followed by a distance in yards: [ca] x 2/3 (one decimal place, minimum 1)."
                ],
                [
                    "20",
                    "",
                    "[ta] +N label [tb]."
                ],
                [
                    "21",
                    "",
                    "[ta] N label [tb]."
                ],
                [
                    "22",
                    "",
                    "Elemental damage (min-max) of descmissile1 with an element label chosen from that missile's elemental type."
                ],
                [
                    "23",
                    "",
                    "[ta] followed by descmissile1's Range (missile lifetime calc, in frames) converted to seconds."
                ],
                [
                    "24",
                    "",
                    "Appends [tb], then the skill's elemental damage using [ta] as the label."
                ],
                [
                    "25",
                    "",
                    "[ta] with [tb] appended, printed in the color given by [ca]."
                ],
                [
                    "26",
                    "",
                    "Appends [ta] and [tb], then elemental damage x 25 / 256 (per-second display) with the element label."
                ],
                [
                    "27",
                    "",
                    "Appends [ta] and [tb], then elemental damage x 75 / 256 with a fixed label."
                ],
                [
                    "28",
                    "",
                    "Fixed label + descmissile1's Param1 shown in yards."
                ],
                [
                    "29",
                    "",
                    "[ta] + descmissile1's Range calc (evaluated at level - 1) x 2/3 + a fixed label."
                ],
                [
                    "30",
                    "",
                    "[ta] + descmissile1's Range calc evaluated for its SubMissile1, converted to seconds (prints nothing if SubMissile1 is not set)."
                ],
                [
                    "31",
                    "$!#desctexta#!$<br>$!#desctextb#!$<br>$!#desccalca#!$<br>$!#desccalcb#!$",
                    "Performs the calculation using the $!difficultylevels#AiCurseDivisor!$ based on the current game's difficulty mode: [$!#desccalca#!$] / [$!difficultylevels#AiCurseDivisor!$] / [$!#desccalcb#!$]<br><br>If this value is equals to 1, then insert the calculated value into [$!#desctexta#!$] and output that string<br>If this value is greater than or less than 1, then insert the calculated value into [$!#desctextb#!$] and output that string"
                ],
                [
                    "32",
                    "",
                    "Appends [ta], then [tb] +N label."
                ],
                [
                    "33",
                    "",
                    "Only for skill level 2 and above: [ta][tb]."
                ],
                [
                    "34",
                    "$!#desctexta#!$",
                    "Calculates the Damage value of the monster referenced from the $!skills#summon!$ field in the linked skill. Then this function inserts that value into [$!#desctexta#!$] and outputs that string"
                ],
                [
                    "35",
                    "",
                    "[ta]: [ca]-[cb]."
                ],
                [
                    "36",
                    "$!#desctexta#!$<br>$!#desctextb#!$<br>$!#desccalca#!$<br>$!#desccalcb#!$",
                    "Performs the calculation of a value: [$!#desccalca#!$] / [$!#desccalcb#!$]<br><br>If this value is equals to 1, then insert the value into [$!#desctexta#!$] and output that string<br>If this value is greater than or less than 1, then insert the value into [$!#desctextb#!$] and output that string"
                ],
                [
                    "37",
                    "",
                    "[ta] + [ca] / 3 shown in yards (one decimal place, minimum 1)."
                ],
                [
                    "38",
                    "",
                    "[ta] N-M [tb] ([ca]-[cb]; shown as '[ta] N [tb]' when equal)."
                ],
                [
                    "39",
                    "",
                    "Summoned monster damage with only the damage-percent bonus applied, printed with a fixed damage label."
                ],
                [
                    "40",
                    "$!#desctexta#!$<br>$!#desctextb#!$<br>$!#desccalca#!$",
                    "Use [$!#desccalca#!$] as a code to change the color of the string<br><br>0 = White (R=255, G=255, B=255)<br>1 = Red (R=255, G=77, B=77)<br>2 = Green (R=0, G=255, B=0)<br>3 = Blue (R=105, G=105, B=255)<br>4 = Light Gold (R=199, G=179, B=119)<br>5 = Grey (R=105, G=105, B=105)<br>6 = Black (R=0, G=0, B=0)<br>7 = Dark Gold (R=208, G=194, B=125)<br>8 = Orange (R=255, G=168, B=0)<br>9 = Yellow (R=255, G=255, B=100)<br>10 = Dark Green (R=0, G=128, B=0)<br>11 = Purple (R=174, G=0, B=255)<br>12 = Medium Green (R=0, G=200, B=0)<br><br>Inserts [$!#desctextb#!$] into [$!#desctexta#!$] and outputs that string"
                ],
                [
                    "41",
                    "",
                    "Summoned monster min/max damage plus [ca] (min) and [cb] (max), inserted into [ta]."
                ],
                [
                    "42",
                    "",
                    "[ta]: +[ca].[cb] [tb] (no '+' when [ca] is negative; nothing if both are 0)."
                ],
                [
                    "43",
                    "",
                    "[ta] A.a-B.b [tb], where [ca] and [cb] are 8.8 fixed-point values (value/256, one decimal)."
                ],
                [
                    "44",
                    "",
                    "same with two decimals."
                ],
                [
                    "45",
                    "",
                    "Only for skill level 2 and above: fixed text with the linked skill's Param1 + Param2 x (level - 2)."
                ],
                [
                    "46",
                    "",
                    "Same as 40, but prints nothing when [cb] is 0."
                ],
                [
                    "47",
                    "",
                    "[ta] N or N-M ([ca], [cb])."
                ],
                [
                    "48",
                    "",
                    "Composite line set (elemental duration, elemental damage, physical damage, attack rating) built from the linked skill."
                ],
                [
                    "49",
                    "",
                    "[ta] +N-M using the skill's physical min/max damage."
                ],
                [
                    "50",
                    "",
                    "Elemental damage of descmissile1 with [ta] as the label (or the element's default label)."
                ],
                [
                    "51",
                    "",
                    "[ta] with [ca] inserted (printed even when 0)."
                ],
                [
                    "52",
                    "",
                    "[ta] +N-M [tb] ([ca]-[cb]; '[ta] N [tb]' when equal).\n53, 54, 55,"
                ],
                [
                    "53",
                    "",
                    "Same as function 56: Quantity of the linked skill on the unit (for example scrolls in a tome) inserted into [ta]; followed by an empty line."
                ],
                [
                    "54",
                    "",
                    "Same as function 56: Quantity of the linked skill on the unit (for example scrolls in a tome) inserted into [ta]; followed by an empty line."
                ],
                [
                    "55",
                    "",
                    "Same as function 56: Quantity of the linked skill on the unit (for example scrolls in a tome) inserted into [ta]; followed by an empty line."
                ],
                [
                    "56",
                    "",
                    "Gets the quantity of the item that is connected to the linked skill and inserts this value into the \"scrollbooktext\" string and outputs that string"
                ],
                [
                    "57",
                    "",
                    "[ta] +N seconds ([ca] frames / 25)."
                ],
                [
                    "58",
                    "",
                    "[ta][tb] +N-M ([ca]-[cb]; '[ta] N [tb]' when equal)."
                ],
                [
                    "59",
                    "",
                    "Appends [tb], then [ta] N or N-M ([ca], [cb])."
                ],
                [
                    "60",
                    "",
                    "[ta] +A.a [tb], where [ca] is 8.8 fixed point and [cb] is the decimal scale (default 10)."
                ],
                [
                    "61",
                    "",
                    "same without '+'."
                ],
                [
                    "62",
                    "",
                    "Same as 58 without '+'."
                ],
                [
                    "63",
                    "",
                    "[ta]: +N% [tb]."
                ],
                [
                    "64",
                    "",
                    "[ta]: +[ca] label [cb] [tb] (needs [ca] not 0 and [cb] above 0)."
                ],
                [
                    "65",
                    "",
                    "[ta]: [tb] (both strings required)."
                ],
                [
                    "66",
                    "",
                    "[ta] with [ca] inserted (skipped when [ta] is blank)."
                ],
                [
                    "67",
                    "",
                    "[ta]: +N [tb]."
                ],
                [
                    "68",
                    "",
                    "N[ta][tb] (only when [ca] is not 0)."
                ],
                [
                    "69",
                    "",
                    "[ta]: [tb] N."
                ],
                [
                    "70",
                    "",
                    "Appends [ta], then [tb] +N."
                ],
                [
                    "71",
                    "",
                    "[ta]: then [tb] with [ca] inserted."
                ],
                [
                    "72",
                    "",
                    "+[ca] label [cb] [ta] (needs [ca] not 0 and [cb] above 0)."
                ],
                [
                    "73",
                    "",
                    "same without '+'.\n74-77: as listed."
                ],
                [
                    "74",
                    "$!#desctexta#!$<br>$!#desccalca#!$",
                    "Inserts [$!#desccalca#!$] into [$!#desctexta#!$] and outputs that string"
                ],
                [
                    "75",
                    "$!#desctexta#!$<br>$!#desccalca#!$<br>$!#desccalcb#!$",
                    "Inserts [$!#desccalca#!$] and [$!#desccalcb#!$] into [$!#desctexta#!$] and outputs that string"
                ],
                [
                    "76",
                    "$!#desctexta#!$<br>$!#desctextb#!$<br>$!#desccalca#!$",
                    "Inserts [$!#desctextb#!$] and [$!#desccalca#!$] into [$!#desctexta#!$] and outputs that string"
                ],
                [
                    "77",
                    "$!#desctexta#!$<br>$!#desctextb#!$<br>$!#desccalca#!$<br>$!#desccalcb#!$",
                    "Inserts [$!#desctextb#!$], [$!#desccalca#!$], and [$!#desccalcb#!$] into [$!#desctexta#!$] and outputs that string"
                ],
                [
                    "78",
                    "",
                    "Lists the player's current pets of the linked skill's pettype: for each pet, its MonPet stat lines and [ta] with the pet's name; if there are no pets, prints [tb]. (Uses the MonPet table, which this build gets from the D2RLoader backport.)"
                ],
                [
                    "79",
                    "",
                    "[ta] (with its first %d turned into %d.%d) formatted with [tb], [ca] / [cb] and one decimal place.\nCorrections to the existing rows: 13 = average of the monster's min/max Life (for the current difficulty) + that x [ca]/100 + [cb]."
                ]
            ]
        },
        {
            "name": "desctexta#",
            "altNames": [
                "desctexta1",
                "desctexta2",
                "desctexta3",
                "desctexta4",
                "desctexta5",
                "desctexta6"
            ],
            "description": "String value used as the first possible string parameter for the $!#descline#!$ function",
            "type": {
                "type": "string",
                "dataLength": 255,
                "memSize": 16
            }
        },
        {
            "name": "desctextb#",
            "altNames": [
                "desctextb1",
                "desctextb2",
                "desctextb3",
                "desctextb4",
                "desctextb5",
                "desctextb6"
            ],
            "description": "String value used as the second possible string parameter for the $!#descline#!$ function",
            "type": {
                "type": "string",
                "dataLength": 255,
                "memSize": 16
            }
        },
        {
            "name": "desccalca#",
            "altNames": [
                "desccalca1",
                "desccalca2",
                "desccalca3",
                "desccalca4",
                "desccalca5",
                "desccalca6"
            ],
            "description": "Integer calculation value used as the first possible numeric parameter for the $!#descline#!$ function",
            "type": {
                "type": "parse",
                "dataLength": 255,
                "memSize": 0,
                "description": "Skill scope BBE. See <a href=\"../docs/bbe-calc.html\" target=\"_blank\" class=\"reference-link\">BBE/Calc Fields</a>"
            }
        },
        {
            "name": "desccalcb#",
            "altNames": [
                "desccalcb1",
                "desccalcb2",
                "desccalcb3",
                "desccalcb4",
                "desccalcb5",
                "desccalcb6"
            ],
            "description": "Integer calculation value used as the second possible numeric parameter for the $!#descline#!$ function",
            "type": {
                "type": "parse",
                "dataLength": 255,
                "memSize": 0,
                "description": "Skill scope BBE. See <a href=\"../docs/bbe-calc.html\" target=\"_blank\" class=\"reference-link\">BBE/Calc Fields</a>"
            }
        },
        {
            "name": "dsc2line#",
            "altNames": [
                "dsc2line1",
                "dsc2line2",
                "dsc2line3",
                "dsc2line4",
                "dsc2line5"
            ],
            "description": "Uses an ID value to select a description function to format the string value. There are 5 lines (dsc2line1 to dsc2line5). Displays this text as a pinned line, after the skill description. These lines are always shown, using the current skill level (or level 1 if the skill has no points). (Uses the same function codes as $!#descline#!$)",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "dsc2texta#",
            "altNames": [
                "dsc2texta1",
                "dsc2texta2",
                "dsc2texta3",
                "dsc2texta4",
                "dsc2texta5"
            ],
            "description": "String value used as the first possible string parameter for the $!#dsc2line#!$ function",
            "type": {
                "type": "string",
                "dataLength": 255,
                "memSize": 16
            }
        },
        {
            "name": "dsc2textb#",
            "altNames": [
                "dsc2textb1",
                "dsc2textb2",
                "dsc2textb3",
                "dsc2textb4",
                "dsc2textb5"
            ],
            "description": "String value used as the second possible string parameter for the $!#dsc2line#!$ function",
            "type": {
                "type": "string",
                "dataLength": 255,
                "memSize": 16
            }
        },
        {
            "name": "dsc2calca#",
            "altNames": [
                "dsc2calca1",
                "dsc2calca2",
                "dsc2calca3",
                "dsc2calca4",
                "dsc2calca5"
            ],
            "description": "Integer Calc value used as the first possible numeric parameter for the $!#dsc2line#!$ function",
            "type": {
                "type": "parse",
                "dataLength": 255,
                "memSize": 0,
                "description": "Skill scope BBE. See <a href=\"../docs/bbe-calc.html\" target=\"_blank\" class=\"reference-link\">BBE/Calc Fields</a>"
            }
        },
        {
            "name": "dsc2calcb#",
            "altNames": [
                "dsc2calcb1",
                "dsc2calcb2",
                "dsc2calcb3",
                "dsc2calcb4",
                "dsc2calcb5"
            ],
            "description": "Integer Calc value used as the second possible numeric parameter for the $!#dsc2line#!$ function",
            "type": {
                "type": "parse",
                "dataLength": 255,
                "memSize": 0,
                "description": "Skill scope BBE. See <a href=\"../docs/bbe-calc.html\" target=\"_blank\" class=\"reference-link\">BBE/Calc Fields</a>"
            }
        },
        {
            "name": "dsc3line#",
            "altNames": [
                "dsc3line1",
                "dsc3line2",
                "dsc3line3",
                "dsc3line4",
                "dsc3line5",
                "dsc3line6",
                "dsc3line7"
            ],
            "description": "Uses an ID value to select a description function to format the string value. There are 7 lines (dsc3line1 to dsc3line7). Displays this text as a pinned line at the bottom of the skill tooltip. These lines are always shown, using the current skill level (or level 1 if the skill has no points). (Uses the same function codes as $!#descline#!$)",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "dsc3texta#",
            "altNames": [
                "dsc3texta1",
                "dsc3texta2",
                "dsc3texta3",
                "dsc3texta4",
                "dsc3texta5",
                "dsc3texta6",
                "dsc3texta7"
            ],
            "description": "String value used as the first possible string parameter for the $!#dsc3line#!$ function",
            "type": {
                "type": "string",
                "dataLength": 255,
                "memSize": 16
            }
        },
        {
            "name": "dsc3textb#",
            "altNames": [
                "dsc3textb1",
                "dsc3textb2",
                "dsc3textb3",
                "dsc3textb4",
                "dsc3textb5",
                "dsc3textb6",
                "dsc3textb7"
            ],
            "description": "String value used as the second possible string parameter for the $!#dsc3line#!$ function",
            "type": {
                "type": "string",
                "dataLength": 255,
                "memSize": 16
            }
        },
        {
            "name": "dsc3calca#",
            "altNames": [
                "dsc3calca1",
                "dsc3calca2",
                "dsc3calca3",
                "dsc3calca4",
                "dsc3calca5",
                "dsc3calca6",
                "dsc3calca7"
            ],
            "description": "Integer Calc value used as the first possible numeric parameter for the $!#dsc3line#!$ function",
            "type": {
                "type": "parse",
                "dataLength": 255,
                "memSize": 0,
                "description": "Skill scope BBE. See <a href=\"../docs/bbe-calc.html\" target=\"_blank\" class=\"reference-link\">BBE/Calc Fields</a>"
            }
        },
        {
            "name": "dsc3calcb#",
            "altNames": [
                "dsc3calcb1",
                "dsc3calcb2",
                "dsc3calcb3",
                "dsc3calcb4",
                "dsc3calcb5",
                "dsc3calcb6",
                "dsc3calcb7"
            ],
            "description": "Integer Calc value used as the second possible numeric parameter for the $!#dsc3line#!$ function",
            "type": {
                "type": "parse",
                "dataLength": 255,
                "memSize": 0,
                "description": "Skill scope BBE. See <a href=\"../docs/bbe-calc.html\" target=\"_blank\" class=\"reference-link\">BBE/Calc Fields</a>"
            }
        },
        {
            "name": "item proc text",
            "description": "String value used as an override format for when the skill appears as a \"chance to cast\" property on an item. Can be formatted to include $!#descline#!$ in the string using \"%s\" entries. Leave blank to ignore and use the string format in $!ItemStatCost!$.",
            "type": {
                "type": "string",
                "dataLength": 255,
                "memSize": 16
            }
        },
        {
            "name": "item proc descline count",
            "description": "Integer value for how many $!#descline#!$ entries should be formatted into the $!#item proc text!$ string (descline1 onward). The maximum is 6; larger values are treated as 6.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        }
    ]
}
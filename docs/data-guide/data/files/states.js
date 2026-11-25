// To let users open the HTML files directly without a local server, we need to eliminate any CORS requests like "fetch".
// Workaround is to place json into .js files and then load them via html script tags.
// https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS/Errors/CORSRequestNotHttp
files["states"] = {
    "title": "states.txt",
    "referenceFiles": [
        "colors",
        "events",
        "enums"
    ],
    "d2rExcel": {
        "freezeColumns": 2
    },
    "overview": "This file defines the different states used by the game and controls how they function. States are basically passive behaviors applied to units that can apply various effects.<br>The file can contain at most 511 states; the game asserts (\"Exceeded maximum allowable number of states\") if there are more rows. Some rows are referenced by their row index in the code (for example row 2 for poison stacking, see $!#canstack!$), so existing rows should not be reordered.<br>Any column field name starting with \"*\" is considered a comment field and is not used by the game.",
    "fields": [
        {
            "name": "state",
            "description": "Defines the unique name ID for the state",
            "type": {
                "type": "text",
                "dataLength": 47,
                "memSize": 16
            }
        },
        {
            "name": "group",
            "description": "Assigns the state to a group ID value. When a state with a non-zero group is applied through the skill functions that support groups (and item-granted states), any other state of the same group currently on the unit is removed (together with its stat list), so only 1 state with that group ID can be active at a time. If this value is empty or 0, then the state has no group.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 16
            }
        },
        {
            "name": "remhit",
            "description": "Boolean field. If equals 1, then this state will be removed when the unit is hit. If equals 0, then ignore this.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "nosend",
            "description": "Boolean field. If equals 1, then this state change will not be sent to the client. If equals 0, then ignore this.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "transform",
            "description": "Boolean field. If equals 1, then this state will be flagged to change the unit's appearance and reset its animations when it is applied. If equals 0, then ignore this.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "aura",
            "description": "Boolean field. If equals 1, then this state will be treated as an aura: stat lists created for it by skills are flagged as aura stat lists, and on the client its $!#castoverlay!$ is not played if the unit already has another aura state active (the $!#overlay1!$/$!#overlay2!$ overlays are then created using the aura overlay mode). If equals 0, then ignore this.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "curable",
            "description": "Boolean field. If equals 1, then this state can be cured (This can be checked by NPC healing or the Paladin Cleansing skill). If equals 0, then ignore this.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "curse",
            "description": "Boolean field. If equals 1, then this state will be flagged as a curse. When a skill applies a curse state, the target's curse resistance stat reduces the duration by that percentage and a value of 100 or more makes the target immune; a curse is also not applied to a unit that has state #57. A unit can only hold one curse stat list at a time: applying a different curse replaces the existing curse, re-applying the same curse from the same caster only refreshes it, and the same curse from another caster may either replace the existing one or be refused. If equals 0, then ignore this.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "active",
            "description": "Boolean field. If equals 1, then the state will be classified as an active state which enables the $!#cltactivefunc!$ and $!#srvactivefunc!$ fields. If equals 0, then ignore this.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "restrict",
            "description": "Boolean field. If equals 1, then this state will restrict the usage of certain skills (This connects with the $!skills#restrict!$ field). If equals 0, then ignore this.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "disguise",
            "description": "Boolean field. If equals 1, then this state will be flagged as a disguise, meaning that the unit's appearance is changed, which can affect how the animations are treated when being used. If equals 0, then ignored this.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "attblue",
            "description": "Boolean field. If equals 1, then the state will make the related Attack Rating value in the character screen be colored blue. If equals 0, then ignore this.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "damblue",
            "description": " Boolean field. If equals 1, then the state will make related Damage value in the character screen be colored blue. If equals 0, then ignore this.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "armblue",
            "description": "Boolean field. If equals 1, then the state will make Defense value (Armor) in the character screen be colored blue. If equals 0, then ignore this.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "rfblue",
            "description": "Boolean field. If equals 1, then the state will make Fire Resistance value in the character screen be colored blue. If equals 0, then ignore this.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "rlblue",
            "description": "Boolean field. If equals 1, then the state will make Lightning Resistance value in the character screen be colored blue. If equals 0, then ignore this.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "rcblue",
            "description": "Boolean field. If equals 1, then the state will make Cold Resistance value in the character screen be colored blue. If equals 0, then ignore this.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "stambarblue",
            "description": "Boolean field. If equals 1, then the state will make the Stamina Bar UI in the HUD be colored blue. If equals 0, then ignore this.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "rpblue",
            "description": "Boolean field. If equals 1, then the state will make Poison Resistance value in the character screen be colored blue. If equals 0, then ignore this.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "attred",
            "description": "Boolean field. If equals 1, then the state will make the related Attack Rating value in the character screen be colored red. If equals 0, then ignore this.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "damred",
            "description": "Boolean field. If equals 1, then the state will make related Damage value in the character screen be colored red. If equals 0, then ignore this.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "armred",
            "description": "Boolean field. If equals 1, then the state will make Defense value (Armor) in the character screen be colored red. If equals 0, then ignore this.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "rfred",
            "description": "Boolean field. If equals 1, then the state will make Fire Resistance value in the character screen be colored red. If equals 0, then ignore this.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "rlred",
            "description": "Boolean field. If equals 1, then the state will make Lightning Resistance value in the character screen be colored red. If equals 0, then ignore this.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "rcred",
            "description": "Boolean field. If equals 1, then the state will make Cold Resistance value in the character screen be colored red. If equals 0, then ignore this.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "rpred",
            "description": "Boolean field. If equals 1, then the state will make Poison Resistance value in the character screen be colored red. If equals 0, then ignore this.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "exp",
            "description": "Boolean field. If equals 1, then stat lists created by skills for this state are flagged so that kill experience is credited to the unit that applied the state: when a monster kills a unit and either that monster or the killed unit has this state, the experience (and the killer used for the monster's item drop) is given to the state's source unit instead (for example a player who converted a monster). Kills made directly by a player are not affected. If equals 0, then ignore this.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "plrstaydeath",
            "description": "Boolean field. If equals 1, then the state will persist on the player after that player is killed. If equals 0, then the state is removed when the player dies.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "monstaydeath",
            "description": "Boolean field. If equals 1, then the state will persist on a monster after that monster is killed. This is not checked for monsters whose $!monstats#boss!$ field is enabled; those use $!#bossstaydeath!$ instead. If equals 0, then the state is removed when the monster dies.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "bossstaydeath",
            "description": "Boolean field. If equals 1, then the state will persist on a boss after that boss is killed. A boss here is a monster whose $!monstats#boss!$ field is enabled; for these monsters only this field is checked (not $!#monstaydeath!$). If equals 0, then ignore this.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "hide",
            "description": "Boolean field. If equals 1, then the unit is hidden once it is dying or dead (including the death animation): the client stops drawing the unit and its shadow, the server stops sending the dead unit to clients and the corpse can no longer be selected or targeted (for example by corpse-using AI). If equals 0, then ignore this.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "hidedead",
            "description": "Boolean field. If equals 1, then the unit is hidden once it is fully dead (its corpse): the client stops drawing it, the server stops sending the corpse to clients and the corpse cannot be selected or targeted by corpse-using AI. Unlike $!#hide!$, the death animation still plays. If equals 0, then ignore this.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "shatter",
            "description": "Boolean field. If equals 1, then the state causes ice shatter missiles to create when the unit dies. If equals 0, then ignore this.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "udead",
            "description": "Boolean field. If equals 1, then the state flags the unit as a used dead corpse and the unit cannot be targeted for corpse skills. If equals 0, then ignore this.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "life",
            "description": "Boolean field. If equals 1, then this state will cancel out the monster's normal life regeneration. If equals 0, then ignore this.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "green",
            "description": "Boolean field. If equals 1, then the state overrides the color changes on the unit and the unit will be colored green. This is not applied to the local player's own character. If equals 0, then ignore this.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "pgsv",
            "description": "Boolean field. If equals 1, then the state is flagged as part of a progressive skill which relates to charge-up skill functionalities. If equals 0, then ignore this.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "nooverlays",
            "description": "Boolean field. If equals 1, then the standard way for states to add overlays will be disabled: the $!#castoverlay!$, $!#overlay1!$ and $!#overlay2!$ overlays are not created when the state is applied. Overlays created by a $!#setfunc!$ and the $!#removerlay!$ are not affected. If equals 0, then ignore this.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "noclear",
            "description": "Boolean field. If equals 1, then when this state is applied on a unit that already has it, the stats of the state's existing stat list are not cleared and the standard overlays are not created again. If equals 0, then re-applying the state clears the previous stat list's stats and re-creates the overlays.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "bossinv",
            "description": "Boolean field. If equals 1, then the unit with this state will use the state's source unit's (in this case, the unit's boss) inventory for generating the unit's equipped item graphics. If equals 0, then ignore this.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "meleeonly",
            "description": "Boolean field. If equals 1, then the state will make the all the unit's attack become melee attacks. If equals 0, then ignore this.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "notondead",
            "description": "Boolean field. If equals 1, then when the state is applied to a unit that is dead (monster or player in the Dead mode), the client only records the state and skips all of its apply processing: no $!#onsound!$, no overlays, no color change, no $!#setfunc!$ and no $!#cltevent!$ registration. If equals 0, then ignore this.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "overlay#",
            "altNames": [
                "overlay1",
                "overlay2",
                "overlay3",
                "overlay4"
            ],
            "description": "Controls which overlay to use for normally displaying the state. The standard state code only uses $!#overlay1!$ and $!#overlay2!$: both are created when the state is applied (after the $!#castoverlay!$ finishes, if there is one) and removed when the state is removed. $!#overlay3!$ and $!#overlay4!$ are only used by specific $!#setfunc!$/$!#remfunc!$ functions (such as SetBoneArmor, SetCycloneArmor and SetDruChargeUp), which can use the overlay fields as Front Start, Front End, Back Start and Back End. Whether an overlay draws in front of or behind the unit is controlled by $!Overlay#PreDraw!$. Each overlay index is offset by a random value based on $!Overlay#1ofN!$.",
            "type": {
                "type": "reference",
                "dataLength": 47,
                "memSize": 16,
                "file": "Overlay",
                "field": "overlay"
            }
        },
        {
            "name": "pgsvoverlay",
            "description": "Controls which overlay to use when the state has progressive charges on the unit, such as for the charge-up stat when using Assassin Martial Arts charge-up skills. Used by the SetProgressive/RemoveProgressive functions ($!#setfunc!$ 1 / $!#remfunc!$ 1), which require the $!#pgsv!$ flag, a $!#stat!$ value and this field to point to a valid overlay other than the first row (the game asserts otherwise).",
            "type": {
                "type": "reference",
                "dataLength": 47,
                "memSize": 16,
                "file": "Overlay",
                "field": "overlay"
            }
        },
        {
            "name": "castoverlay",
            "description": "Controls which overlay to use when the state is initially applied on the unit. It plays once, and the $!#overlay1!$/$!#overlay2!$ overlays start after it. It is not played if $!#nooverlays!$ is enabled, or for an $!#aura!$ state when the unit already has another aura state.",
            "type": {
                "type": "reference",
                "dataLength": 47,
                "memSize": 16,
                "file": "Overlay",
                "field": "overlay"
            }
        },
        {
            "name": "removerlay",
            "description": "Controls which overlay to use when the state is removed from the unit. It is played once and is not affected by $!#nooverlays!$.",
            "type": {
                "type": "reference",
                "dataLength": 47,
                "memSize": 16,
                "file": "Overlay",
                "field": "overlay"
            }
        },
        {
            "name": "stat",
            "description": "Controls the stat associated with the state. This is also used when determining how to add the $!#pgsvoverlay!$: the SetProgressive and RemoveProgressive functions require a valid stat here (the game asserts if it is empty).",
            "type": {
                "type": "reference",
                "dataLength": 47,
                "memSize": 16,
                "file": "ItemStatCost",
                "field": "Stat"
            }
        },
        {
            "name": "setfunc",
            "description": "Controls the client side set functions for when the state is initially applied on the unit. Valid values are 0 to 19; the client table has room up to 30 but entries above 19 are empty and do nothing. The function is not called when $!#notondead!$ is enabled and the unit is dead.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 16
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
                    "Parameters",
                    "Description"
                ],
                [
                    "0",
                    "",
                    "",
                    "Do nothing"
                ],
                [
                    "1",
                    "SetProgressive",
                    "$!#stat!$",
                    "Creates the overlay used for a progressive state. Can only be used if the $!#pgsv!$ flag is enabled and the $!#pgsvoverlay!$ field has a value."
                ],
                [
                    "2",
                    "SetCloakOfShadows",
                    "",
                    "Changes the area level's room lighting based on a skill's $!skills#auralencalc!$ field. Gets the skill by looking at the \"modifierlist_skill\" stat defined in the $!ItemStatCost!$ file"
                ],
                [
                    "3",
                    "SetStateUpdateSkill",
                    "",
                    "Updates a skill's level. Gets the skill by looking at the \"modifierlist_skill\" stat defined in the $!ItemStatCost!$ file."
                ],
                [
                    "4",
                    "SetSourceUnit",
                    "",
                    "Sets the source unit for the state. Gets the \"source_unit_type\" and \"source_unit_id\" stats defined in the $!ItemStatCost!$ file."
                ],
                [
                    "5",
                    "SetChangeClass",
                    "",
                    "Changes the monster's class type to another monster's class type. Gets the \"shortparam1\" stat defined in the $!ItemStatCost!$ file and uses stat's parameter to get the class type that the unit should change to. Only works for monster units. Has a special case where if the class the monster changed from was the \"baalthrone\" monster (defined in $!monstats!$), then also set the path of the monster to move a direction."
                ],
                [
                    "6",
                    "SetBoneArmor",
                    "",
                    "Gets the skill by looking at the \"modifierlist_skill\" stat defined in the $!ItemStatCost!$ file and then creates the overlays defined in the $!#castoverlay!$ and $!#overlay#!$ fields"
                ],
                [
                    "7",
                    "SetHurricane",
                    "",
                    "Plays a sound from the $!skills#prgsound!$ field of a skill from the $!skills!$ file. Gets the skill by looking at the \"modifierlist_skill\" stat defined in the $!ItemStatCost!$ file."
                ],
                [
                    "8",
                    "SetCycloneArmor",
                    "",
                    "Gets the skill by looking at the \"modifierlist_skill\" stat defined in the $!ItemStatCost!$ file and then creates the overlays defined in the $!#overlay1!$, $!#overlay2!$ and $!#overlay3!$ fields"
                ],
                [
                    "9",
                    "SetSkillBonus",
                    "",
                    "Calls the updates passive skills function which updates the values of any skill with a $!skills#passivestate!$ field"
                ],
                [
                    "10",
                    "SetRedeemed",
                    "$!#skill!$",
                    "Creates the missile defined in the $!#skill!$ parameter's $!skills#cltmissile!$ field and hides the targeted unit"
                ],
                [
                    "11",
                    "SetVineBeast",
                    "",
                    "Hides the unit, by disabling the drawing of its visuals"
                ],
                [
                    "12",
                    "SetInvis",
                    "",
                    "Hides the unit, by disabling the drawing of its visuals and shadows"
                ],
                [
                    "13",
                    "SetAttached",
                    "",
                    "Initializes the particle for attaching to the unit by getting the offset of the source unit's Special component"
                ],
                [
                    "14",
                    "DruidChangeForms",
                    "",
                    "Tells the unit to use the \"SKILL1\" command and resets its direction"
                ],
                [
                    "15",
                    "SetRevived",
                    "",
                    "Sets the monster mode to neutral and sets its flag to a pet"
                ],
                [
                    "16",
                    "SetDruChargeUp",
                    "",
                    "Sets up the overlays for a charge up skill. Gets the skill by looking at the \"modifierlist_skill\" stat defined in the $!ItemStatCost!$ file. Applies all the overlays defined the $!#overlay#!$ fields, based on the number of skill charges on the unit."
                ],
                [
                    "17",
                    "SetRestInPeace",
                    "$!#missile!$<br>$!#skill!$",
                    "Creates the missile defined in the $!#missile!$ parameter, using the $!#skill!$ field as the missile's skill (level 1)"
                ],
                [
                    "18",
                    "SetCorpseExp",
                    "$!#missile!$<br>$!#skill!$",
                    "Creates blood on the targeted unit and creates the missile defined in the $!#missile!$ parameter, using the $!#skill!$ field as the missile's skill (level 1)"
                ],
                [
                    "19",
                    "SetBindDemon",
                    "",
                    "Runs function 15 (\"SetRevived\") and then removes the quest mod from the unit."
                ]
            ]
        },
        {
            "name": "remfunc",
            "description": "Controls the client side remove functions for when the state is removed from the unit. Valid values are 0 to 11; values up to 29 are accepted but do nothing.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 16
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
                    "RemoveProgressive",
                    "Removes the $!#pgsvoverlay!$ overlay. This function relies on the $!#pgsv!$ being enabled."
                ],
                [
                    "2",
                    "RemoveSourceUnit",
                    "Removes the state's source unit"
                ],
                [
                    "3",
                    "RemoveBoneArmor",
                    "Removes the overlays defined in the $!#castoverlay!$ and all of the $!#overlay#!$ fields"
                ],
                [
                    "4",
                    "RemoveHurricane",
                    "Removes the $!skills#prgsound!$ from the related skill. To get the skill, this looks at the \"modifierlist_skill\" stat defined in the $!ItemStatCost!$ file."
                ],
                [
                    "5",
                    "RemoveCycloneArmor",
                    "Removes the overlays defined in the $!#castoverlay!$, $!#overlay1!$, $!#overlay2!$, and $!#overlay3!$ fields"
                ],
                [
                    "6",
                    "RemoveSkillBonus",
                    "Calls the updates passive skills function which updates the values of any skill with a $!skills#passivestate!$ field"
                ],
                [
                    "7",
                    "RemoveUninterruptable",
                    "Checks that the related unit is a monster and that the skill used is the \"Nest\" skill defined in the $!skills!$ file. If true, then it removes the related unit's collision pattern."
                ],
                [
                    "8",
                    "RemoveInvis",
                    "Hides the unit, by disabling the drawing of its visuals and shadows"
                ],
                [
                    "9",
                    "RemoveAttached",
                    "Removes particles attached to the unit or the position of the unit"
                ],
                [
                    "10",
                    "RemovePregnant",
                    "Gets the related unit's position and creates a \"monstercorpseexplode\" and \"pain worm appear\" missile defined from the $!Missiles!$ file"
                ],
                [
                    "11",
                    "RemoveDruChargeUp",
                    "Removes the overlays defined in all of the $!#overlay#!$ fields"
                ]
            ]
        },
        {
            "name": "missile",
            "description": "Used as a possible parameter for the $!#setfunc!$ field (SetRestInPeace and SetCorpseExp create this missile on the unit).",
            "type": {
                "type": "reference",
                "dataLength": 47,
                "memSize": 16,
                "file": "Missiles",
                "field": "Missile"
            }
        },
        {
            "name": "skill",
            "description": "Used as a possible parameter for the $!#setfunc!$ field (SetRedeemed uses this skill's $!skills#cltmissile!$; SetRestInPeace and SetCorpseExp use it as the skill of the missile they create).",
            "type": {
                "type": "reference",
                "dataLength": 47,
                "memSize": 16,
                "file": "skills",
                "field": "skill"
            }
        },
        {
            "name": "itemtype",
            "description": "Defines a potential Item Type that can be affected by the state's color change. When the unit (owner of the item) has this state and the item is of this type, the item uses the $!#itemtrans!$ color, which takes priority over the item's own color. If several states apply, the first one in file order wins (not $!#colorpri!$).",
            "type": {
                "type": "reference",
                "dataLength": 4,
                "memSize": 16,
                "file": "ItemTypes",
                "field": "Code"
            }
        },
        {
            "name": "itemtrans",
            "description": "Controls the color change of the item when the unit has this state. Must be a valid $!colors!$ code (index 0 to 20); other values are ignored.",
            "type": {
                "type": "reference",
                "dataLength": 4,
                "memSize": 8,
                "file": "colors",
                "field": "Code"
            },
            "appendField": {
                "file": "colors",
                "field": "Code"
            }
        },
        {
            "name": "colorpri",
            "description": "Defines the priority of the state's color change, when compared to other current states on the unit. The current state that has the highest color priority on the unit will be used and other state colors will be ignored. If multiple current states share the same color priority value, then the game will choose the state with the lower ID value (based on where in the list of states in the data file that the state is defined). A value of 0 means the state never applies its $!#colorshift!$ or light color. The selected state also provides the $!#light-r!$/$!#light-g!$/$!#light-b!$ color.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "colorshift",
            "description": "Controls which index of the color shift palette to use. Only the active state with the highest $!#colorpri!$ applies its color shift; a non-zero value also makes the client re-evaluate the unit's color when the state is added or removed.",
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
                    "ID",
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
                    "Rotate",
                    "First Hue Rotation"
                ],
                [
                    "25",
                    "Rotate and Darken",
                    "First Hue Rotation and Darken"
                ],
                [
                    "49",
                    "Rotate and Lighten",
                    "First Hue Rotation and Lighten"
                ],
                [
                    "73",
                    "Gray",
                    "Color to Grey"
                ],
                [
                    "74",
                    "Black",
                    "Color to Black"
                ],
                [
                    "75",
                    "Rotate no Red",
                    "First No Red Rotation"
                ],
                [
                    "100",
                    "Red",
                    "Color to Red"
                ],
                [
                    "101",
                    "Orange",
                    "Color to Orange"
                ],
                [
                    "102",
                    "Yellow",
                    "Color to Yellow"
                ],
                [
                    "103",
                    "Grass",
                    "Color to Grass"
                ],
                [
                    "104",
                    "Green",
                    "Color to Green<br>(There is a special case to not turn the player unit green)"
                ],
                [
                    "105",
                    "Teal",
                    "Color to Teal"
                ],
                [
                    "106",
                    "Aqua",
                    "Color to Aqua"
                ],
                [
                    "107",
                    "Light Blue",
                    "Color to Light Blue"
                ],
                [
                    "108",
                    "Blue",
                    "Color to Blue"
                ],
                [
                    "109",
                    "Purple",
                    "Color to Purple"
                ],
                [
                    "110",
                    "Magenta",
                    "Color to Magenta"
                ],
                [
                    "111",
                    "Funky Red",
                    "Color to Some Funky Red"
                ],
                [
                    "112",
                    "RGB Red",
                    "Color to RGB Red"
                ],
                [
                    "113",
                    "RGB Green",
                    "Color to RGB Green"
                ],
                [
                    "114",
                    "RGB Blue",
                    "Color to RGB Blue"
                ],
                [
                    "130",
                    "HD Custom",
                    "Custom HD handling"
                ]
            ]
        },
        {
            "name": "light-r",
            "description": "Controls the state's change of the red color value of the Light radius (Uses a value from 0 to 255). Only the light radius of the local player's own character is changed, and only the active state with the highest $!#colorpri!$ is used; when no such state is active the light color is reset to white (255, 255, 255).",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "light-g",
            "description": "Controls the state's change of the green color value of the Light radius (Uses a value from 0 to 255). Only the light radius of the local player's own character is changed, and only the active state with the highest $!#colorpri!$ is used; when no such state is active the light color is reset to white (255, 255, 255).",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "light-b",
            "description": "Controls the state's change of the blue color value of the Light radius (Uses a value from 0 to 255). Only the light radius of the local player's own character is changed, and only the active state with the highest $!#colorpri!$ is used; when no such state is active the light color is reset to white (255, 255, 255).",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "onsound",
            "description": "Plays a sound when the state is initially applied to the unit. It is not played again when the state is re-applied while still active, or when $!#notondead!$ applies.",
            "type": {
                "type": "reference",
                "dataLength": 47,
                "memSize": 16,
                "file": "sounds",
                "field": "Sound"
            }
        },
        {
            "name": "offsound",
            "description": "Plays a sound when the state is removed from the unit (only if the unit actually had the state).",
            "type": {
                "type": "reference",
                "dataLength": 47,
                "memSize": 16,
                "file": "sounds",
                "field": "Sound"
            }
        },
        {
            "name": "gfxtype",
            "description": "Controls the how to handle the unit graphics transformation based on the unit type (This relies on the $!#disguise!$ field being enabled). If equals 1, then use this on a monster type unit. If equals 2, then use this on a player type unit. Otherwise, ignore this.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "gfxclass",
            "description": "Controls the unit class used for handling the unit graphics transformation. This field relies on what unit type was used in the $!#gfxtype!$ field. If $!#gfxtype!$ equals 1 for monster type units, then this field will rely on the index of an entry from $!monstats!$. If $!#gfxtype!$ equals 2, then this field will use the index of an entry from $!PlayerClass!$.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 16
            }
        },
        {
            "name": "cltevent",
            "description": "Controls the event to check on the client side to determine when to use the function defined in the $!#clteventfunc!$ field",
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
            "name": "clteventfunc",
            "description": "Controls the client Unit event function that is called when the event is determined in the $!#cltevent!$ field. Corresponds to a $!enums#Client Event Functions!$.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 16
            },
            "appendField": {
                "file": "enums",
                "field": "Client Event Functions"
            },
            "d2rExcel": {
                "validation": {
                    "type": "foreign",
                    "foreignFile": "enums",
                    "foreignField": "Client Event Functions"
                }
            }
        },
        {
            "name": "cltactivefunc",
            "description": "Controls the Client Do function that is called every frame while the state is active (see the $!skills#cltdofunc!$ field). This relies on the $!#active!$ field being enabled.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 16
            }
        },
        {
            "name": "srvactivefunc",
            "description": "Controls the Server Do function that is called every frame while the state is active (see the $!skills#srvdofunc!$ field). This relies on the $!#active!$ field being enabled.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 16
            }
        },
        {
            "name": "canstack",
            "description": "Boolean Field. If equals 1, then this state can stack with duplicate forms of itself. The game only reads this field from the state in row index 2 (the \"poison\" state in the default file), when applying poison damage; it has no effect on other rows. If equals 0, then ignore this.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "sunderfull",
            "description": "Boolean Field. If equals 1, then this state will reapply any negative resistance stats at full potential when calculating pierce immunity if the immunity was broken. If equals 0, then reapply at the normal reduced efficiency (currently 1/5).",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "sunder-res-reduce",
            "description": "Boolean Field.  If equals 1, then this state will apply pierce resistance at reduced effectiveness (currently 1/5) when calculating pierce resistance if an immunity was broken. If equals 0, then apply pierce resistance at normal effectiveness.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "vfxweaponstate",
            "description": "Specifies which weapon state to set on the vfx. The values are bit flags: the client ORs the values of all states currently on the unit and passes the combined mask to the visual effects, which $!Overlay#WeaponStateFlags!$ can react to.",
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
                    "Value",
                    "Weapon State Name"
                ],
                [
                    "0",
                    "None"
                ],
                [
                    "1",
                    "Hex Bane"
                ],
                [
                    "2",
                    "Hex Siphon"
                ],
                [
                    "4",
                    "Hex Purge"
                ],
                [
                    "8",
                    "Levitate"
                ]
            ]
        }
    ],
    "ignoreFields": [
        "blue"
    ]
}
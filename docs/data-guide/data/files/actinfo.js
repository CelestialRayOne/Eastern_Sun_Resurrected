// To let users open the HTML files directly without a local server, we need to eliminate any CORS requests like "fetch".
// Workaround is to place json into .js files and then load them via html script tags.
// https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS/Errors/CORSRequestNotHttp
files["actinfo"] = {
    "title": "actinfo.txt",
    "d2rExcel": {
        "freezeColumns": 1
    },
    "overview": "This file controls global Act functionalities including item levels, monster behaviors, and waypoints. This file uses the $!wanderingmon!$ file for a modular list of potential wandering units to spawn. Each row is one Act, in order: the first row is Act 1, the second row is Act 2, and so on (the game looks up rows by the Act number from $!Levels#Act!$). Any column field name starting with \"*\" is considered a comment field and is not used by the game.",
    "fields": [
        {
            "name": "act",
            "description": "Defines the ID for the Act",
            "type": {
                "type": "text",
                "dataLength": 4,
                "memSize": 32
            }
        },
        {
            "name": "town",
            "type": {
                "type": "reference",
                "dataLength": 47,
                "memSize": 32,
                "file": "Levels",
                "field": "Name"
            },
            "description": "The Act's town area"
        },
        {
            "name": "start",
            "type": {
                "type": "reference",
                "dataLength": 47,
                "memSize": 32,
                "file": "Levels",
                "field": "Name"
            },
            "description": "Where the player starts in the Act. The game also uses this value to determine which Act an area level belongs to: a level belongs to the last Act whose start level has an ID less than or equal to that level's ID. Because of this, the Acts must be listed in order of increasing start level ID."
        },
        {
            "name": "maxnpcitemlevel",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            },
            "description": "Controls the maximum item level for items sold by the NPC in the Act. The item level of a vendor's items is lowered to this value if it is higher. The Act is the one the vendor NPC belongs to. This cap is only applied in Normal difficulty; in Nightmare and Hell difficulty this value is ignored."
        },
        {
            "name": "classlevelrangestart",
            "type": {
                "type": "reference",
                "dataLength": 47,
                "memSize": 16,
                "file": "Levels",
                "field": "Name"
            },
            "description": "Uses a level's $!Levels#MonLvl!$ values (or $!Levels#MonLvlEx!$ values in Expansion mode, for the current difficulty) as a global Act minimum monster level. For example, this is used to determine the level of items created by chests and other objects in an Act."
        },
        {
            "name": "classlevelrangeend",
            "type": {
                "type": "reference",
                "dataLength": 47,
                "memSize": 16,
                "file": "Levels",
                "field": "Name"
            },
            "description": "Uses a level's $!Levels#MonLvl!$ values (or $!Levels#MonLvlEx!$ values in Expansion mode, for the current difficulty) as a global Act maximum monster level. For example, this is used to determine the level of items created by chests and other objects in an Act."
        },
        {
            "name": "wanderingnpcstart",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            },
            "description": "Uses an index to determine which wandering monster class to use when populating areas (See $!wanderingmon!$ for a list of possible monsters to spawn)"
        },
        {
            "name": "wanderingnpcrange",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            },
            "description": "This is a modifier that gets added to the $!#wanderingnpcstart!$ value to randomly select an index: the game picks a random value from 0 to this value minus 1. If this equals 0, then no wandering monster is spawned in this Act."
        },
        {
            "name": "commonactcof",
            "type": {
                "type": "text",
                "dataLength": 63,
                "memSize": 0
            },
            "description": "Specifies which \".D2\" file to use as the common Act COF file. The client loads this file to build the table of common animation (COF) files used by the Act. This should not be left empty."
        },
        {
            "name": "waypoint#",
            "altNames": [
                "waypoint1",
                "waypoint2",
                "waypoint3",
                "waypoint4",
                "waypoint5",
                "waypoint6",
                "waypoint7",
                "waypoint8",
                "waypoint9"
            ],
            "type": {
                "type": "reference",
                "dataLength": 47,
                "memSize": 32,
                "file": "Levels",
                "field": "Name"
            },
            "description": "The designated waypoint selection in the Waypoint UI. There are up to 9 waypoints per Act. The waypoints of all Acts are numbered together in order (Act 1 waypoint1 first), skipping empty fields."
        },
        {
            "name": "wanderingMonsterPopulateChance",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            },
            "description": "The percent chance (from 0 to 100) to spawn a wandering monster (See $!wanderingmon!$ for a list of possible monsters to spawn)"
        },
        {
            "name": "wanderingMonsterRegionTotal",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            },
            "description": "The maximum number of wandering monsters that can be spawned in each area level."
        },
        {
            "name": "wanderingPopulateRandomChance",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            },
            "description": "A secondary chance to determine whether to attempt populating with wandering monsters. The game succeeds when a random number, masked with (this value - 1), equals 0, so this value should be a power of 2 and gives a 1 in N chance (a value of 1 always succeeds). The area level must also have $!Levels#MonWndr!$ enabled and a $!Levels#MonDen!$ value for the current difficulty."
        }
    ]
}
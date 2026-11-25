// To let users open the HTML files directly without a local server, we need to eliminate any CORS requests like "fetch".
// Workaround is to place json into .js files and then load them via html script tags.
// https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS/Errors/CORSRequestNotHttp
files["customnpcs"] = {
    "title": "customnpcs.txt",
    "overview": "This file is not covered by the official guide. It is loaded by the client and defines NPCs that use custom gossip (dialogue) menus. Each row links an NPC (by monster class) to a gossip table file (see $!customgossiptbl!$) that lists the dialogue entries shown in that NPC's menu.<br>The default game data ships this file as \"customnpcs.template\" (with an example row for Kashya), together with \"customgossiptbl.template\"; to use the feature, provide a \"customnpcs.txt\" file and the gossip table files it references.<br>Only rows with $!#ShouldTalk!$ enabled load their gossip table. The rows are processed in order; if several rows use the same $!#class!$, the later row updates the earlier entry instead of adding a new one.<br>The talk* flag fields are copied into the NPC's dialogue state when the table is loaded and are then updated by the game while playing, so they act as the initial state of each flag.<br>Any column field name starting with \"*\" is considered a comment field and is not used by the game.",
    "fields": [
        {
            "name": "class",
            "description": "Points to a $!monstats#Id!$ to define which NPC unit uses this custom gossip menu.",
            "type": {
                "type": "text",
                "dataLength": 47,
                "memSize": 16
            }
        },
        {
            "name": "ShouldTalk",
            "description": "Boolean Field. If equals 1, then the gossip table defined in $!#talkFile!$ is loaded for this NPC when the client starts a game. If equals 0, then this row is ignored.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "talkAct",
            "description": "Defines the act value stored with this NPC's gossip entry (0 = Act 1).",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "talkFile",
            "description": "Defines the name of the gossip table file (without extension) that contains this NPC's dialogue entries. The file uses the columns documented in $!customgossiptbl!$. Up to 259 characters.",
            "type": {
                "type": "text",
                "dataLength": 259,
                "memSize": 0
            }
        },
        {
            "name": "talkPlayerRead",
            "description": "Initial value of the NPC's \"player has read\" dialogue state flag. When the flag is set, the client clears it and runs the gossip update for this NPC the next time the local player's state is refreshed.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "talkWelcomeGreeting",
            "description": "Initial value of the NPC's welcome greeting dialogue state flag. The game also sets this flag when the server sends the list of NPCs that have a greeting available.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "talkTransporter",
            "description": "Initial value of the NPC's transporter dialogue state flag.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "talkNoIntro",
            "description": "Initial value of the NPC's \"no intro\" dialogue state flag.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "talkGreetThisTime",
            "description": "Initial value of the NPC's \"greet this time\" dialogue state flag. The client resets this flag to 1 for every custom NPC whenever the local player's dialogue state is refreshed.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        }
    ],
    "guideOnly": true
}
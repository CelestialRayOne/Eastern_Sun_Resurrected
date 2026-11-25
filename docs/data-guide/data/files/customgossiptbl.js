// To let users open the HTML files directly without a local server, we need to eliminate any CORS requests like "fetch".
// Workaround is to place json into .js files and then load them via html script tags.
// https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS/Errors/CORSRequestNotHttp
files["customgossiptbl"] = {
    "title": "Custom gossip tables",
    "overview": "This file is not covered by the official guide. A custom gossip table is a txt file named in $!customnpcs#talkFile!$ that lists the dialogue entries of one custom NPC. The default game data ships an example as \"customgossiptbl.template\".<br>When the game picks a random gossip entry for the NPC, it rolls a random row of this table up to 10 times and uses the first row that passes the checks below. The first two rows (indexes 0 and 1) are never picked by this random selection, so they should be reserved for special entries. If no row passes after 10 tries, row index 2 is used.<br>A row passes when its $!#playerClass!$ matches the local player's class (or is 8, meaning any class) and, if $!#filter!$ is enabled, when the quest state given by $!#questFilter!$ matches $!#filterResultsForDisplay!$.<br>Any column field name starting with \"*\" is considered a comment field and is not used by the game.",
    "fields": [
        {
            "name": "stringId",
            "description": "Numeric ID of the string (dialogue text) used by this gossip entry.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 16
            }
        },
        {
            "name": "filter",
            "description": "Boolean Field. If equals 1, then this entry is only used when the quest check defined by $!#questFilter!$ and $!#filterResultsForDisplay!$ passes. If equals 0, then the quest check is skipped.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "filterResultsForDisplay",
            "description": "The value that the quest state must have for this entry to be used, when $!#filter!$ is enabled. The game compares it with the first flag (flag 0, quest completed) of the quest defined in $!#questFilter!$ for the local player, so 1 means the quest must be completed and 0 means it must not be completed.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "questFilter",
            "description": "The quest index that is checked when $!#filter!$ is enabled (see $!#filterResultsForDisplay!$).",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "playerClass",
            "description": "The player class (by class index, 0 = Amazon) that can see this entry. A value of 8 allows any class. Rows whose value does not match the local player's class are skipped.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        }
    ],
    "guideOnly": true
}
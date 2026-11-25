// To let users open the HTML files directly without a local server, we need to eliminate any CORS requests like "fetch".
// Workaround is to place json into .js files and then load them via html script tags.
// https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS/Errors/CORSRequestNotHttp
files["lowqualityitems"] = {
    "title": "lowqualityitems.txt",
    "overview": "Reference file that defines low quality item types. When an item is generated with Low Quality, the game picks one row of this file at random (every row has the same chance) and uses its $!#Name!$ as the item's name prefix. The stat penalties of Low Quality items (reduced durability, damage and defense) are hard-coded and do not depend on which row was chosen. Any column field name starting with \"*\" is considered a comment field and is not used by the game.",
    "fields": [
        {
            "name": "Name",
            "description": "Localized string key for the low quality item type. The game also compares this text (not case sensitive) with \"Cracked\": NPC stores discard and re-roll Low Quality items whose row is named \"Cracked\", so those are never sold by vendors.",
            "type": {
                "type": "text",
                "dataLength": 31,
                "memSize": 0
            }
        }
    ]
}
// To let users open the HTML files directly without a local server, we need to eliminate any CORS requests like "fetch".
// Workaround is to place json into .js files and then load them via html script tags.
// https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS/Errors/CORSRequestNotHttp
files["gamble"] = {
    "title": "gamble.txt",
    "d2rExcel": {
        "freezeColumns": 1
    },
    "overview": "This file controls what items will appear as possible items to purchase in the Gambling UI. Each row is a base item code; items can be added to this list as a potential option for the Gambling system.<br>When the gamble inventory is generated, the first two items are always a Ring and an Amulet (even if they are not listed here). The remaining items (14 items in total) are chosen at random: for each one the game rolls a level between the player's level - 5 and the player's level + 4 (limited to 5 - 99), and picks with equal chance any listed item whose $!weapons#level!$ is less than or equal to that level. In non-expansion (classic) games, listed expansion items ($!weapons#version!$ 100 or higher) are skipped.<br>When a gambled item is bought, the game may replace it with another listed item that shares its $!weapons#normcode!$, $!weapons#ubercode!$ or $!weapons#ultracode!$ (its normal/exceptional/elite versions), so those versions must also be listed to be obtainable.<br>Any column field name starting with \"*\" is considered a comment field and is not used by the game.",
    "fields": [
        {
            "name": "name",
            "description": "This is a reference field to describe the Item",
            "type": {
                "type": "comment",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "code",
            "description": "This is a pointer to $!armor#code!$, $!weapons#code!$, or $!misc#code!$. The code must match an existing item (an unknown code causes a load error). The item's $!weapons#level!$ value controls from which character level the item can be offered (see the file overview).",
            "type": {
                "type": "text",
                "dataLength": 4,
                "memSize": 32
            }
        }
    ]
}
// To let users open the HTML files directly without a local server, we need to eliminate any CORS requests like "fetch".
// Workaround is to place json into .js files and then load them via html script tags.
// https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS/Errors/CORSRequestNotHttp
files["MonPreset"] = {
    "title": "MonPreset.txt",
    "overview": "This file controls which monsters are preloaded in a preset, based on the Act number. The rows are grouped per Act in file order, so all rows of an Act must be together and the Acts in ascending order. Any column field name starting with \"*\" is considered a comment field and is not used by the game.",
    "fields": [
        {
            "name": "Act",
            "description": "Defines the Act number used for each Monster Preset. Uses values between 1 to 5. Rows must be grouped by Act and sorted in ascending Act order, because the game builds each Act's list of Monster Presets from consecutive rows.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "Place",
            "description": "This defines the Monster Preset which is used for preloading, such as during level transitions. The value is looked up first as a $!SuperUniques#Superunique!$, then as a $!monstats#Id!$, then as a $!MonPlace#code!$; an unknown value logs an error.",
            "type": {
                "type": "parse",
                "dataLength": 255,
                "memSize": 0,
                "description": "Reference of a $!SuperUniques#Superunique!$, $!monstats#Id!$, or $!MonPlace#code!$"
            }
        }
    ]
}
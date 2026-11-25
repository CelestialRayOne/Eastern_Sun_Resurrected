// To let users open the HTML files directly without a local server, we need to eliminate any CORS requests like "fetch".
// Workaround is to place json into .js files and then load them via html script tags.
// https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS/Errors/CORSRequestNotHttp
files["skillcalc"] = {
    "title": "skillcalc.txt",
    "d2rExcel": {
        "freezeColumns": 1
    },
    "overview": "Reference file that defines identifiers for skill scope BBE functions. See <a href=\"../docs/bbe-calc.html\" target=\"_blank\" class=\"reference-link\">BBE/Calc Fields</a>.<br>Each row's position in the file decides what the identifier does: when a BBE expression is compiled, the identifier is turned into the row index, and when it is evaluated, the row index picks a fixed function in the game code (for example row 0 'ln12' = Param1 + Param2 x (level - 1), row 16 'lvl' = skill level, row 20 'toht' = the skill's attack rating bonus). This build has 127 built-in functions (rows 0 to 126). Do not reorder, insert or remove rows: that changes the meaning of every later code. Extra rows past the built-in ones are accepted by the parser but always return 0. You can rename a code, but every calc that uses the old name must be updated. Some codes (m1en, m2ex, m3el, m1rn, m1eo, m1nm and similar) read missile values through $!skilldesc#descmissile#!$ (the 1/2/3 selects the descmissile column).<br>Any column field name starting with \"*\" is considered a comment field and is not used by the game.",
    "fields": [
        {
            "name": "code",
            "description": "4 letter abbreviation for the identifier (up to 4 characters). It is only the name that BBE expressions use for the function at this row position; the function itself is fixed by the row number.",
            "type": {
                "type": "text",
                "dataLength": 4,
                "memSize": 32
            }
        }
    ]
}
// To let users open the HTML files directly without a local server, we need to eliminate any CORS requests like "fetch".
// Workaround is to place json into .js files and then load them via html script tags.
// https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS/Errors/CORSRequestNotHttp
files["misscalc"] = {
    "title": "misscalc.txt",
    "d2rExcel": {
        "freezeColumns": 1
    },
    "overview": "Reference file that defines identifiers for missile scope BBE functions. See <a href=\"../docs/bbe-calc.html\" target=\"_blank\" class=\"reference-link\">BBE/Calc Fields</a>.<br>Each row's position in the file decides what the identifier does: the identifier is compiled into its row index, and the row index picks a fixed function in the game code (rows 0-4 = the missile's Param1-Param5, 5-9 = CltParam1-5, 10-12 = sHitPar1-3, 13-15 = cHitPar1-3, 16-17 = dParam1-2, 18 = level, 19-27 = missile elemental/physical damage values, 28 = Range calc, 29-42 = linear and diminishing Param/HitPar pairs, 43 = CltCalc1, 44 = SrvCalc1, 45 = Radius calc, 46 = an internal value). This build has 47 built-in functions (rows 0 to 46). Do not reorder, insert or remove rows; extra rows always return 0. The functions return 0 when they are evaluated on a unit that is not a missile.<br>Any column field name starting with \"*\" is considered a comment field and is not used by the game.",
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
// To let users open the HTML files directly without a local server, we need to eliminate any CORS requests like "fetch".
// Workaround is to place json into .js files and then load them via html script tags.
// https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS/Errors/CORSRequestNotHttp
files["sounds"] = {
    "title": "sounds.txt",
    "overview": "This file controls settings for all sounds in the game. The first row is reserved as the \"none\" sound. Time based fields ($!#Fade In!$, $!#Fade Out!$, $!#Delay!$, $!#Duration!$, $!#Compound!$) are measured in sound ticks, where 25 ticks equal 1 second. Any column field name starting with \"*\" is considered a comment field and is not used by the game.",
    "d2rExcel": {
        "freezeColumns": 2
    },
    "fields": [
        {
            "name": "Sound",
            "description": "Defines the unique name ID for the sound, which is how other files can reference the sound (maximum 47 characters). The first row (index 0) acts as the \"none\" sound: requests to play sound index 0 or lower are ignored, and the load-time processing (group, block and redirect setup) skips this row.",
            "type": {
                "type": "text",
                "dataLength": 47,
                "memSize": 16
            }
        },
        {
            "name": "Redirect",
            "description": "Points the sound to the index of another sound in the data file. If this field is not empty, the game will use the redirected sound's settings and file instead of this sound when playing the game in the new graphics mode; in legacy graphics mode the original sound is used. When the graphics mode is toggled, sounds that are already playing are re-resolved. The redirect is only applied if the target is a valid row greater than 0. If a sound is a member of a group (See $!#Group Size!$), the game applies the redirect of the group's base sound and keeps the same position inside the group, so redirect the base sound of a group rather than its members.",
            "type": {
                "type": "reference",
                "dataLength": 47,
                "memSize": 32,
                "file": "sounds",
                "field": "Sound"
            }
        },
        {
            "name": "Channel",
            "description": "Declares which channel the sound is initialized in. This can affect how different volume or sound settings handle this sound. The game stores a hash of this text and uses it to route the sound to the matching audio channel; an empty value means no channel. The controlled player's own footstep sounds (sounds whose name contains \"run\" or \"walk\") are always routed to a fixed internal channel regardless of this field.",
            "type": {
                "type": "text",
                "dataLength": 99,
                "memSize": 0
            }
        },
        {
            "name": "FileName",
            "description": "Defines the file path and name of the sound file to play, relative to the sound folder. The game builds the full path as \"data\\local\" (if $!#IsLocal!$ is enabled), otherwise \"data/hd/global\" (new graphics mode) or \"data\\global\" (legacy graphics mode), followed by \"/MUSIC/\" (if $!#IsMusic!$ is enabled) or \"/SFX/\", followed by this field. Maximum 99 characters.",
            "type": {
                "type": "text",
                "dataLength": 99,
                "memSize": 0
            }
        },
        {
            "name": "IsLocal",
            "description": "Boolean Field. If equals 1, then this sound is considered a localized sound and will change based on the game's localization setting: the file is loaded from the \"data\\local\" folder instead of the global folder. A unit can only play one localized sound at a time: if the unit is already playing a localized sound, a new one is dropped unless $!#Stop Inst!$ is enabled (then the old one is stopped). If equals 0, then ignore this.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "IsMusic",
            "description": "Boolean Field. If equals 1, then the sound is flagged as a music sound, which affects how music related settings handle this sound, and the file is loaded from the \"MUSIC\" folder instead of \"SFX\" (See $!#FileName!$). If equals 0, then ignore this.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "IsAmbientScene",
            "description": "Boolean Field. If equals 1, then the sound is flagged as an ambient scene sound, which affects how the game handles the sound when the player transitions between areas. If equals 0, then ignore this.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "IsAmbientEvent",
            "description": "Boolean Field. If equals 1, then the sound is flagged as an ambient event sound, which affects how the game treats the sound when the player transitions between areas. If equals 0, then ignore this.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "IsUI",
            "description": "Boolean Field. If equals 1, then the sound is flagged as a UI sound, which affects how UI related settings handle this sound. If equals 0, then ignore this.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "Volume Min",
            "description": "Controls the minimum volume of the sound. Uses a range of 0 to 255. If both $!#Volume Min!$ and $!#Volume Max!$ equal 0, then the sound will not play.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "Volume Max",
            "description": "Controls the maximum volume of the sound. If both $!#Volume Min!$ and $!#Volume Max!$ fields differ in value, then the sound will randomly select a volume value in between these values when it is played. Uses a range of 0 to 255.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "Pitch Min",
            "description": "Controls the minimum pitch percentage of the sound (100 = normal pitch). If either $!#Pitch Min!$ or $!#Pitch Max!$ equals 0, then the pitch is 100.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 16
            }
        },
        {
            "name": "Pitch Max",
            "description": "Controls the maximum pitch percentage of the sound. If both $!#Pitch Min!$ and $!#Pitch Max!$ fields differ in value, then the sound will randomly select a pitch value in between these values when it is played.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 16
            }
        },
        {
            "name": "Group Size",
            "description": "Defines a sound Group by declaring a size value. When the sound has this value greater than 0, then this sound is declared as the group's base sound. Any link to use a sound should use the base sound, to signify that the game should use this group of sounds. This field's value controls the number of sounds indexed after base sound that should be added to the group. For example, if the sound has a $!#Group Size!$ value equal to 5, then this sound is declared as the group's base sound, and the next 4 sounds indexed after this base sound will be added to the group.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "Group Weight",
            "description": "Controls the chance to pick the sound when it is part of a group with other sounds. This value controls a weighted random chance, meaning that all related sounds have their weights added together for a total chance and each sound's weight value is rolled against that total value to determine if the sound is successfully picked. The higher this value, the more likely the sound will be picked. If all sounds in the group have a $!#Group Weight!$ of 0, then the game picks a random sound from the group instead, avoiding a repeat of the last 1 or 2 sounds played from that group. This is only used when the sound is part of a group (See $!#Group Size!$).",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "Loop",
            "description": "Boolean Field. If equals 1, then the sound will replay itself after it finishes playing. If equals 0, then the sound will only play once.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "Fade In",
            "description": "Controls how long to gradually increase the sound's volume starting from 0 when the sound starts playing. Measured in sound ticks: the sound system advances 1 tick every 40 milliseconds, so 25 ticks equal 1 second (1 tick = 1 game frame).",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "Fade Out",
            "description": "Controls how long to gradually decrease the sound's volume to 0 when the sound stops playing. Measured in sound ticks: the sound system advances 1 tick every 40 milliseconds, so 25 ticks equal 1 second (1 tick = 1 game frame).",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "Defer Inst",
            "description": "Boolean Field. If equals 1, then when a duplicate instance of this sound plays the game will stop that request (the new sound is not played). A duplicate is any sound of the same group (See $!#Group Size!$) that is already playing on the same unit. If equals 0, then ignore this.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "Stop Inst",
            "description": "Boolean Field. If equals 1, then when a duplicate instance of this sound plays the previous instance of the sound will stop and the new instance of the sound will play. A duplicate is any sound of the same group (See $!#Group Size!$) already playing on the same unit; the oldest such instance is stopped. If equals 0, then ignore this.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "Duration",
            "description": "Controls the length of time to play the sound. When the sound has been playing for this length of time, then the sound will stop. If this equals 0, then ignore this functionality. Measured in sound ticks: the sound system advances 1 tick every 40 milliseconds, so 25 ticks equal 1 second (1 tick = 1 game frame).",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 16
            }
        },
        {
            "name": "Compound",
            "description": "Controls the game tick time limit for when a sound can join in playing based on the previous sound played in the Group. When this sound is requested while another sound from the same group is already playing and that sound started no more than this many sound ticks ago, then the request is merged into the sound that is already playing instead of starting a new one. A negative value means the request is always merged while any sound of the group is playing. If equals 0, then the sound will not be compounded. Measured in sound ticks: the sound system advances 1 tick every 40 milliseconds, so 25 ticks equal 1 second (1 tick = 1 game frame).",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 16
            }
        },
        {
            "name": "Falloff",
            "description": "Defines the range of falloff for hearing the sound, based on distance. Uses a code to determine the range value presets. The minimum and maximum distance of each preset are read from the \"falloffdimensions\" list in data/hd/global/excel/soundsettings.json (the values in the table below are the shipped defaults). Between the minimum and maximum distance the volume decreases linearly. If the value is negative or not a valid preset, then preset 1 (Medium) is used.",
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
                    "Code",
                    "Name",
                    "Description"
                ],
                [
                    "0",
                    "Short",
                    "Falloff range is 60 to 400 pixels"
                ],
                [
                    "1",
                    "Medium",
                    "Falloff range is 60 to 700 pixels"
                ],
                [
                    "2",
                    "Large",
                    "Falloff range is 200 to 1000 pixels"
                ],
                [
                    "3",
                    "Ambient",
                    "Falloff range is 400 to 1500 pixels"
                ],
                [
                    "4",
                    "Voice",
                    "Falloff range is 2000 pixels (no falloff)"
                ]
            ]
        },
        {
            "name": "LFEMix",
            "description": "Controls the percentage (out of 100) of the sound's Low-Frequency Effects channel.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 16
            }
        },
        {
            "name": "3dSpread",
            "description": "Controls the 3D spread angle of the sound. This only works if the sound is considered a 3D sound (See $!#Is2D!$); it is ignored when $!#Is2D!$ is enabled. The value is read as an unsigned 16-bit number (0 to 65535).",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 16
            }
        },
        {
            "name": "Priority",
            "description": "Controls which if the sound should play before other sounds when too many sounds are playing at once. This value is compared to the priority value of other sounds, and the sound that has the higher priority will play first. Sounds belonging to the player will get an increased priority value of 80.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "Stream",
            "description": "Boolean Field. If equals 1, then the sound will be file streamed into the game when called to play. If equals 0, then the entire sound will be loaded into the game before playing.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "Is2D",
            "description": "Boolean Field. If equals 1, then the sound is considered a 2D sound and will not have 3D spread settings. If equals 0, then the sound is considered a 3D sound and will use the 3D spread settings.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "Tracking",
            "description": "Boolean Field. If equals 1, then the sound will track a unit and will update its position to follow that unit. If equals 0, then the sound will not move and will be stationary.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "Solo",
            "description": "Boolean Field. If equals 1, then reduce the volume of other sounds while this sound is playing: the volume of all sounds that do not have Solo set fades down to 70% while it plays and fades back to 100% afterwards. If equals 0, then ignore this.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "Music Vol",
            "description": "Boolean Field. If equals 1, then the sound's volume will be affected by the music volume in the game options menu. If equals 0, then ignore this.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "Block #",
            "altNames": [
                "Block 1",
                "Block 2",
                "Block 3"
            ],
            "description": "Defines an offset time value in the sound. If this sound is used in a Sound Environment (See $!SoundEnviron!$) then these fields control when to periodically update the current song sound to an offset. If this sound is not used in a Sound Environment and only $!#Block 1!$ is used and the sound is not streamed (See $!#Stream!$), then this block value is used as the time in the sound where looping starts. The game counts blocks in order until the first one that equals -1, so unused blocks must be set to -1 (an empty field is read as 0, which counts as a used block).",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "HDOptOut",
            "description": "Boolean Field. Used for sound groups (See $!#Group Size!$): if equals 1, then this sound is excluded from the random group selection when the game's HD sound variations option is disabled. With HD sound variations enabled (the default), this flag has no effect. If equals 0, then ignore this.",
            "type": {
                "type": "boolean",
                "dataLength": 0,
                "memSize": 0
            }
        },
        {
            "name": "Delay",
            "description": "Adds a delay to the starting tick of the sound when the sound starts playing. Measured in sound ticks: the sound system advances 1 tick every 40 milliseconds, so 25 ticks equal 1 second (1 tick = 1 game frame).",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 8
            }
        },
        {
            "name": "Magic Number",
            "description": "The magic number in the last column is the index of the last SD sound. Laboratory reads this for its sound tool.",
            "type": {
                "type": "comment",
                "dataLength": 0,
                "memSize": 0
            }
        }
    ]
}
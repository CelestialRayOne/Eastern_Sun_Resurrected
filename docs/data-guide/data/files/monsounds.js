// To let users open the HTML files directly without a local server, we need to eliminate any CORS requests like "fetch".
// Workaround is to place json into .js files and then load them via html script tags.
// https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS/Errors/CORSRequestNotHttp
files["monsounds"] = {
    "title": "monsounds.txt",
    "referenceFiles": [
        "MonMode"
    ],
    "d2rExcel": {
        "freezeColumns": 1
    },
    "overview": "This file controls the sounds that play for each of a monster's actions.<br>Any column field name starting with \"*\" is considered a comment field and is not used by the game.",
    "fields": [
        {
            "name": "Id",
            "description": "Defines the unique name ID for the monster sound",
            "type": {
                "type": "text",
                "dataLength": 47,
                "memSize": 16
            }
        },
        {
            "name": "Attack#",
            "altNames": [
                "Attack1",
                "Attack2"
            ],
            "description": "Play this sound when the monster performs Attack 1 and Attack 2, respectively.",
            "type": {
                "type": "reference",
                "dataLength": 47,
                "memSize": 32,
                "file": "sounds",
                "field": "Sound"
            }
        },
        {
            "name": "Weapon#",
            "altNames": [
                "Weapon1",
                "Weapon2"
            ],
            "description": "Play this sound when the monster performs Attack 1 and Attack 2, respectively. This acts as an extra sound that can play with the corresponding $!#Attack#!$ sounds. It is played every time the attack animation starts, regardless of the $!#Att#Prb!$ roll.",
            "type": {
                "type": "reference",
                "dataLength": 47,
                "memSize": 32,
                "file": "sounds",
                "field": "Sound"
            }
        },
        {
            "name": "Att#Del",
            "altNames": [
                "Att1Del",
                "Att2Del"
            ],
            "description": "Controls the amount of game frames to delay playing the corresponding $!#Attack#!$ sounds.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "Wea#Del",
            "altNames": [
                "Wea1Del",
                "Wea2Del"
            ],
            "description": "Controls the amount of animation frames to delay playing the corresponding $!#Weapon#!$ sounds. The delay is scaled by the monster's current animation speed.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "Att#Prb",
            "altNames": [
                "Att1Prb",
                "Att2Prb"
            ],
            "description": "Controls the percent chance (out of 100) to play the corresponding $!#Attack#!$ sounds. A value of 100 or more always plays the sound. Otherwise the sound is also skipped if any monster sound was started less than 15 frames before.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "Wea#Vol",
            "altNames": [
                "Wea1Vol",
                "Wea2Vol"
            ],
            "description": "Controls the volume of the corresponding $!#Weapon#!$ sounds. Uses a range between 0 to 255, where 255 is the maximum volume.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "HitSound",
            "description": "Play this sound when the monster gets hit or knocked back.",
            "type": {
                "type": "reference",
                "dataLength": 47,
                "memSize": 32,
                "file": "sounds",
                "field": "Sound"
            }
        },
        {
            "name": "DeathSound",
            "description": "Play this sound when the monster dies.",
            "type": {
                "type": "reference",
                "dataLength": 47,
                "memSize": 32,
                "file": "sounds",
                "field": "Sound"
            }
        },
        {
            "name": "HitDelay",
            "description": "Controls the amount of game frames to delay playing the $!#HitSound!$ sound",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "DeaDelay",
            "description": "Controls the amount of game frames to delay playing the $!#DeathSound!$ sound",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "Skill#",
            "altNames": [
                "Skill1",
                "Skill2",
                "Skill3",
                "Skill4"
            ],
            "description": "Play this sound when the monster enters the corresponding Skill mode animation ($!#Skill1!$ for S1, $!#Skill2!$ for S2, $!#Skill3!$ for S3, $!#Skill4!$ for S4).",
            "type": {
                "type": "reference",
                "dataLength": 47,
                "memSize": 32,
                "file": "sounds",
                "field": "Sound"
            }
        },
        {
            "name": "Footstep",
            "description": "Play this sound while the monster is walking or running.",
            "type": {
                "type": "reference",
                "dataLength": 47,
                "memSize": 32,
                "file": "sounds",
                "field": "Sound"
            }
        },
        {
            "name": "FootstepLayer",
            "description": "Play this sound while the monster is walking or running. This acts as an extra sound that can play with the $!#Footstep!$ sound, with the chance defined by $!#FsPrb!$.",
            "type": {
                "type": "reference",
                "dataLength": 47,
                "memSize": 32,
                "file": "sounds",
                "field": "Sound"
            }
        },
        {
            "name": "FsCnt",
            "description": "Controls the footstep count which is used to determine how often to play the $!#Footstep!$ and $!#FootstepLayer!$ sound: the number of footsteps per walk/run animation cycle. A higher value would mean that the sounds would play more often. A value of 0 disables footstep sounds for the monster.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "FsOff",
            "description": "Controls the footstep offset, which shifts at which animation frame within each step interval the $!#Footstep!$ and $!#FootstepLayer!$ sounds are played. It does not change how often they play.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "FsPrb",
            "description": "Controls the probability to play the $!#FootstepLayer!$ sound, with a random chance out of 100. The $!#Footstep!$ sound is always played.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "Neutral",
            "description": "Play this sound while the monster is in Neutral, Walk, or Run mode. Also play this sound while the monster is in Skill1 mode if its $!monstats#BaseId!$ is \"vulture1\", and while it is in Skill4 mode if its $!monstats#BaseId!$ is \"batdemon1\". When allowed, the sound has a 1 in 15 chance to start each time it is checked, and a random global pause is kept between neutral sounds of all monsters.",
            "type": {
                "type": "reference",
                "dataLength": 47,
                "memSize": 32,
                "file": "sounds",
                "field": "Sound"
            }
        },
        {
            "name": "NeuTime",
            "description": "Controls the minimum amount of game frames that must pass since this monster last played any of its sounds (and since it last started its $!#Neutral!$ sound) before the $!#Neutral!$ sound can be played again. Even when this delay has passed, the Neutral sound only has a 1 in 15 chance to play on each check, only while the monster is in its Neutral, Walk or Run mode, and the game also waits a random 30 to 90 frames between the Neutral sounds of all monsters.",
            "type": {
                "type": "int",
                "dataLength": 0,
                "memSize": 32
            }
        },
        {
            "name": "Init",
            "description": "Play this sound when the monster spawns and is not dead and is not playing its Neutral sound.",
            "type": {
                "type": "reference",
                "dataLength": 47,
                "memSize": 32,
                "file": "sounds",
                "field": "Sound"
            }
        },
        {
            "name": "Taunt",
            "description": "Play this sound when the server requests that the monster should play its Taunt. This is typically used for quest or story related moments.",
            "type": {
                "type": "reference",
                "dataLength": 47,
                "memSize": 32,
                "file": "sounds",
                "field": "Sound"
            }
        },
        {
            "name": "Flee",
            "description": "Play this sound when the monster is told to flee. This depends on when the monster AI is told to play this sound.",
            "type": {
                "type": "reference",
                "dataLength": 47,
                "memSize": 32,
                "file": "sounds",
                "field": "Sound"
            }
        },
        {
            "name": "CvtMo#",
            "altNames": [
                "CvtMo1",
                "CvtMo2",
                "CvtMo3"
            ],
            "description": "This is used to convert the mode for playing the sound. This field defines the original mode that the monster is using. Uses a $!MonMode#code!$.",
            "type": {
                "type": "reference",
                "dataLength": 4,
                "memSize": 8,
                "file": "MonMode",
                "field": "code"
            },
            "appendField": {
                "file": "MonMode",
                "field": "name"
            }
        },
        {
            "name": "CvtSk#",
            "altNames": [
                "CvtSk1",
                "CvtSk2",
                "CvtSk3"
            ],
            "description": "Defines the skill that the monster is using. If the monster uses a specific skill, then the game can change the monster's mode for sound functionalities to another mode to change how sounds are generally handled. Note: in the current code the mode conversion ($!#CvtMo#!$ to $!#CvtTgt#!$) is only applied when this field is empty; when a skill is entered here, the conversion is never applied.",
            "type": {
                "type": "reference",
                "dataLength": 47,
                "memSize": 32,
                "file": "skills",
                "field": "skill"
            }
        },
        {
            "name": "CvtTgt#",
            "altNames": [
                "CvtTgt1",
                "CvtTgt2",
                "CvtTgt3"
            ],
            "description": "Defines the mode to convert the sound to when the monster's mode matches the related $!#CvtMo#!$ field. In this build the conversion is only applied when the related $!#CvtSk#!$ field is blank; if a skill is entered there, the conversion is never applied. This does not actually change the monster's actual mode but only what mode that sounds think the monster is using. Uses a $!MonMode#code!$.",
            "type": {
                "type": "reference",
                "dataLength": 4,
                "memSize": 8,
                "file": "MonMode",
                "field": "code"
            },
            "appendField": {
                "file": "MonMode",
                "field": "name"
            }
        }
    ]
}
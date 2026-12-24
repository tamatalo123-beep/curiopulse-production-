# Episode 001 — What Happens If You Drop a Hammer and a Feather on the Moon?

**Format:** YouTube Shorts, 60 seconds, 1080×1920, 30 fps  
**Story mode:** Visual-first, archival footage + motion graphics, no forced voiceover.  
**Status:** First production draft; review required before publication.

## Download the source footage
From the project root:
`mkdir -p remotion-starter/public`
`curl -L "https://nssdc.gsfc.nasa.gov/planetary/image/AS15_Ham_feath_drop.mp4" -o remotion-starter/public/apollo15-hammer-feather.mp4`

The source file is 82.8 seconds. The composition trims the 20–80 second section so the astronaut's introduction, release, and result are included in the 60-second short.

The clip is NASA archival footage. Keep a visible/description credit and link to the official NASA resource:
https://science.nasa.gov/resource/the-apollo-15-hammer-feather-drop/

## Production notes
- The composition uses the source clip's original audio at reduced volume. Check the final mix and captions before publishing.
- CUPULS is intentionally not shown in this first technical draft because approved master character artwork has not yet been integrated. Add it after the character sheet is approved.
- Review the actual vertical framing, text timing, and archival image quality before publication.

## Render
`cd remotion-starter && npm install && npm run render:apollo15`

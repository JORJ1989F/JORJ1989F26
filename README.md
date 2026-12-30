# Chonk & Slim vs. the Baddies Beta

## December 30, 2026: one copy of each game

Chonk & Slim vs. the Baddies Beta was removed from this repo because it was a duplicate. The same game is in [JORJ1989F10](https://github.com/JORJ1989F/JORJ1989F10), and the library opens it from there.

**Play:** https://jorj1989f.github.io/JORJ1989F26/games/chonk-and-slim-beta/

A rebuilt Beta (version 0.9) of *Chonk & Slim vs. the Baddies*. The original game is unchanged, in JORJ1989F05.

The Beta has its own save. On first start it copies your progress from the original and leaves the original's save alone.

Still being improved: menus, settings, the graphics chooser, characters and sound.

Produced by Jack Orville Rose Jr

## Homerow Post Beta

**Play:** https://jorj1989f.github.io/JORJ1989F26/games/homerow-post-beta/

A plush typing game, version 0.9. The wind has blown the letters off every sign in town, and Ms. Clementine Thimble, a red panda, teaches you to type them back.

- 24 lessons, from F and J to the whole keyboard, each with a short show to watch
- Six typing mini-games, practice, speed tests and a record of every key
- Keyboard, touch and controller. Quick to 4K Ultra

Produced by Jack Orville Rose Jr

## Seamrippers Plush Generator

**Open:** https://jorj1989f.github.io/JORJ1989F26/games/plush-generator/

Sew your own plush in the style of the Seamrippers cast: mix ears, faces, tails, colors, fur and clothes, keep them in a toy box, and save a picture or recipe. Play ten animations and export them: a rigged `.glb` for Godot, `.obj` models, `.jpg` pictures of every pose, and each pose as its own model. `src/build.sh` rebuilds the page (needs esbuild and Python).

Produced by Jack Orville Rose Jr

## The play box, 4K and the F10 menu

Every game page here loads `games/shared/screen.js` first. It starts the game in a box half as wide and half as high as the screen, sets the picture to 4K detail (full screen is 3840 x 2160, the box is its share of that), and lowers the detail by itself if a game runs slow. Phones and tablets fill the screen and keep the game's own detail.

**Big picture** (fills the window) and **Full screen** are buttons under the box, in the top right corner when there is no box, and Alt+Enter works everywhere. A game with its own box tells `screen.js` about it through `window.Box` (`set()` with either `third` or `mode`).

Press F10, or the button under the box, for the options menu (`games/shared/options.js`): more than 200 settings that work in every game. They cover game speed (slow motion to 8x, pause, frame by frame), shaders and filters (2x to 12x upscaling, SuperEagle, 2xSaI, xBR, CRT screens, palettes, art styles; `games/shared/shaders.js`), world mods for 3D games, sound, key and controller remapping, turbo, on-screen readouts, pictures, video recording and presets. Everything starts as the game was made.

Save states are in the same menu: they keep the game's saved progress in slots in your browser, and can be exported to a file and imported again, for one game or for all of them. Loading one restarts the game from that progress.

Adding a game: put `<script src="../shared/screen.js" data-game="folder-name"></script>` straight after `<head>`.

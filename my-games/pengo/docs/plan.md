# Pengo — Game Plan

**Status: Amber said "walnut". First playable version built: all 6 levels +
ending, coloured shapes + Pengo's standing sprite, chiptune made in code.**

## Premise
Pengo the penguin sets out to find a penguin wizard and convince him to help
save his home from climate change. Near the end, a surprise treasure hunt to
collect ingredients for the wizard's dinner.

**Tone:** mostly cozy and funny, some epic moments, not very emotional.

## Pengo's design
Chunky pixel-art penguin: navy body, white belly, big shiny black eyes, orange
beak and feet, brown backpack with a swirly flap and buckle.
Standing sprite: `sprites/pengo-standing-raw.png` (white background, faces
RIGHT, side view — needs keying out before use). Everything else matches this
chunky pixel style. Still to draw: walk, jump, slide, glide.

## Decided: gameplay
- Moves: walk, jump, belly slide (faster), short flap-glide (a few seconds).
- Hazards: cracking ice platforms; polar bears that steal fish; dangerous
  mountain climb in a snowstorm. No other major hazards.
- Collectibles: fish, stored in backpack until eaten. Fish counter in corner.
  Treasure hunt near the end collects the wizard's dinner ingredients.
- Hunger bar in corner, slowly drains. Eat fish to refill.

## Decided: lives
- Start with 3. Each new level gives +1 (lives carry over).
- Lose a life by falling in water (paddle back up) or starving (a fish pops
  into Pengo's hands).
- Either on your last life restarts the level, with 1 free life.

## Decided: personalities
- **Pengo:** playful and brave, but a little bit clumsy.
- **The wizard:** a real drama king. Sarcastic and hilarious.

## Decided: side characters
- **Baby seal:** occasionally pops her head above the water to say "Hello!!"
  or "You're doing great!!"
- **Arctic hare:** works for the wizard.
- **Mermaid:** gives you a strand of her hair in the treasure hunt. When you go
  up to her she says: "Hey, you're Pengo, right? You're basically famous BTW,
  just a heads up...."
- **Snow leopard and her babies:** give you 2 fish for saving their home. The
  wizard's magic saves their home too, so they thank Pengo at the end.
- **Pengo's parents:** congratulate and hug Pengo when he gets back home.

**Meeting the wizard (final script):**
> Pengo: "Wow, it's really you!!"
> Wizard: "Yes, yes. And why have you come to me?"
> Pengo: "Well, you see, Mr Wizard-"
> Wizard: "Wizard? Oh please, call me (full name below)."
> Pengo: "Umm, can I just call you Barry?"
> Barry: ".... fine."
> Pengo: "My home is in danger. Can you help?"
> Barry: "Of course I can help! I'm a wizard, for God's sake. But first, a favour. I'm peckish. Ha, get it? Like, 'peck', cause we're birds? ...Never mind."
> Barry: "Get me 4 ingredients for my dinner. Don't judge me: a handful of magical kelp, a phoenix feather, a strand of mermaid's hair, and a bottle of sunshine. They're all in my garden."
> Pengo: "See you in a sec, Barry!"

After this, the wizard goes by **Barry**.

**The wizard's full name:** Lord Bartholomew Frosttoes Von Flappercus the
102nd, Supreme Sorcerer of Snow, Number 1 Icecream Obsessive In The Arctic
Circle, Keeper Of The Sacred Sesame Seed, Twice-Runner-Up In The Great Glacier
Baking Contest.

## Decided: narrator
The narrator does narrator-y things throughout. His opening speech (start of
level 1):

> Your home is in danger. Your friends and family are dying. Wait, no, don't
> leave the game! Sorry, NOBODY is dying. Can I restart? Okay, deep breaths.
> Here we go. Your name is Pengo the Penguin, and you live with your mum and
> dad in the Arctic. But recently, climate change has been affecting your
> happy lives - your home is melting. But last night, you remembered
> something.... The Great Wizard! Your grandparents have told you many stories
> of him, and now, he might be able to save you! So today, you set off to find
> him in the snowy mountains of FrostbiteIsnoJoke. Also, this might come in
> handy:
>
> Left and right arrow keys to move,
> Up arrow key or space bar to jump,
> Shift while walking to belly slide,
> Shift and up arrow key/space bar to flap-glide,
> Repeatedly click shift to climb (but you won't need that until later),
> And finally, click E key to eat.
>
> Good luck!

## Decided: climate message
A mix of both, but mainly shown through speech (narrator and characters).
Exact lines: to write later.
Some of it is also shown in the world (e.g. melting ice, rising water).

## Decided: music and sound
- Overall: cozy adventure chiptune.
- Big moments: more epic and tense music.
- The wizard gets his own little theme: dramatic, about 5 seconds long.
- Sound effects (must-haves):
  - a cute little munching sound when Pengo eats a fish (DEFINITELY)
  - a crack when an ice floe cracks
  - a splash when Pengo falls in the water
  - a little backpack rustle when a fish goes in or comes out
  - plus lots more (jump, slide, glide, icicle, bear, climb, etc.)

## Decided: controls
- Left / right arrows: move
- Up arrow or space: jump
- Shift while walking: belly slide
- Shift + up arrow / space: flap-glide
- Mountain level: mash Shift to climb
- E: eat a fish

## Decided: levels (6)
1. **Frozen Shore**: Pengo's home. A narrator explains the situation and how
   to play before you set off.
2. **Ice Floes**: hop from floe to floe. Sometimes a floe cracks a little when
   you land on it, and you have 3 seconds to jump to another before it breaks
   and dumps you in the water (lose a life). Most fish of any level, but still
   not many.
3. **Tabular Iceberg**: travel all the way across. Belly sliding is key and
   saves lots of time. Small ice chunks and holes to jump over. The polar bears
   attack here, and you can escape them.
4. **Icy Cave**: icicles hang overhead and one falls every few seconds. Dodge
   them. Getting hit by an icicle loses a life.
5. **Mountain**: a snowstorm rages as Pengo climbs the wizard's mountain.
   Mash SHIFT as fast as you can to climb against the storm. Not fast enough
   and you fall to the bottom of the cliff (with a little parachute) and
   restart the level. This does NOT cost a life.
6. **Ingredient Collection**: the wizard meets Pengo and agrees to save his
   home, but asks a favour first: collect 4 ingredients for his dinner, all
   found in the wizard's garden:
   - a handful of magical kelp
   - a phoenix's feather
   - a strand of mermaid's hair
   - a bottle of sunshine

   The dinner is just because the wizard is a bit hungry. It has nothing to
   do with the magic.

**End scene:** Pengo arrives home and the wizard does his magic, restoring
peace and safety to his home.

Note: ways to lose a life are now water, starving, and icicles.

## Decided: numbers
| Thing | Number |
|---|---|
| Glide length | 3 seconds, then takes 5 seconds to recharge |
| Hunger | Full bar drains in 6 minutes |
| One fish | Fills 25% (1/4) of the hunger bar |
| Polar bears steal | Half your fish, rounded down (0 fish = no polar bears) |
| Lives cap | None |
| Icicles | One falls every 3 seconds, with a little wobble first as a warning |

## Still to do later
- Exact climate-message lines for the characters.
- The rest of the sound effects (jump, slide, glide, icicle, bear, climb...).
- Sprites: Pengo's other poses (walk, jump, slide, glide), the wizard, the
  polar bears, the side characters, and the levels. Drawn in Pengo's chunky
  pixel style unless Amber uploads her own.

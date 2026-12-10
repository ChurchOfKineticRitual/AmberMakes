// ===== SETTINGS (change these!) =====
const SETTINGS = {
    // Pengo
    walkSpeed: 220,
    slideSpeed: 420,            // belly slide (hold SHIFT while walking)
    jumpPower: -500,
    gravity: 900,
    glideSeconds: 3,            // how long one flap-glide lasts
    glideRechargeSeconds: 5,    // how long the glide takes to fill back up
    glideFallSpeed: 70,         // lower = floatier glide

    // Hunger and fish
    hungerDrainMinutes: 6,      // a full hunger bar empties in this many minutes
    fishFillsHunger: 25,        // % of the hunger bar one fish fills
    startFish: 0,

    // Lives
    startLives: 3,
    livesPerNewLevel: 1,
    livesCap: 0,                // 0 = no cap

    // Hazards
    floeCrackSeconds: 3,        // time to jump off a cracking ice floe
    bearSpeed: 300,             // faster than walking, slower than sliding
    icicleEverySeconds: 3,
    icicleWobbleSeconds: 0.6,   // the warning wobble before an icicle drops

    // Mountain climb
    mountainHeight: 1500,
    climbPerPress: 16,          // how far one SHIFT press climbs
    stormPull: 45,              // how hard the storm drags you down
    gustPull: 95,               // how hard a gust drags you down
    slipDistance: 160,          // slip this far below your best and you fall

    // Sound
    soundOn: true,
    soundVolume: 0.5,
    musicOn: true,
    musicVolume: 0.35,

    // Dialogue
    textSpeed: 55,              // letters per second

    // Testing: change to jump straight to a level (1-6, 7 = the ending)
    startLevel: 1
};

// ===== WORDS (change what everyone says!) =====
const WORDS = {
    intro: [
        ['Narrator', 'Your home is in danger. Your friends and family are dying.'],
        ['Narrator', "Wait, no, don't leave the game! Sorry, NOBODY is dying. Can I restart? Okay, deep breaths. Here we go."],
        ['Narrator', 'Your name is Pengo the Penguin, and you live with your mum and dad in the Arctic. But recently, climate change has been affecting your happy lives - your home is melting.'],
        ['Narrator', 'But last night, you remembered something.... The Great Wizard! Your grandparents have told you many stories of him, and now, he might be able to save you!'],
        ['Narrator', 'So today, you set off to find him in the snowy mountains of FrostbiteIsnoJoke. Also, this might come in handy:'],
        ['Narrator', 'Left and right arrow keys to move,\nUp arrow key or space bar to jump,\nShift while walking to belly slide,\nShift and up arrow key/space bar to flap-glide,'],
        ['Narrator', "Repeatedly click shift to climb (but you won't need that until later),\nAnd finally, click E key to eat.\n\nGood luck!"],
        ['Mum', 'Be careful out there, Pengo!'],
        ['Dad', "And don't forget to eat your fish!"]
    ],
    fishTip: [
        ['Narrator', 'Ooh, a fish! Fish go in your backpack. When your hunger bar (top right) gets low, press E to eat one.']
    ],
    floes: [
        ['Narrator', "Level 2: the Ice Floes. Some of these floes are a bit... crunchy. If one cracks, you've got 3 seconds to get off it. No pressure. (Some pressure.)"]
    ],
    iceberg: [
        ['Narrator', "A tabular iceberg! It's flat, it's huge, and it's perfect for belly sliding. Hold SHIFT while walking."],
        ['Narrator', 'Also, there may or may not be polar bears. (There are polar bears.)']
    ],
    cave: [
        ['Narrator', 'Oh, god, cave? Really? Yikes, looks like Amber really hates us, huh?'],
        ['Narrator', "OKAY, I'M OUT. Just watch for the wobble before the fall, K? See ya!!", 'icicleDrop']
    ],
    mountain: [
        ['Narrator', "The wizard's mountain. In a snowstorm. Of course it is."],
        ['Narrator', 'MASH SHIFT as fast as you can to climb! Slow down too much and the wind wins. Watch out for gusts!']
    ],
    wizardMeet: [
        ['Narrator', 'At the top of the mountain, Pengo finds... a garden? With a tower in it. And a very dramatic-looking penguin.'],
        ['Pengo', "Wow, it's really you!!"],
        ['Wizard', 'Yes, yes. And why have you come to me?'],
        ['Pengo', 'Well, you see, Mr Wizard-'],
        ['Wizard', 'Wizard? Oh please, call me Lord Bartholomew Frosttoes Von Flappercus the 102nd, Supreme Sorcerer of Snow, Number 1 Icecream Obsessive In The Arctic Circle, Keeper Of The Sacred Sesame Seed, Twice-Runner-Up In The Great Glacier Baking Contest.', 'wizardTheme'],
        ['Pengo', 'Umm, can I just call you Barry?'],
        ['Barry', '.... fine.'],
        ['Pengo', 'My home is in danger. Can you help?'],
        ['Barry', "Of course I can help! I'm a wizard, for God's sake. But first, a favour. I'm peckish. Ha, get it? Like, 'peck', cause we're birds? ...Never mind."],
        ['Barry', "Get me 4 ingredients for my dinner. Don't judge me: a handful of magical kelp, a phoenix feather, a strand of mermaid's hair, and a bottle of sunshine. They're all in my garden."],
        ['Pengo', 'See you in a sec, Barry!'],
        ['Arctic Hare', "I work for His Lordship. The garden's that way. Good luck... he's been like this ALL week."]
    ],
    mermaid: [
        ['Mermaid', "Hey, you're Pengo, right? You're basically famous BTW, just a heads up...."],
        ['Pengo', 'Could I have a strand of your hair? It is for a wizard. For his dinner.'],
        ['Mermaid', 'Ew. But okay. Anything for a celebrity.']
    ],
    wizardDone: [
        ['Barry', 'Kelp! Feather! Hair! Sunshine! Oh, you magnificent little penguin. Dinner is SERVED.'],
        ['Barry', 'Now. A deal is a deal. Let us go and save your home... DRAMATICALLY.']
    ],
    ending1: [
        ['Narrator', 'And so, Pengo returned home. With a wizard. Who insisted on making an entrance.']
    ],
    ending2: [
        ['Barry', 'Stand back! Behold the magnificence of... ME! ...And also the magic.', 'wizardTheme']
    ],
    ending3: [
        ['Narrator', 'The water went down. The ice grew back, thick and strong. Pengo\'s home was safe!'],
        ['Mum', 'Pengo! You did it! Come here, you!'],
        ['Dad', "We're so proud of you! *big squishy hug*"]
    ],
    ending4: [
        ['Snow Leopard', "Thank you, Pengo! The wizard's magic saved our home too. Here, two fish for the hero!"]
    ],
    ending5: [
        ['Narrator', 'And so Pengo\'s home was safe again. The ice was thick, the fish were plentiful, and the wizard went home to eat his dinner.'],
        ['Narrator', 'Which was, frankly, a very weird dinner.']
    ],
    seal: ['Hello!!', "You're doing great!!"],
    restartLives: [
        ['Narrator', "Out of lives! Don't worry, here's 1 free life. Let's try that level again."]
    ],
    restartParachute: [
        ['Narrator', 'Wheeeee! ...Okay. Back to the bottom. Deep breaths, and MASH that SHIFT key!']
    ]
};

const SPEAKER_COLOURS = {
    'Narrator': '#ffd166', 'Pengo': '#8ecbff', 'Wizard': '#c9a6ff',
    'Lord Bartholomew': '#c9a6ff', 'Barry': '#c9a6ff', 'Mum': '#ffb3c7', 'Dad': '#9fe0ff',
    'Arctic Hare': '#e8e8e8', 'Mermaid': '#7cf0d0', 'Snow Leopard': '#ffe6a8'
};

const COL = {
    snow: 0xdcebf7, snowTop: 0xffffff,
    floe: 0xb5dcf5, floeTop: 0xe6f6ff,
    chunk: 0xcde8fb,
    caveIce: 0x6f8fb8, caveTop: 0xa9c8ec, caveRock: 0x263452,
    grass: 0x3f7f52, grassTop: 0x7fd88f,
    lily: 0x5fcf6f, rock: 0x7a7f8f, glass: 0xa8e6ff,
    water: 0x1f5f9e, waterTop: 0x7fc4ff
};

// ===== GAME CONFIG =====
const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#1a1a2e',
    parent: 'game',
    scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH },   // shrinks to fit small windows
    physics: {
        default: 'arcade',
        arcade: { gravity: { y: SETTINGS.gravity }, debug: false }
    },
    scene: { preload, create, update }
};

const game = new Phaser.Game(config);

// ===== SAVED BETWEEN LEVELS =====
let state = freshState();

function freshState() {
    return {
        level: SETTINGS.startLevel,
        lives: SETTINGS.startLives,
        fish: SETTINGS.startFish,
        hunger: 100,
        snap: null,             // fish/hunger at the start of the level
        restartReason: null,
        isNewLevel: false
    };
}

// ===== THIS LEVEL ONLY =====
let scene, player, platforms, cursors, keys;
let solids, pickups, floes, bears, icicles, triggers, sealSpots;
let worldW, waterY, hasWater, endX, levelMode, leaving;
let facing, slideMomentum, gliding, glideLeft, glideLocked, waitJumpRelease;
let busy, invuln, lastSafe, dlg, hud, music, climb, garden, ending;
let icicleTimer, sealTimer, chaseActive, snowFlakes, pauseMenu;

const LEVELS = {
    1: { name: 'Frozen Shore', bg: '#3f78b5', music: 'cozy', seal: true, build: buildShore, intro: () => WORDS.intro },
    2: { name: 'Ice Floes', bg: '#33679e', music: 'cozy', seal: true, build: buildFloes, intro: () => WORDS.floes },
    3: { name: 'Tabular Iceberg', bg: '#4b84ba', music: 'cozy', seal: true, build: buildIceberg, intro: () => WORDS.iceberg },
    4: { name: 'Icy Cave', bg: '#121a2e', music: 'cave', seal: false, build: buildCave, intro: () => WORDS.cave },
    5: { name: 'The Mountain', bg: '#6d7d92', music: 'tense', seal: false, build: buildMountain, intro: () => WORDS.mountain },
    6: { name: "The Wizard's Garden", bg: '#2a2350', music: 'cozy', seal: false, build: buildGarden, intro: () => WORDS.wizardMeet },
    7: { name: 'Home', bg: '#3f78b5', music: 'cozy', seal: false, build: buildEnding, intro: null }
};

// ===== PRELOAD =====
function preload() {
    this.load.image('pengo', 'sprites/pengo.png');   // faces RIGHT
}

// ===== CREATE =====
function create() {
    scene = this;
    this.physics.resume();
    makeTextures(this);
    resetLevelVars();

    const L = LEVELS[state.level];
    this.cameras.main.setBackgroundColor(L.bg);

    cursors = this.input.keyboard.createCursorKeys();
    keys = {
        e: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.E),
        enter: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.ENTER),
        r: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.R)
    };
    pressed = {};
    this.input.keyboard.on('keydown', ev => { if (!ev.repeat) pressed[ev.code] = true; });

    platforms = this.physics.add.staticGroup();
    if (!state.snap) state.snap = { fish: state.fish, hunger: state.hunger, lives: state.lives };

    L.build(this);
    if (L.seal) computeSealSpots();

    makeHud(this);
    this.cameras.main.fadeIn(400);
    startMusic(L.music);
    this.time.delayedCall(450, () => startLevelText(L));
}

function resetLevelVars() {
    solids = []; pickups = []; floes = []; bears = []; icicles = []; triggers = []; sealSpots = [];
    worldW = 800; waterY = 530; hasWater = false; endX = 0; levelMode = 'platform'; leaving = false;
    facing = 1; slideMomentum = false; gliding = false;
    glideLeft = SETTINGS.glideSeconds; glideLocked = false; waitJumpRelease = false;
    busy = false; invuln = 0; lastSafe = { x: 100, y: 400 }; dlg = null; hud = null;
    music = null; climb = null; garden = null; ending = null;
    icicleTimer = 0; sealTimer = 8; chaseActive = false; snowFlakes = []; pauseMenu = null;
}

function startLevelText(L) {
    if (state.restartReason) {
        const lines = state.restartReason === 'parachute' ? WORDS.restartParachute : WORDS.restartLives;
        state.restartReason = null;
        say(lines, afterIntro);
        return;
    }
    if (state.level <= 6) banner('Level ' + state.level + ': ' + L.name, 1800);
    if (state.isNewLevel) {
        state.isNewLevel = false;
        if (state.level <= 6) {
            scene.time.delayedCall(700, () => { hudPop('+1 life!'); sfx('lifeUp'); });
        }
    }
    if (L.intro) say(L.intro(), afterIntro);
    else afterIntro();
}

function afterIntro() {
    if (levelMode === 'climb') startCountdown();
    if (levelMode === 'cutscene') playEnding();
}

// ===== UPDATE (runs every frame) =====
function update(time, delta) {
    const dt = Math.min(delta, 50) / 1000;
    tickMusic();
    const tap = readTaps();

    if (pauseMenu) { updatePause(tap); return; }
    if (tap.esc && !leaving && levelMode !== 'done') { openPause(); return; }
    if (dlg) { updateDialogue(dt, tap); updateHud(); return; }
    if (levelMode === 'done') { if (tap.r) playAgain(); return; }
    if (busy || leaving || levelMode === 'cutscene') { updateHud(); return; }

    updateHunger(dt);
    if (busy) return;
    handleEat(tap);

    if (levelMode === 'climb') {
        updateClimb(dt, tap, time);
        updateSnow(dt);
        updateHud();
        return;
    }

    updatePlayer(dt, tap, time);
    updatePickups();
    updateFloes(dt);
    updateBears(dt);
    updateIcicles(dt);
    updateSeal(dt);
    updateTriggers();
    updateGarden();

    if (invuln > 0) {
        invuln -= dt;
        player.alpha = (invuln > 0 && Math.floor(invuln * 12) % 2 === 0) ? 0.35 : 1;
    }
    if (hasWater && player.y > waterY + 25) loseLife('water');
    else if (endX && player.x > endX) nextLevel();

    updateHud();
}

// Key presses are caught as they happen, so even very quick taps
// (like mashing SHIFT on the mountain) are never missed
let pressed = {};

function readTaps() {
    const tap = {
        up: !!pressed.ArrowUp, space: !!pressed.Space,
        shift: !!(pressed.ShiftLeft || pressed.ShiftRight),
        e: !!pressed.KeyE, enter: !!(pressed.Enter || pressed.NumpadEnter), r: !!pressed.KeyR,
        esc: !!pressed.KeyP, n: !!pressed.KeyN
    };
    pressed = {};
    return tap;
}

// ===== PENGO =====
function makePlayer(x, y) {
    player = scene.physics.add.image(x, y, 'pengo').setDepth(4);
    player.body.setSize(28, 46);
    player.body.setOffset(10, 9);
    player.body.setCollideWorldBounds(true);
    scene.physics.world.setBounds(0, 0, worldW, 700);
    scene.physics.add.collider(player, platforms, onTouchPlatform);
    scene.cameras.main.setBounds(0, 0, worldW, 600);
    scene.cameras.main.startFollow(player, true, 0.12, 0.12);
    lastSafe = { x: x, y: y };
}

function updatePlayer(dt, tap, time) {
    const body = player.body;
    const onGround = body.blocked.down || body.touching.down;
    const left = cursors.left.isDown, right = cursors.right.isDown;
    const jumpHeld = cursors.up.isDown || cursors.space.isDown;
    if (waitJumpRelease && !jumpHeld) waitJumpRelease = false;
    const jumpTap = (tap.up || tap.space) && !waitJumpRelease;

    const dir = left ? -1 : (right ? 1 : 0);
    if (dir) facing = dir;

    const sliding = cursors.shift.isDown && dir !== 0 && onGround;
    if (onGround) slideMomentum = sliding;

    let speed = SETTINGS.walkSpeed;
    if (sliding || (!onGround && slideMomentum)) speed = SETTINGS.slideSpeed;
    body.setVelocityX(dir * speed);

    if (jumpTap && onGround) {
        body.setVelocityY(SETTINGS.jumpPower);
        sfx('jump');
    }

    // Flap-glide: SHIFT + jump held while in the air
    const wantGlide = !onGround && cursors.shift.isDown && jumpHeld && body.velocity.y > -60;
    gliding = false;
    if (wantGlide && !glideLocked && glideLeft > 0) {
        gliding = true;
        glideLeft -= dt;
        if (body.velocity.y > SETTINGS.glideFallSpeed) body.setVelocityY(SETTINGS.glideFallSpeed);
        if (glideLeft <= 0) { glideLeft = 0; glideLocked = true; }
    } else {
        glideLeft = Math.min(SETTINGS.glideSeconds,
            glideLeft + dt * SETTINGS.glideSeconds / SETTINGS.glideRechargeSeconds);
        if (glideLocked && glideLeft >= SETTINGS.glideSeconds) glideLocked = false;
    }

    // Poses (just tilting the one sprite for now)
    player.setFlipX(facing < 0);
    if (sliding) player.angle = 90 * facing;
    else if (gliding) player.angle = Math.sin(time * 0.03) * 14;
    else if (onGround && dir) player.angle = Math.sin(time * 0.025) * 7;
    else if (!onGround) player.angle = 8 * facing;
    else player.angle = 0;
}

function onTouchPlatform(p, plat) {
    if (!player.body.touching.down && !player.body.blocked.down) return;
    if (player.body.bottom > plat.body.top + 6) return;     // only when standing on top
    if (plat.cracky) {
        if (!plat.cracking && !plat.broken) startCrack(plat);
        return;
    }
    const x = Phaser.Math.Clamp(player.x, plat.body.left + 18, plat.body.right - 18);
    lastSafe = { x: x, y: plat.body.top - 28 };
}

// ===== HUNGER, EATING, LIVES =====
function updateHunger(dt) {
    state.hunger -= dt * 100 / (SETTINGS.hungerDrainMinutes * 60);
    if (state.hunger <= 0) {
        state.hunger = 0;
        loseLife('starve');
    }
}

function handleEat(tap) {
    if (!tap.e) return;
    const px = player.x, py = player.y - 50;
    if (state.fish <= 0) { floatText(px, py, 'No fish!', '#ff9f9f'); return; }
    if (state.hunger >= 99) { floatText(px, py, "Pengo's full!", '#ffffff'); return; }
    state.fish--;
    state.hunger = Math.min(100, state.hunger + SETTINGS.fishFillsHunger);
    sfx('rustle');
    scene.time.delayedCall(160, () => sfx('munch'));
    floatText(px, py, 'Munch munch!', '#ffe066');
}

function loseLife(cause) {
    if (busy || leaving) return;
    if (state.lives <= 1) { restartLevel(); return; }
    state.lives--;
    sfx('lose');
    if (cause === 'water') {
        paddleBack();
    } else if (cause === 'icicle') {
        invuln = 1.5;
        scene.cameras.main.shake(200, 0.01);
        floatText(player.x, player.y - 50, 'Bonk! -1 life', '#ff6b6b');
    } else if (cause === 'starve') {
        state.hunger = SETTINGS.fishFillsHunger;
        scene.time.delayedCall(200, () => sfx('munch'));
        floatText(player.x, player.y - 60, "A fish popped into Pengo's hands!\n-1 life", '#ffb36b');
    }
}

function paddleBack() {
    busy = true;
    sfx('splash');
    splashFx(player.x, waterY);
    player.body.setVelocity(0, 0);
    player.body.enable = false;
    scene.tweens.add({
        targets: player, y: waterY + 30, duration: 300,
        onComplete: () => {
            player.x = lastSafe.x;
            player.y = waterY + 10;
            player.angle = 0;
            floatText(player.x, waterY - 60, 'Paddle paddle! -1 life', '#ff9f9f');
            scene.tweens.add({
                targets: player, y: lastSafe.y - 6, duration: 750, ease: 'Back.easeOut',
                onComplete: () => {
                    player.body.enable = true;
                    player.body.reset(player.x, player.y);
                    busy = false;
                    invuln = 1;
                }
            });
        }
    });
}

function restartLevel() {
    busy = true;
    scene.physics.pause();
    sfx('lose');
    banner('Out of lives!', 1400);
    scene.time.delayedCall(1500, () => {
        state.lives = 1;
        state.fish = state.snap.fish;
        state.hunger = 100;
        state.restartReason = 'lives';
        goTo();
    });
}

function nextLevel() {
    if (leaving) return;
    leaving = true;
    sfx('win');
    state.level++;
    state.lives += SETTINGS.livesPerNewLevel;
    if (SETTINGS.livesCap > 0) state.lives = Math.min(state.lives, SETTINGS.livesCap);
    state.snap = { fish: state.fish, hunger: state.hunger, lives: state.lives };
    state.isNewLevel = true;
    goTo();
}

function goTo() {
    leaving = true;
    scene.cameras.main.fadeOut(400);
    scene.time.delayedCall(450, () => scene.scene.restart());
}

// ===== PAUSE MENU (P) =====
function openPause() {
    scene.physics.pause();
    const fix = o => o.setScrollFactor(0).setDepth(2000);
    const st = { fontFamily: 'monospace', color: '#ffffff', align: 'center', stroke: '#0d1b2a', strokeThickness: 5 };
    pauseMenu = [
        fix(scene.add.rectangle(400, 300, 800, 600, 0x0d1b2a, 0.75)),
        fix(scene.add.text(400, 210, 'PAUSED', { ...st, fontSize: '44px', color: '#ffe066' }).setOrigin(0.5)),
        fix(scene.add.text(400, 320,
            'R   restart this level\nN   start the whole game again\nP   keep playing', { ...st, fontSize: '20px', lineSpacing: 10 }).setOrigin(0.5))
    ];
}

function updatePause(tap) {
    if (tap.r) { closePause(); restartThisLevel(); }
    else if (tap.n) { closePause(); playAgain(); }
    else if (tap.esc) { closePause(); if (!dlg && !busy) scene.physics.resume(); }
}

function closePause() {
    pauseMenu.forEach(o => o.destroy());
    pauseMenu = null;
}

function restartThisLevel() {
    state.fish = state.snap.fish;
    state.hunger = state.snap.hunger;
    state.lives = state.snap.lives || state.lives;
    state.restartReason = null;
    state.isNewLevel = false;
    goTo();
}

function playAgain() {
    state = freshState();
    state.level = 1;
    goTo();
}

// ===== PICKUPS =====
function addFish(x, y) {
    const img = scene.add.image(x, y, 'fish').setDepth(3.5);
    scene.tweens.add({ targets: img, y: y - 6, duration: 700, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
    pickups.push({ img: img, kind: 'fish' });
}

function addIngredient(x, y, id, label) {
    const img = scene.add.image(x, y, id).setDepth(3.5);
    scene.tweens.add({ targets: img, y: y - 8, duration: 900, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
    pickups.push({ img: img, kind: 'ingredient', id: id, label: label });
}

function updatePickups() {
    pickups.forEach(p => {
        if (p.got) return;
        if (Math.abs(p.img.x - player.x) < 26 && Math.abs(p.img.y - player.y) < 36) {
            p.got = true;
            scene.tweens.killTweensOf(p.img);
            scene.tweens.add({ targets: p.img, y: p.img.y - 30, alpha: 0, duration: 300, onComplete: () => p.img.destroy() });
            if (p.kind === 'fish') {
                state.fish++;
                sfx('rustle');
                floatText(player.x, player.y - 50, '+1 fish', '#9fe0ff');
            } else {
                giveIngredient(p.id, p.label);
            }
        }
    });
}

// ===== TRIGGERS (things that happen when Pengo walks past a spot) =====
function addTrigger(x, fn) { triggers.push({ x: x, fn: fn, done: false }); }

function updateTriggers() {
    triggers.forEach(t => {
        if (!t.done && player.x > t.x) { t.done = true; t.fn(); }
    });
}

// ===== WORLD BUILDING HELPERS =====
function addLand(x1, x2, top, colour, topColour) {
    return addBlock(x1, top, x2 - x1, 600 - top, colour || COL.snow, topColour || COL.snowTop);
}

function addBlock(x1, top, w, h, colour, topColour, alpha) {
    const r = scene.add.rectangle(x1 + w / 2, top + h / 2, w, h, colour, alpha === undefined ? 1 : alpha).setDepth(7);
    platforms.add(r);
    r.body.updateFromGameObject();
    if (topColour) scene.add.rectangle(x1 + w / 2, top + 3, w, 6, topColour).setDepth(7);
    solids.push({ x1: x1, x2: x1 + w, top: top, bottom: top + h });
    return r;
}

function addFloe(x1, top, w, cracky) {
    const h = 46;
    const r = scene.add.rectangle(x1 + w / 2, top + h / 2, w, h, COL.floe).setDepth(2);
    platforms.add(r);
    r.body.updateFromGameObject();
    r.strip = scene.add.rectangle(x1 + w / 2, top + 3, w, 6, COL.floeTop).setDepth(2);
    r.cracky = cracky;
    r.baseX = r.x;
    r.top = top;
    r.w = w;
    if (cracky) floes.push(r);
    solids.push({ x1: x1, x2: x1 + w, top: top, bottom: 600 });
    return r;
}

function addWater() {
    hasWater = true;
    const h = 600 - waterY;
    const water = scene.add.rectangle(worldW / 2, waterY + h / 2, worldW, h, COL.water, 0.88).setDepth(6);
    const top = scene.add.rectangle(worldW / 2, waterY + 2, worldW, 4, COL.waterTop, 0.8).setDepth(6);
    scene.tweens.add({ targets: top, alpha: 0.4, duration: 1200, yoyo: true, repeat: -1 });
    return { water: water, top: top };
}

function addFlag(x, top) {
    scene.add.image(x, top, 'flag').setOrigin(0.15, 1).setDepth(3);
    endX = x;
}

function groundTopAt(x, fromY) {
    let best = 640;
    solids.forEach(s => {
        if (x >= s.x1 && x <= s.x2 && s.top >= fromY && s.top < best) best = s.top;
    });
    return best;
}

function computeSealSpots() {
    const low = solids.filter(s => s.top >= 420 && s.bottom >= 590).sort((a, b) => a.x1 - b.x1);
    let right = -1;
    for (let i = 0; i < low.length; i++) {
        if (right >= 0 && low[i].x1 - right >= 70) sealSpots.push((right + low[i].x1) / 2);
        right = Math.max(right, low[i].x2);
    }
}

function addMountainsBackdrop(colour, alpha) {
    const g = scene.add.graphics().setScrollFactor(0.3).setDepth(0);
    g.fillStyle(colour, alpha);
    const span = worldW * 0.3 + 900;
    for (let x = -100; x < span; x += 220) {
        const h = 140 + ((x * 37) % 120);
        g.fillTriangle(x, 470, x + 160, 470 - h, x + 320, 470);
    }
    g.fillStyle(0xffffff, alpha * 0.9);
    for (let x = -100; x < span; x += 220) {
        const h = 140 + ((x * 37) % 120);
        g.fillTriangle(x + 160 - 30, 470 - h + 35, x + 160, 470 - h, x + 160 + 30, 470 - h + 35);
    }
}

function addStars() {
    for (let i = 0; i < 60; i++) {
        const s = scene.add.rectangle(Math.random() * (worldW * 0.1 + 800), Math.random() * 300, 2, 2, 0xffffff)
            .setScrollFactor(0.1).setDepth(0).setAlpha(0.4 + Math.random() * 0.6);
        scene.tweens.add({ targets: s, alpha: 0.15, duration: 800 + Math.random() * 1500, yoyo: true, repeat: -1 });
    }
}

function addAurora() {
    const colours = [0x5cffb0, 0x7fd3ff, 0xc9a6ff];
    for (let i = 0; i < 3; i++) {
        const a = scene.add.rectangle(400 + i * 120, 90 + i * 35, 1400, 26, colours[i], 0.18)
            .setScrollFactor(0.15).setDepth(0).setAngle(-6 + i * 4);
        scene.tweens.add({ targets: a, alpha: 0.05, y: a.y + 15, duration: 2500 + i * 700, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
    }
}

function drawIgloo(x, ground) {
    const g = scene.add.graphics().setDepth(3);
    g.fillStyle(0xffffff);
    g.slice(x, ground, 64, Math.PI, 0, false);
    g.fillPath();
    g.lineStyle(2, 0xb9d6ee);
    [ground - 20, ground - 40].forEach(y => g.lineBetween(x - 60, y, x + 60, y));
    g.fillStyle(0x24324d);
    g.slice(x + 20, ground, 20, Math.PI, 0, false);
    g.fillPath();
}

function addCharacter(x, ground, key, flip) {
    return scene.add.image(x, ground, key).setOrigin(0.5, 1).setDepth(3.8).setFlipX(!!flip);
}

// ===== LEVEL 1: FROZEN SHORE =====
function buildShore() {
    worldW = 2600;
    addMountainsBackdrop(0x9fc4e6, 0.5);
    addWater();
    addLand(0, 700, 470);
    addLand(800, 1250, 470);
    addLand(1370, 1700, 440);
    addLand(1820, 2050, 470);
    addLand(2160, 2600, 470);
    addBlock(1000, 370, 130, 18, COL.floe, COL.floeTop);
    addBlock(1560, 320, 110, 18, COL.floe, COL.floeTop);

    drawIgloo(110, 470);
    addCharacter(220, 470, 'mum');
    addCharacter(265, 470, 'dad');

    [[450, 430], [1065, 335], [1150, 430], [1615, 285], [1930, 430], [2300, 430]]
        .forEach(f => addFish(f[0], f[1]));

    addTrigger(380, () => say(WORDS.fishTip));
    addFlag(2500, 470);
    makePlayer(330, 440);
}

// ===== LEVEL 2: ICE FLOES =====
function buildFloes() {
    const W = [140, 120, 110, 130, 100, 120, 140, 110, 120, 100, 130, 110, 120, 140, 100, 120, 110, 130];
    const G = [110, 120, 130, 100, 140, 120, 110, 130, 120, 140, 110, 120, 130, 110, 140, 120, 130, 110];
    const T = [480, 470, 490, 465, 485, 470, 480, 460, 490, 475, 470, 485, 465, 480, 470, 490, 475, 470];
    const cracky = [2, 5, 8, 11, 14, 16];
    let total = 300;
    W.forEach((w, i) => { total += w + G[i]; });
    worldW = total + 520;

    addMountainsBackdrop(0x8db6dd, 0.45);
    addWater();
    addLand(0, 300, 470);
    let x = 300;
    for (let i = 0; i < W.length; i++) {
        x += G[i];
        addFloe(x, T[i], W[i], cracky.indexOf(i) >= 0);
        if (i % 3 === 0) addFish(x + W[i] / 2, T[i] - 40);
        if (i % 4 === 1) addFish(x - G[i] / 2, T[i] - 120);
        x += W[i];
    }
    x += 120;
    addLand(x, worldW, 470);
    addFlag(x + 200, 470);
    makePlayer(150, 440);
}

function startCrack(f) {
    f.cracking = true;
    f.crackT = 0;
    sfx('crack');
    const g = scene.add.graphics().setDepth(2.5);
    g.lineStyle(3, 0x2a5f8f);
    const cx = f.baseX, t = f.top;
    g.lineBetween(cx - f.w * 0.35, t + 2, cx - 5, t + 22);
    g.lineBetween(cx - 5, t + 22, cx + 12, t + 8);
    g.lineBetween(cx + 12, t + 8, cx + f.w * 0.35, t + 30);
    g.lineBetween(cx - 5, t + 22, cx - 10, t + 44);
    f.crackGfx = g;
    f.countText = scene.add.text(cx, t - 70, '3', {
        fontFamily: 'monospace', fontSize: '26px', color: '#ffe066', stroke: '#0d1b2a', strokeThickness: 5
    }).setOrigin(0.5).setDepth(20);
}

function updateFloes(dt) {
    floes.forEach(f => {
        if (!f.cracking || f.broken) return;
        f.crackT += dt;
        const k = f.crackT / SETTINGS.floeCrackSeconds;
        const j = (Math.random() - 0.5) * 5 * k;
        f.x = f.baseX + j;
        f.strip.x = f.baseX + j;
        f.crackGfx.x = j;
        f.countText.setText(String(Math.max(1, Math.ceil(SETTINGS.floeCrackSeconds - f.crackT))));
        if (f.crackT >= SETTINGS.floeCrackSeconds) breakFloe(f);
    });
}

function breakFloe(f) {
    f.broken = true;
    f.body.enable = false;
    sfx('break');
    f.countText.destroy();
    scene.tweens.add({ targets: [f, f.strip, f.crackGfx], y: '+=80', alpha: 0, duration: 700 });
}

// ===== LEVEL 3: TABULAR ICEBERG =====
function buildIceberg() {
    worldW = 5600;
    addMountainsBackdrop(0xa9cdee, 0.45);
    addWater();
    const holes = [[900, 1020], [1700, 1830], [2500, 2620], [3300, 3440], [4300, 4420], [5000, 5110]];
    let x = 0;
    holes.forEach(h => { addLand(x, h[0], 440); x = h[1]; });
    addLand(x, worldW, 440);

    [600, 1350, 2050, 2900, 3700, 4700].forEach(cx => addBlock(cx, 406, 44, 34, COL.chunk, COL.snowTop));

    [[750, 400], [1500, 400], [2250, 400], [3100, 400], [3900, 400], [4550, 400], [5300, 400]]
        .forEach(f => addFish(f[0], f[1]));

    [1150, 2700, 4050].forEach(bx => addTrigger(bx, spawnBear));
    addFlag(5450, 440);
    makePlayer(120, 410);
}

function spawnBear() {
    if (state.fish <= 0) return;          // no fish = no polar bears
    const img = scene.add.image(player.x - 450, 440, 'bear').setOrigin(0.5, 1).setDepth(4.5);
    bears.push({ img: img, mode: 'chase', t: 0 });
    const first = bears.length === 1;
    banner(first ? 'POLAR BEAR!\nBelly slide (SHIFT) to escape!' : 'ANOTHER POLAR BEAR!', 1800);
    sfx('growl');
    chaseActive = true;
    switchMusic('tense');
}

function updateBears(dt) {
    bears.forEach(b => {
        if (b.mode === 'chase') {
            b.t += dt;
            b.img.x += SETTINGS.bearSpeed * dt;
            b.img.y = 440 - Math.abs(Math.sin(b.t * 10)) * 5;
            if (b.img.x + 40 > player.x - 14 && b.img.x - 40 < player.x && player.y > 300) stealFish(b);
            else if (b.t > 8 || player.x - b.img.x > 650) {
                b.mode = 'leave';
                floatText(b.img.x, 360, 'Huff... too fast!', '#ffffff');
            }
        } else if (b.mode === 'leave') {
            b.img.setFlipX(true);
            b.img.x -= 260 * dt;
            b.img.alpha -= dt * 0.5;
            if (b.img.alpha <= 0) { b.img.destroy(); b.mode = 'gone'; }
        }
    });
    if (chaseActive && !bears.some(b => b.mode === 'chase')) {
        chaseActive = false;
        switchMusic('cozy');
    }
}

function stealFish(b) {
    const n = Math.floor(state.fish / 2);
    state.fish -= n;
    b.mode = 'leave';
    sfx('growl');
    scene.cameras.main.shake(250, 0.008);
    floatText(player.x, player.y - 60,
        n > 0 ? 'The bear swiped ' + n + ' fish!' : 'The bear sniffed your 1 fish...\nand left it.', '#ff9f9f');
}

// ===== LEVEL 4: ICY CAVE =====
function buildCave() {
    worldW = 4200;
    addWater();
    const ceiling = scene.add.rectangle(worldW / 2, 35, worldW, 70, COL.caveRock).setDepth(7);
    for (let x = 30; x < worldW; x += 90) {
        scene.add.triangle(0, 0, x, 68, x + 30, 68, x + 15, 92, COL.caveRock).setOrigin(0, 0).setDepth(7);
    }
    const ice = [COL.caveIce, COL.caveTop];
    addLand(0, 800, 480, ...ice);
    addLand(920, 1500, 480, ...ice);
    addLand(1500, 1700, 430, ...ice);
    addLand(1700, 2200, 480, ...ice);
    addLand(2330, 3000, 480, ...ice);
    addLand(3000, 3200, 420, ...ice);
    addLand(3200, 3500, 480, ...ice);
    addLand(3620, 4200, 480, ...ice);

    // Glowing crystals for decoration
    for (let x = 200; x < worldW; x += 260) {
        const c = scene.add.triangle(0, 0, x, groundTopAt(x, 0), x + 10, groundTopAt(x, 0) - 26, x + 20, groundTopAt(x, 0), 0x7fe9ff, 0.6)
            .setOrigin(0, 0).setDepth(6.5);
        scene.tweens.add({ targets: c, alpha: 0.2, duration: 900 + (x % 700), yoyo: true, repeat: -1 });
    }

    for (let x = 300; x < 4000; x += 64) {
        const img = scene.add.image(x + Phaser.Math.Between(-10, 10), 66, 'icicle').setOrigin(0.5, 0).setDepth(8);
        icicles.push({ img: img, state: 'hang', t: 0, vy: 0 });
    }

    [[600, 440], [1300, 440], [1600, 390], [2700, 440], [3100, 380], [3800, 440]].forEach(f => addFish(f[0], f[1]));
    addFlag(4050, 480);
    makePlayer(120, 450);
}

function updateIcicles(dt) {
    if (!icicles.length) return;
    icicleTimer += dt;
    if (icicleTimer >= SETTINGS.icicleEverySeconds) {
        icicleTimer = 0;
        const near = icicles.filter(i => i.state === 'hang' && i.img.x > player.x - 40 && i.img.x < player.x + 240);
        if (near.length) {
            const ic = near[Math.floor(Math.random() * near.length)];
            ic.state = 'wobble';
            ic.t = 0;
            sfx('tinkle');
        }
    }
    icicles.forEach(ic => {
        if (ic.state === 'wobble') {
            ic.t += dt;
            ic.img.angle = Math.sin(ic.t * 50) * 10;
            if (ic.t >= SETTINGS.icicleWobbleSeconds) {
                ic.state = 'fall';
                ic.img.angle = 0;
                ic.vy = 0;
                ic.floor = groundTopAt(ic.img.x, 100);
            }
        } else if (ic.state === 'fall') {
            ic.vy += 1500 * dt;
            ic.img.y += ic.vy * dt;
            const tip = ic.img.y + 44;
            if (invuln <= 0 && Math.abs(ic.img.x - player.x) < 20 && tip > player.y - 26 && ic.img.y < player.y + 27) {
                shatter(ic);
                loseLife('icicle');
            } else if (tip >= ic.floor) {
                shatter(ic);
            }
        }
    });
}

// An icicle drops right in front of Pengo while the narrator is talking (harmless)
function dropIcicleForShow() {
    const ic = icicles.find(i => i.state === 'hang' && i.img.x > player.x + 60);
    if (!ic) return;
    ic.state = 'show';
    const floor = groundTopAt(ic.img.x, 100);
    scene.tweens.add({
        targets: ic.img, angle: 10, duration: 50, yoyo: true, repeat: 5,
        onComplete: () => scene.tweens.add({
            targets: ic.img, y: floor - 44, duration: 350, ease: 'Quad.easeIn',
            onComplete: () => { shatter(ic); scene.cameras.main.shake(150, 0.006); }
        })
    });
    sfx('tinkle');
}

function shatter(ic) {
    ic.state = 'gone';
    sfx('shatter');
    const x = ic.img.x, y = ic.img.y + 40;
    ic.img.destroy();
    for (let i = 0; i < 6; i++) {
        const s = scene.add.rectangle(x, y, 5, 5, 0xcff4ff).setDepth(9);
        scene.tweens.add({
            targets: s, x: x + Phaser.Math.Between(-40, 40), y: y - Phaser.Math.Between(10, 40),
            alpha: 0, duration: 400, onComplete: () => s.destroy()
        });
    }
}

// ===== LEVEL 5: THE MOUNTAIN =====
function buildMountain() {
    levelMode = 'climb';
    const H = SETTINGS.mountainHeight + 700;
    const baseY = H - 60 - 27;
    const topY = baseY - SETTINGS.mountainHeight + 27;
    climb = { H: H, baseY: baseY, topY: topY, progress: 0, best: 0, started: false, gustOn: 0, nextGust: 7, warned: false };

    scene.add.rectangle(400, H / 2, 380, H, 0x5d6f88).setDepth(1);
    for (let y = 40; y < H; y += 85) {
        scene.add.rectangle(Phaser.Math.Between(240, 560), y, Phaser.Math.Between(40, 90), 10, 0x4a5a72).setDepth(1.5);
    }
    scene.add.rectangle(400, H - 30, 800, 60, COL.snow).setDepth(7);
    scene.add.rectangle(400, H - 58, 800, 6, COL.snowTop).setDepth(7);
    // Ledges at the top
    scene.add.rectangle(100, topY + 20, 200, 40, COL.snow).setDepth(7);
    scene.add.rectangle(700, topY + 20, 200, 40, COL.snow).setDepth(7);
    scene.add.text(700, topY - 30, "Wizard's\nGarden ->", {
        fontFamily: 'monospace', fontSize: '14px', color: '#ffe066', align: 'center', stroke: '#0d1b2a', strokeThickness: 4
    }).setOrigin(0.5, 1).setDepth(7);

    player = scene.add.image(400, baseY, 'pengo').setDepth(4);
    scene.cameras.main.setBounds(0, 0, 800, H);
    scene.cameras.main.startFollow(player, true, 0.1, 0.1);

    // Snowstorm
    for (let i = 0; i < 80; i++) {
        const f = scene.add.rectangle(Math.random() * 800, Math.random() * 600, Phaser.Math.Between(3, 10), 3, 0xffffff, 0.8)
            .setScrollFactor(0).setDepth(800);
        f.vx = -Phaser.Math.Between(350, 650);
        f.vy = Phaser.Math.Between(80, 200);
        snowFlakes.push(f);
    }
    scene.add.rectangle(400, 300, 800, 600, 0xdde8f5, 0.18).setScrollFactor(0).setDepth(801);

    // Height meter
    scene.add.rectangle(770, 300, 14, 400, 0x0d1b2a, 0.6).setScrollFactor(0).setDepth(900);
    climb.meter = scene.add.rectangle(770, 500, 10, 396, 0x7fd88f).setOrigin(0.5, 1).setScrollFactor(0).setDepth(901);
    climb.meter.scaleY = 0;
    climb.prompt = scene.add.text(400, 150, 'MASH SHIFT!', {
        fontFamily: 'monospace', fontSize: '34px', color: '#ffe066', stroke: '#0d1b2a', strokeThickness: 6
    }).setOrigin(0.5).setScrollFactor(0).setDepth(902).setVisible(false);
    climb.warn = scene.add.text(400, 200, 'HOLD ON!!', {
        fontFamily: 'monospace', fontSize: '26px', color: '#ff6b6b', stroke: '#0d1b2a', strokeThickness: 6
    }).setOrigin(0.5).setScrollFactor(0).setDepth(902).setVisible(false);
}

function startCountdown() {
    const steps = ['3', '2', '1', 'CLIMB!'];
    steps.forEach((s, i) => {
        scene.time.delayedCall(i * 700, () => {
            banner(s, 600);
            sfx(i < 3 ? 'blip' : 'lifeUp');
            if (i === 3) { climb.started = true; climb.prompt.setVisible(true); }
        });
    });
}

function updateClimb(dt, tap, time) {
    if (!climb.started) return;
    if (tap.shift) {
        climb.progress += SETTINGS.climbPerPress;
        player.angle = player.angle > 0 ? -8 : 8;
        sfx('climb');
    }
    const pull = climb.gustOn > 0 ? SETTINGS.gustPull : SETTINGS.stormPull;
    climb.progress = Math.max(0, climb.progress - pull * dt);

    if (climb.gustOn > 0) {
        climb.gustOn -= dt;
        player.x = 400 - 6 + Math.sin(time * 0.05) * 4;
    } else {
        player.x = 400;
        climb.nextGust -= dt;
        if (climb.nextGust <= 1.2 && !climb.warned) { climb.warned = true; banner('GUST INCOMING!', 900); }
        if (climb.nextGust <= 0) {
            climb.gustOn = 2;
            climb.warned = false;
            climb.nextGust = 6 + Math.random() * 3;
            sfx('gust');
            scene.cameras.main.shake(400, 0.006);
        }
    }

    climb.best = Math.max(climb.best, climb.progress);
    const slip = climb.best - climb.progress;
    climb.warn.setVisible(slip > SETTINGS.slipDistance * 0.45 && Math.floor(time / 150) % 2 === 0);
    climb.prompt.setScale(1 + Math.sin(time * 0.012) * 0.06);
    player.y = climb.baseY - climb.progress;
    climb.meter.scaleY = Math.min(1, climb.progress / SETTINGS.mountainHeight);

    if (slip > SETTINGS.slipDistance) parachute();
    else if (climb.progress >= SETTINGS.mountainHeight) climbWin();
}

function updateSnow(dt) {
    const speed = climb && climb.gustOn > 0 ? 2.2 : 1;
    snowFlakes.forEach(f => {
        f.x += f.vx * dt * speed;
        f.y += f.vy * dt;
        if (f.x < -10) f.x = 810;
        if (f.y > 610) f.y = -10;
    });
}

function parachute() {
    climb.started = false;
    busy = true;
    climb.prompt.setVisible(false);
    climb.warn.setVisible(false);
    sfx('lose');
    const chute = scene.add.image(player.x, player.y - 38, 'parachute').setDepth(4);
    const dur = Math.min(3500, 1200 + climb.progress * 1.5);
    player.angle = 0;
    scene.tweens.add({ targets: [player, chute], x: '+=30', duration: 500, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
    scene.tweens.add({ targets: player, y: climb.baseY, duration: dur, ease: 'Sine.easeIn' });
    scene.tweens.add({
        targets: chute, y: climb.baseY - 38, duration: dur, ease: 'Sine.easeIn',
        onComplete: () => {
            state.restartReason = 'parachute';
            goTo();
        }
    });
}

function climbWin() {
    climb.started = false;
    busy = true;
    climb.prompt.setVisible(false);
    climb.warn.setVisible(false);
    player.angle = 0;
    banner('You made it to the top!', 1500);
    scene.tweens.add({ targets: player, x: 680, y: climb.topY - 27, duration: 600, ease: 'Quad.easeOut' });
    scene.time.delayedCall(1700, () => nextLevel());
}

// ===== LEVEL 6: THE WIZARD'S GARDEN =====
function buildGarden() {
    worldW = 3200;
    garden = { got: {}, count: 0, mermaidDone: false, returned: false };
    addStars();
    addAurora();
    addWater();
    const g = [COL.grass, COL.grassTop];
    addLand(0, 1300, 470, ...g);
    addLand(1800, worldW, 470, ...g);

    // Pond: lily pads and the mermaid's rock
    addBlock(1400, 500, 80, 14, COL.lily);
    addBlock(1560, 500, 80, 14, COL.lily);
    addBlock(1690, 480, 70, 120, COL.rock, 0x9aa0b0);
    addCharacter(1725, 482, 'mermaid', true);
    addIngredient(1600, 465, 'kelp', 'a handful of magical kelp');

    // Steps up to the phoenix feather
    addBlock(2000, 390, 110, 16, 0x8a6dd8, 0xc9a6ff);
    addBlock(2180, 310, 110, 16, 0x8a6dd8, 0xc9a6ff);
    addBlock(2360, 230, 110, 16, 0x8a6dd8, 0xc9a6ff);
    addIngredient(2415, 195, 'feather', "a phoenix feather");

    // Greenhouse with the bottle of sunshine on top
    addBlock(2650, 360, 160, 110, COL.glass, 0xe6f6ff, 0.55);
    addIngredient(2730, 325, 'sunshine', 'a bottle of sunshine');

    // Flowers
    for (let x = 30; x < worldW; x += 47) {
        if (x > 1290 && x < 1810) continue;
        scene.add.circle(x, 474, 4, [0xff8ad8, 0xffe066, 0x8ecbff][x % 3]).setDepth(7.5);
    }
    // Tower
    scene.add.rectangle(130, 470 - 160, 130, 320, 0x4b3f78).setDepth(1.5);
    scene.add.triangle(0, 0, 55, 150, 205, 150, 130, 40, 0x6a3db8).setOrigin(0, 0).setDepth(1.5);
    scene.add.rectangle(130, 230, 26, 30, 0xffe066).setDepth(1.6);
    scene.add.rectangle(130, 440, 40, 60, 0x241c40).setDepth(1.6);

    garden.wizard = addCharacter(320, 470, 'wizard', true);
    scene.tweens.add({ targets: garden.wizard, y: 466, duration: 900, yoyo: true, repeat: -1 });
    addCharacter(470, 470, 'hare', true);
    addFish(900, 430);
    addFish(2550, 430);
    makePlayer(200, 440);
}

function updateGarden() {
    if (!garden) return;
    if (!garden.mermaidDone && Math.abs(player.x - 1725) < 80 && player.y < 500) {
        garden.mermaidDone = true;
        say(WORDS.mermaid, () => giveIngredient('hair', "a strand of mermaid's hair"));
    }
    if (garden.count >= 4 && !garden.returned && player.x < 430) {
        garden.returned = true;
        say(WORDS.wizardDone, () => nextLevel());
    }
}

function giveIngredient(id, label) {
    if (garden.got[id]) return;
    garden.got[id] = true;
    garden.count++;
    sfx('sparkle');
    banner('Got ' + label + '! (' + garden.count + '/4)', 1600);
    if (garden.count === 4) {
        scene.time.delayedCall(1800, () => banner('All 4! Take them back to the wizard!', 2200));
    }
}

// ===== LEVEL 7: THE ENDING =====
function buildEnding() {
    levelMode = 'cutscene';
    worldW = 800;
    waterY = 490;
    addMountainsBackdrop(0x9fc4e6, 0.5);
    const w = addWater();
    ending = { water: w };
    addLand(0, 420, 470);
    drawIgloo(110, 470);
    ending.mum = addCharacter(215, 470, 'mum');
    ending.dad = addCharacter(260, 470, 'dad');
    player = scene.add.image(380, 443, 'pengo').setDepth(4).setFlipX(true);
    scene.cameras.main.setBounds(0, 0, 800, 600);
}

function playEnding() {
    say(WORDS.ending1, () => {
        const wiz = scene.add.image(560, 300, 'wizard').setDepth(5).setFlipX(true).setAlpha(0);
        poof(560, 300);
        scene.tweens.add({ targets: wiz, alpha: 1, duration: 300 });
        scene.tweens.add({ targets: wiz, y: 290, duration: 1000, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
        scene.time.delayedCall(700, () => say(WORDS.ending2, () => {
            doMagic();
            scene.time.delayedCall(2600, () => say(WORDS.ending3, () => {
                hug();
                scene.time.delayedCall(1800, () => {
                    const mom = addCharacter(900, 470, 'leopard', true);
                    const c1 = addCharacter(960, 470, 'leopard', true).setScale(0.5);
                    const c2 = addCharacter(1000, 470, 'leopard', true).setScale(0.5);
                    scene.tweens.add({ targets: [mom, c1, c2], x: '-=380', duration: 1800, ease: 'Quad.easeOut' });
                    scene.time.delayedCall(1900, () => say(WORDS.ending4, () => {
                        state.fish += 2;
                        sfx('rustle');
                        floatText(player.x, player.y - 60, '+2 fish!', '#9fe0ff');
                        scene.time.delayedCall(1000, () => say(WORDS.ending5, theEnd));
                    }));
                });
            }));
        }));
    });
}

function doMagic() {
    sfx('magic');
    for (let i = 0; i < 40; i++) {
        const s = scene.add.image(560, 300, 'sparkle').setDepth(10);
        scene.tweens.add({
            targets: s, x: Phaser.Math.Between(0, 800), y: Phaser.Math.Between(300, 560),
            alpha: 0, angle: 360, duration: Phaser.Math.Between(900, 2000), onComplete: () => s.destroy()
        });
    }
    scene.tweens.add({ targets: [ending.water.water, ending.water.top], y: '+=60', duration: 2200, ease: 'Sine.easeInOut' });
    const newIce = scene.add.rectangle(420, 470, 380, 130, COL.snow).setOrigin(0, 0).setDepth(7).setScale(0, 1);
    const newTop = scene.add.rectangle(420, 470, 380, 6, COL.snowTop).setOrigin(0, 0).setDepth(7).setScale(0, 1);
    scene.tweens.add({ targets: [newIce, newTop], scaleX: 1, duration: 2200, ease: 'Sine.easeInOut' });
    scene.cameras.main.flash(500, 255, 255, 255);
}

function hug() {
    scene.tweens.add({ targets: ending.mum, x: 330, duration: 800 });
    scene.tweens.add({ targets: ending.dad, x: 430, duration: 800 });
    scene.time.delayedCall(850, () => {
        sfx('lifeUp');
        for (let i = 0; i < 6; i++) {
            const h = scene.add.image(380 + Phaser.Math.Between(-40, 40), 420, 'heart').setDepth(10);
            scene.tweens.add({ targets: h, y: 330, alpha: 0, delay: i * 150, duration: 1200, onComplete: () => h.destroy() });
        }
    });
}

function poof(x, y) {
    sfx('sparkle');
    for (let i = 0; i < 12; i++) {
        const c = scene.add.circle(x, y, Phaser.Math.Between(6, 14), 0xc9a6ff, 0.8).setDepth(9);
        scene.tweens.add({
            targets: c, x: x + Phaser.Math.Between(-60, 60), y: y + Phaser.Math.Between(-60, 60),
            alpha: 0, duration: 700, onComplete: () => c.destroy()
        });
    }
}

function theEnd() {
    levelMode = 'done';
    switchMusic('cozy');
    scene.add.rectangle(400, 300, 800, 600, 0x0d1b2a, 0.55).setScrollFactor(0).setDepth(950);
    scene.add.text(400, 250, 'THE END', {
        fontFamily: 'monospace', fontSize: '64px', color: '#ffe066', stroke: '#0d1b2a', strokeThickness: 8
    }).setOrigin(0.5).setScrollFactor(0).setDepth(951);
    scene.add.text(400, 330, 'Thanks for playing Pengo!\n\nPress R to play again', {
        fontFamily: 'monospace', fontSize: '20px', color: '#ffffff', align: 'center', stroke: '#0d1b2a', strokeThickness: 5
    }).setOrigin(0.5).setScrollFactor(0).setDepth(951);
}

// ===== SEAL =====
function updateSeal(dt) {
    if (!sealSpots.length) return;
    sealTimer -= dt;
    if (sealTimer > 0) return;
    const spots = sealSpots.filter(x => x > player.x + 80 && x < player.x + 420);
    if (!spots.length) { sealTimer = 1.5; return; }
    sealTimer = 12 + Math.random() * 8;
    const x = spots[Math.floor(Math.random() * spots.length)];
    const line = WORDS.seal[Math.floor(Math.random() * WORDS.seal.length)];
    const seal = scene.add.image(x, waterY + 30, 'seal').setOrigin(0.5, 1).setDepth(6.5).setAlpha(0);
    sfx('squeak');
    scene.tweens.add({
        targets: seal, y: waterY + 8, alpha: 1, duration: 400, ease: 'Back.easeOut',
        onComplete: () => {
            const bubble = scene.add.text(x, waterY - 34, line, {
                fontFamily: 'monospace', fontSize: '15px', color: '#1b2a41', backgroundColor: '#ffffff',
                padding: { x: 6, y: 4 }
            }).setOrigin(0.5, 1).setDepth(20);
            scene.time.delayedCall(2300, () => {
                bubble.destroy();
                scene.tweens.add({ targets: seal, y: waterY + 30, alpha: 0, duration: 400, onComplete: () => seal.destroy() });
            });
        }
    });
}

// ===== DIALOGUE =====
function say(lines, onDone) {
    lines = lines.map(l => Array.isArray(l) ? { who: l[0], text: l[1], fx: l[2] } : l);
    if (dlg) {
        dlg.lines.push(...lines);
        if (onDone) {
            const prev = dlg.onDone;
            dlg.onDone = () => { if (prev) prev(); onDone(); };
        }
        return;
    }
    scene.physics.pause();
    const st = { fontFamily: 'monospace', color: '#ffffff' };
    dlg = {
        lines: lines, i: 0, shown: 0, full: '', onDone: onDone,
        box: scene.add.rectangle(400, 130, 770, 134, 0x0d1b2a, 0.94).setStrokeStyle(3, 0x9fd3ff).setScrollFactor(0).setDepth(1000),
        name: scene.add.text(30, 70, '', { ...st, fontSize: '18px', fontStyle: 'bold' }).setScrollFactor(0).setDepth(1001),
        body: scene.add.text(30, 96, '', { ...st, fontSize: '17px', wordWrap: { width: 740 }, lineSpacing: 3 }).setScrollFactor(0).setDepth(1001),
        hint: scene.add.text(772, 186, 'SPACE >', { ...st, fontSize: '13px', color: '#9fd3ff' }).setOrigin(1, 0.5).setScrollFactor(0).setDepth(1001)
    };
    showLine();
}

function showLine() {
    const ln = dlg.lines[dlg.i];
    dlg.name.setText(ln.who);
    dlg.name.setColor(SPEAKER_COLOURS[ln.who] || '#ffd166');
    dlg.full = ln.text;
    dlg.shown = 0;
    dlg.body.setText('');
    if (ln.fx === 'wizardTheme') playWizardTheme();
    if (ln.fx === 'icicleDrop') dropIcicleForShow();
}

function updateDialogue(dt, tap) {
    const advance = tap.space || tap.enter;
    if (dlg.shown < dlg.full.length) {
        const before = Math.floor(dlg.shown);
        dlg.shown += dt * SETTINGS.textSpeed;
        if (advance) dlg.shown = dlg.full.length;
        const n = Math.min(dlg.full.length, Math.floor(dlg.shown));
        if (n !== before && n % 3 === 0) sfx('blip');
        dlg.body.setText(dlg.full.slice(0, n));
        dlg.hint.setAlpha(0.3);
        return;
    }
    dlg.hint.setAlpha(Math.floor(scene.time.now / 400) % 2 ? 1 : 0.4);
    if (advance) {
        dlg.i++;
        if (dlg.i >= dlg.lines.length) closeDialogue();
        else showLine();
    }
}

function closeDialogue() {
    dlg.box.destroy(); dlg.name.destroy(); dlg.body.destroy(); dlg.hint.destroy();
    const cb = dlg.onDone;
    dlg = null;
    waitJumpRelease = true;
    if (!busy) scene.physics.resume();
    if (cb) cb();
}

// ===== HUD =====
function makeHud(s) {
    const st = { fontFamily: 'monospace', fontSize: '18px', color: '#ffffff', stroke: '#0d1b2a', strokeThickness: 4 };
    const fix = o => o.setScrollFactor(0).setDepth(900);
    hud = {};
    fix(s.add.image(24, 24, 'heart'));
    hud.lives = fix(s.add.text(38, 13, '', st));
    fix(s.add.image(24, 52, 'fish'));
    hud.fish = fix(s.add.text(40, 41, '', st));

    fix(s.add.text(612, 10, 'Hunger', { ...st, fontSize: '13px' })).setOrigin(1, 0);
    fix(s.add.rectangle(620, 12, 164, 16, 0x0d1b2a, 0.7).setOrigin(0, 0));
    hud.hunger = fix(s.add.rectangle(622, 14, 160, 12, 0x7fd88f).setOrigin(0, 0));
    fix(s.add.text(612, 32, 'Glide', { ...st, fontSize: '13px' })).setOrigin(1, 0);
    fix(s.add.rectangle(620, 34, 164, 10, 0x0d1b2a, 0.7).setOrigin(0, 0));
    hud.glide = fix(s.add.rectangle(622, 36, 160, 6, 0x8ecbff).setOrigin(0, 0));

    hud.extra = fix(s.add.text(400, 66, '', { ...st, fontSize: '14px', align: 'center' }).setOrigin(0.5, 0));
    updateHud();
}

function updateHud() {
    if (!hud) return;
    hud.lives.setText('x ' + state.lives);
    hud.fish.setText('x ' + state.fish);
    const h = Math.max(0, state.hunger) / 100;
    hud.hunger.scaleX = h;
    hud.hunger.setFillStyle(h > 0.5 ? 0x7fd88f : (h > 0.25 ? 0xffd166 : 0xff6b6b));
    hud.glide.scaleX = glideLeft / SETTINGS.glideSeconds;
    hud.glide.setFillStyle(glideLocked ? 0x667788 : 0x8ecbff);
    if (garden) {
        const tick = id => garden.got[id] ? '[x]' : '[ ]';
        hud.extra.setText('Dinner: ' + tick('kelp') + ' kelp  ' + tick('feather') + ' feather  ' +
            tick('hair') + ' hair  ' + tick('sunshine') + ' sunshine');
    }
}

function hudPop(msg) {
    const t = scene.add.text(80, 20, msg, {
        fontFamily: 'monospace', fontSize: '18px', color: '#ff8a9a', stroke: '#0d1b2a', strokeThickness: 4
    }).setScrollFactor(0).setDepth(905);
    scene.tweens.add({ targets: t, y: 0, alpha: 0, delay: 1200, duration: 800, onComplete: () => t.destroy() });
}

let lastBanner = null;
function banner(msg, ms) {
    if (lastBanner && lastBanner.active) lastBanner.destroy();
    const t = lastBanner = scene.add.text(400, 260, msg, {
        fontFamily: 'monospace', fontSize: '30px', color: '#ffffff', align: 'center', stroke: '#0d1b2a', strokeThickness: 7
    }).setOrigin(0.5).setScrollFactor(0).setDepth(950);
    scene.tweens.add({ targets: t, alpha: 0, delay: ms || 1500, duration: 400, onComplete: () => t.destroy() });
}

function floatText(x, y, msg, colour) {
    const t = scene.add.text(x, y, msg, {
        fontFamily: 'monospace', fontSize: '16px', color: colour || '#ffffff', align: 'center', stroke: '#0d1b2a', strokeThickness: 4
    }).setOrigin(0.5).setDepth(20);
    scene.tweens.add({ targets: t, y: y - 40, alpha: 0, delay: 600, duration: 900, onComplete: () => t.destroy() });
}

function splashFx(x, y) {
    for (let i = 0; i < 10; i++) {
        const d = scene.add.circle(x, y, Phaser.Math.Between(3, 6), 0xbfe6ff).setDepth(9);
        scene.tweens.add({
            targets: d, x: x + Phaser.Math.Between(-40, 40), y: y - Phaser.Math.Between(20, 70),
            alpha: 0, duration: 500, ease: 'Quad.easeOut', onComplete: () => d.destroy()
        });
    }
}

// ===== SHAPES (drawn in code, no image files needed) =====
function makeTextures(s) {
    if (s.textures.exists('fish')) return;
    const tex = (key, w, h, draw) => {
        const g = s.add.graphics();
        draw(g);
        g.generateTexture(key, w, h);
        g.destroy();
    };
    const peng = (g, w, h, col, oy) => {
        oy = oy || 0;
        g.fillStyle(0xff9f1c);
        g.fillEllipse(w * 0.35, oy + h - 3, w * 0.3, 6);
        g.fillEllipse(w * 0.7, oy + h - 3, w * 0.3, 6);
        g.fillStyle(col);
        g.fillEllipse(w / 2, oy + h * 0.52, w * 0.9, h * 0.92);
        g.fillStyle(0xfdf6e3);
        g.fillEllipse(w * 0.6, oy + h * 0.6, w * 0.55, h * 0.6);
        g.fillStyle(0x0d0d0d);
        g.fillCircle(w * 0.66, oy + h * 0.28, 2.5);
        g.fillStyle(0xffa31a);
        g.fillTriangle(w * 0.74, oy + h * 0.32, w * 0.98, oy + h * 0.36, w * 0.74, oy + h * 0.4);
    };

    tex('fish', 24, 14, g => {
        g.fillStyle(0x7fd3ff); g.fillEllipse(10, 7, 18, 11); g.fillTriangle(16, 7, 24, 1, 24, 13);
        g.fillStyle(0xd8f3ff); g.fillEllipse(9, 9, 12, 4);
        g.fillStyle(0x0d1b2a); g.fillCircle(5, 6, 1.5);
    });
    tex('heart', 18, 16, g => {
        g.fillStyle(0xff5a6e); g.fillCircle(5, 5, 5); g.fillCircle(13, 5, 5); g.fillTriangle(0, 7, 18, 7, 9, 16);
    });
    tex('icicle', 16, 44, g => {
        g.fillStyle(0xbfeaff); g.fillTriangle(0, 0, 16, 0, 8, 44);
        g.fillStyle(0xffffff, 0.8); g.fillTriangle(3, 0, 7, 0, 7, 30);
    });
    tex('bear', 90, 56, g => {
        g.fillStyle(0xf2f2ea);
        g.fillRoundedRect(4, 14, 66, 34, 14); g.fillCircle(72, 22, 16); g.fillCircle(64, 8, 5);
        g.fillRect(10, 40, 12, 16); g.fillRect(48, 40, 12, 16);
        g.fillStyle(0x1b1b1b); g.fillCircle(87, 24, 3); g.fillCircle(76, 18, 2.2);
        g.fillStyle(0xd8d8cc); g.fillCircle(64, 8, 2.5);
    });
    tex('seal', 36, 30, g => {
        g.fillStyle(0x8d97a8); g.fillEllipse(18, 17, 32, 26);
        g.fillStyle(0x0d0d0d); g.fillCircle(12, 13, 3.5); g.fillCircle(24, 13, 3.5);
        g.fillStyle(0xffffff); g.fillCircle(13, 12, 1.2); g.fillCircle(25, 12, 1.2);
        g.fillStyle(0x3a3f4a); g.fillEllipse(18, 19, 6, 4);
        g.lineStyle(1, 0x3a3f4a); g.lineBetween(6, 20, 14, 20); g.lineBetween(22, 20, 30, 20);
    });
    tex('mum', 40, 52, g => {
        peng(g, 40, 52, 0x2e3a6e);
        g.fillStyle(0xff8ad8); g.fillTriangle(12, 2, 20, 6, 12, 10); g.fillTriangle(28, 2, 20, 6, 28, 10);
    });
    tex('dad', 44, 56, g => {
        peng(g, 44, 56, 0x263055);
        g.fillStyle(0xe63946); g.fillTriangle(22, 22, 30, 26, 22, 30); g.fillTriangle(38, 22, 30, 26, 38, 30);
    });
    tex('wizard', 60, 100, g => {
        peng(g, 60, 64, 0x3a2a6b, 36);
        g.fillStyle(0xffffff); g.fillTriangle(40, 62, 56, 62, 48, 86);
        g.fillStyle(0x6a3db8); g.fillTriangle(10, 42, 52, 42, 24, 0); g.fillRect(6, 38, 50, 6);
        g.fillStyle(0xffe066); g.fillCircle(24, 22, 2.5); g.fillCircle(32, 32, 2); g.fillCircle(18, 34, 1.8);
    });
    tex('hare', 34, 50, g => {
        g.fillStyle(0xffffff);
        g.fillEllipse(12, 11, 7, 22); g.fillEllipse(22, 11, 7, 22);
        g.fillCircle(17, 25, 10); g.fillEllipse(17, 39, 26, 22);
        g.fillStyle(0x1b1b1b); g.fillEllipse(12, 2, 5, 5); g.fillEllipse(22, 2, 5, 5); g.fillCircle(21, 23, 1.8);
        g.fillStyle(0xff9fb5); g.fillCircle(26, 26, 2);
    });
    tex('mermaid', 48, 66, g => {
        g.fillStyle(0xff7a3d); g.fillEllipse(20, 26, 30, 42);
        g.fillStyle(0xffd2b0); g.fillCircle(24, 16, 10);
        g.fillStyle(0x0d0d0d); g.fillCircle(28, 14, 1.8);
        g.fillStyle(0xb06ad8); g.fillEllipse(24, 34, 18, 9);
        g.fillStyle(0x2ec4b6); g.fillEllipse(24, 48, 18, 26); g.fillTriangle(12, 66, 36, 66, 24, 54);
    });
    tex('leopard', 78, 44, g => {
        const c = 0xdfe3e8;
        g.fillStyle(c);
        g.fillEllipse(8, 18, 10, 28); g.fillEllipse(36, 26, 54, 26); g.fillCircle(62, 18, 12);
        g.fillTriangle(54, 9, 58, 0, 62, 8); g.fillTriangle(64, 8, 69, 0, 71, 10);
        g.fillRect(18, 32, 8, 12); g.fillRect(46, 32, 8, 12);
        g.fillStyle(0x6b7280);
        [[22, 20], [32, 28], [42, 19], [28, 33], [48, 28], [6, 10], [9, 24]].forEach(p => g.fillCircle(p[0], p[1], 2.5));
        g.fillStyle(0x2a7f62); g.fillCircle(66, 16, 2);
        g.fillStyle(0xff9fb5); g.fillCircle(73, 20, 2);
    });
    tex('flag', 44, 70, g => {
        g.fillStyle(0x8a5a2b); g.fillRect(4, 0, 4, 70);
        g.fillStyle(0xffd166); g.fillTriangle(8, 4, 42, 16, 8, 28);
    });
    tex('kelp', 26, 36, g => {
        g.fillStyle(0x5cffb0, 0.25); g.fillCircle(13, 18, 13);
        g.fillStyle(0x3cdc8e); g.fillEllipse(8, 20, 7, 30); g.fillEllipse(18, 18, 7, 32); g.fillEllipse(13, 22, 7, 26);
    });
    tex('feather', 20, 40, g => {
        g.fillStyle(0xff5a1f); g.fillEllipse(10, 18, 12, 34);
        g.fillStyle(0xffc23d); g.fillEllipse(10, 14, 6, 22);
        g.lineStyle(2, 0x7a2a00); g.lineBetween(10, 4, 10, 40);
    });
    tex('hair', 22, 36, g => {
        g.fillStyle(0xff7a3d);
        for (let i = 0; i < 25; i++) g.fillCircle(11 + Math.sin(i * 0.6) * 6, 4 + i * 1.2, 2);
    });
    tex('sunshine', 24, 38, g => {
        g.fillStyle(0xffe066, 0.35); g.fillCircle(12, 24, 12);
        g.fillStyle(0xbfeaff, 0.6); g.fillRoundedRect(3, 12, 18, 24, 5); g.fillRect(8, 6, 8, 7);
        g.fillStyle(0x8a5a2b); g.fillRect(7, 2, 10, 5);
        g.fillStyle(0xffd23d); g.fillCircle(12, 24, 6);
    });
    tex('parachute', 60, 46, g => {
        g.fillStyle(0xff5a6e); g.slice(30, 22, 28, Math.PI, 0, false); g.fillPath();
        g.fillStyle(0xffffff); g.slice(30, 22, 28, Math.PI * 1.36, Math.PI * 1.64, false); g.fillPath();
        g.lineStyle(1, 0x333333); g.lineBetween(2, 22, 30, 46); g.lineBetween(58, 22, 30, 46); g.lineBetween(30, 22, 30, 46);
    });
    tex('sparkle', 10, 10, g => {
        g.fillStyle(0xffe066); g.fillTriangle(5, 0, 0, 5, 10, 5); g.fillTriangle(0, 5, 10, 5, 5, 10);
    });
}

// ===== SOUND (chiptune made in code, no sound files) =====
let noiseBuffer = null;

function actx() {
    const sm = scene && scene.sound;
    return (sm && sm.context) ? sm.context : null;
}

function tone(freq, dur, opts) {
    opts = opts || {};
    const ctx = actx();
    if (!ctx || !SETTINGS.soundOn) return;
    const t = ctx.currentTime + (opts.delay || 0);
    const o = ctx.createOscillator();
    o.type = opts.type || 'square';
    o.frequency.setValueAtTime(freq, t);
    if (opts.to) o.frequency.exponentialRampToValueAtTime(opts.to, t + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime((opts.vol || 0.15) * SETTINGS.soundVolume, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g);
    g.connect(ctx.destination);
    o.start(t);
    o.stop(t + dur + 0.02);
}

function noise(dur, opts) {
    opts = opts || {};
    const ctx = actx();
    if (!ctx || !SETTINGS.soundOn) return;
    if (!noiseBuffer) {
        noiseBuffer = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
        const d = noiseBuffer.getChannelData(0);
        for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    const t = ctx.currentTime + (opts.delay || 0);
    const src = ctx.createBufferSource();
    src.buffer = noiseBuffer;
    const f = ctx.createBiquadFilter();
    f.type = opts.filter || 'lowpass';
    f.frequency.setValueAtTime(opts.freq || 2000, t);
    if (opts.to) f.frequency.exponentialRampToValueAtTime(opts.to, t + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime((opts.vol || 0.2) * SETTINGS.soundVolume, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(f); f.connect(g); g.connect(ctx.destination);
    src.start(t);
    src.stop(t + dur + 0.02);
}

// Every sound effect goes through here, so soundOn and soundVolume always apply
function sfx(name) {
    switch (name) {
        case 'jump': tone(320, 0.14, { to: 640, vol: 0.1 }); break;
        case 'rustle':
            noise(0.07, { filter: 'bandpass', freq: 3000, vol: 0.25 });
            noise(0.07, { filter: 'bandpass', freq: 2200, vol: 0.2, delay: 0.08 });
            break;
        case 'munch':
            for (let i = 0; i < 3; i++) {
                noise(0.06, { freq: 900, vol: 0.35, delay: i * 0.13 });
                tone(200, 0.06, { to: 130, vol: 0.12, delay: i * 0.13 });
            }
            tone(880, 0.1, { vol: 0.08, delay: 0.42 });
            tone(1320, 0.12, { vol: 0.08, delay: 0.5 });
            break;
        case 'crack':
            noise(0.05, { filter: 'highpass', freq: 2500, vol: 0.4 });
            noise(0.05, { filter: 'highpass', freq: 1800, vol: 0.35, delay: 0.07 });
            tone(140, 0.08, { vol: 0.12, delay: 0.02 });
            break;
        case 'break': noise(0.45, { freq: 2500, to: 200, vol: 0.4 }); break;
        case 'splash': noise(0.5, { freq: 3500, to: 250, vol: 0.45 }); tone(500, 0.2, { to: 150, vol: 0.06, type: 'sine' }); break;
        case 'lose': tone(440, 0.35, { to: 180, vol: 0.12 }); break;
        case 'lifeUp': [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.12, { vol: 0.09, delay: i * 0.08 })); break;
        case 'win': [523, 659, 784, 659, 784, 1047].forEach((f, i) => tone(f, 0.14, { vol: 0.09, delay: i * 0.1 })); break;
        case 'tinkle': tone(2400, 0.08, { vol: 0.06, type: 'triangle' }); tone(2900, 0.08, { vol: 0.05, type: 'triangle', delay: 0.09 }); break;
        case 'shatter': noise(0.18, { filter: 'highpass', freq: 3000, vol: 0.3 }); tone(1800, 0.1, { vol: 0.05, type: 'triangle' }); break;
        case 'growl': tone(95, 0.5, { to: 70, vol: 0.2, type: 'sawtooth' }); noise(0.4, { freq: 400, vol: 0.2 }); break;
        case 'squeak': tone(900, 0.08, { to: 1400, vol: 0.07, type: 'triangle' }); tone(1100, 0.08, { to: 1600, vol: 0.07, type: 'triangle', delay: 0.1 }); break;
        case 'climb': tone(500 + Math.random() * 120, 0.04, { vol: 0.05 }); break;
        case 'gust': noise(1.6, { filter: 'bandpass', freq: 400, to: 1500, vol: 0.35 }); break;
        case 'sparkle': [1047, 1319, 1568, 2093].forEach((f, i) => tone(f, 0.15, { vol: 0.07, type: 'triangle', delay: i * 0.06 })); break;
        case 'magic': for (let i = 0; i < 16; i++) tone(523 * Math.pow(2, i / 8), 0.2, { vol: 0.06, type: 'triangle', delay: i * 0.08 }); break;
        case 'blip': tone(660, 0.025, { vol: 0.03 }); break;
    }
}

function noteFreq(n) {
    const m = n.match(/^([A-G])(#?)(\d)$/);
    if (!m) return 0;
    const semis = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }[m[1]] + (m[2] ? 1 : 0);
    const midi = 12 * (parseInt(m[3], 10) + 1) + semis;
    return 440 * Math.pow(2, (midi - 69) / 12);
}

const TRACKS = {
    cozy: {
        bpm: 126,
        lead: 'E5 - G5 E5 D5 - C5 - D5 E5 G5 - A5 G5 E5 - C5 - E5 G5 A5 - G5 E5 D5 - - - - - - - ' +
              'E5 - G5 E5 D5 - C5 - D5 E5 G5 - A5 - C6 - A5 G5 E5 D5 C5 - D5 - C5 - - - - - - -',
        bass: 'C3 - G3 - C3 - G3 - F2 - C3 - F2 - C3 - A2 - E3 - A2 - E3 - G2 - D3 - G2 - B2 - ' +
              'C3 - G3 - C3 - G3 - F2 - C3 - F2 - A2 - F2 - C3 - G2 - D3 - C3 - G2 - C3 - - -'
    },
    tense: {
        bpm: 168,
        lead: 'A4 - A4 C5 B4 - A4 E4 A4 - A4 C5 D5 - C5 B4 F4 - F4 A4 G4 - F4 E4 E4 F4 G#4 B4 E5 - D5 B4',
        bass: 'A2 A2 A3 A2 A2 A2 A3 A2 A2 A2 A3 A2 A2 A2 A3 A2 F2 F2 F3 F2 F2 F2 F3 F2 E2 E2 E3 E2 E2 E2 G#2 B2'
    },
    cave: {
        bpm: 100,
        lead: 'E5 - - B4 - - G5 - F#5 - - D5 - - B4 - E5 - - B4 - - C6 - B5 - - - - - - -',
        bass: 'E2 - - - B2 - - - D2 - - - A2 - - - C2 - - - G2 - - - B1 - - - F#2 - - -'
    }
};

const WIZARD_THEME = [['G3', 0.5], ['G3', 0.25], ['G3', 0.25], ['C4', 1], ['-', 0.25], ['G3', 0.25], ['C4', 0.25],
    ['E4', 0.25], ['G4', 1.5], ['F#4', 0.25], ['G4', 0.25], ['C5', 2]];

function startMusic(name) {
    const tr = TRACKS[name];
    if (!tr.leadNotes) {
        tr.leadNotes = tr.lead.trim().split(/\s+/);
        tr.bassNotes = tr.bass.trim().split(/\s+/);
    }
    music = { name: name, track: tr, step: 0, next: 0, pausedUntil: 0 };
}

function switchMusic(name) {
    if (music && music.name === name) return;
    const paused = music ? music.pausedUntil : 0;
    startMusic(name);
    music.pausedUntil = paused;
}

function tickMusic() {
    const ctx = actx();
    if (!ctx || !music || !SETTINGS.musicOn || ctx.state !== 'running') return;
    const tr = music.track;
    const stepDur = 60 / tr.bpm / 2;
    if (ctx.currentTime < music.pausedUntil) { music.next = music.pausedUntil; return; }
    if (music.next < ctx.currentTime) music.next = ctx.currentTime + 0.05;
    while (music.next < ctx.currentTime + 0.25) {
        playStep(tr.leadNotes, music.step, music.next, stepDur, 'square', 0.05);
        playStep(tr.bassNotes, music.step % tr.bassNotes.length, music.next, stepDur, 'triangle', 0.12);
        music.step = (music.step + 1) % tr.leadNotes.length;
        music.next += stepDur;
    }
}

function playStep(notes, i, when, stepDur, type, vol) {
    const n = notes[i];
    if (!n || n === '-') return;
    let len = 1;
    while (len < 4 && notes[(i + len) % notes.length] === '-') len++;
    musicNote(noteFreq(n), when, len * stepDur * 0.9, type, vol);
}

function musicNote(freq, when, dur, type, vol) {
    const ctx = actx();
    if (!ctx || !freq) return;
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(freq, when);
    const g = ctx.createGain();
    const v = vol * SETTINGS.musicVolume;
    g.gain.setValueAtTime(v, when);
    g.gain.setValueAtTime(v, when + dur * 0.7);
    g.gain.exponentialRampToValueAtTime(0.0001, when + dur);
    o.connect(g);
    g.connect(ctx.destination);
    o.start(when);
    o.stop(when + dur + 0.02);
}

// Lord Bartholomew's dramatic 5-second theme
function playWizardTheme() {
    const ctx = actx();
    if (!ctx || !SETTINGS.musicOn) return;
    const beat = 60 / 84;
    let t = ctx.currentTime + 0.05;
    WIZARD_THEME.forEach(([n, b]) => {
        const f = noteFreq(n);
        if (f) {
            musicNote(f, t, b * beat * 0.95, 'sawtooth', 0.07);
            musicNote(f / 2, t, b * beat * 0.95, 'square', 0.05);
        }
        t += b * beat;
    });
    if (music) music.pausedUntil = t + 0.2;
}

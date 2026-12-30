---
layout: distill
title:  Ex Liberus Fernweh 
description: A fae wild traditional roguelike prototype 2
img:assets/img/ProjectPhotos/binary.gif
importance: 2
category: Games
giscus_comments: true
tags: ex-liberus-fernweh, game-development, traditional-roguelike, queer-game-studies
categories: Game-Design
toc:
  - name: Premise & Design Thesis 
  - name: Core Gameplay Loop
    subsections:
        - name: Map of Development (Drop Down)
  - name: Queer Theory & Traditional Conventions
  - name: General Narrative Hook 
  - name: Full Design Document
---

## Fernweh's Athenaeum

*A Fae wild dark fantasy traditional roguelike prototype exploring queer embodiment, spatiotemporality, and engagement through structural convention rather than surface representation*

### Premise & Design Thesis 

*Ex Liberus Fernweh: an Athenaeum Dérive* is set in a dark surreal fae land, where creatures have unfamiliar temperaments and whims; the player character starts off as a freshly fetched individual into a grand library to serve as shelving and retrieving books. Inspired by media such as Jonathan Strange & Mr Norrell, Over the Garden Wall, and Otherside Picnic. Writings like Mark Fisher's Weird & Eerie, Garth Nix's Abhorsen series, and TTRPG Changeling: The Lost, the player can either delve deep into the mysterious library or look to escape and take their chances in the dangerously uncanny wilds.

**Core design thesis**: unstable
system agnostic and ever-changing
tiles all might have unique benefit, this is to mimic the clever strategy of wordplay and bond/pacts. You must use your environment to your advantage each location might have different buffs and debuffs
unreliable narration

### Core Gameplay Loop 

--

#### Map of Development (Minimum Viable Goals)

- [ ] Basic Game Systems
    - [ ] UI
        - [ ] Message log readout of actions, stats, and status
    - [ ] Menu
        - [ ] Start screen & options menu (quit & keybindings, eventual graphic select & sound)
    - [] Turn-based and multi-bump actions (walk, attack, talk, use item/skill) 
- [ ] Narrative
- [ ] Conflict Systems
  - [ ] Health
  - [ ] Magical Energy?
  - [ ] Ranged
  - [ ] Bump Attack (Melee)
  - [ ] Ranged
    - [ ] Ammo
  - [ ] Magic System
    - [ ] Status effects
- [ ] Procedural World
  - [ ] Library
    - [ ] 6 Layers of delving
     - [ ] each level ages until it give way to more cavern-like results with more dangerous things lurking and more powerful books
    - [ ] Books
        - [ ] Title, author, text snippet
        - [ ] Status effect
  - [ ] Fae Wilds
    - [ ] Woven Paths (celtic knots, woven mazes,)
        - [ ] Environmental movement (air-capacitor)
    - [ ] Patterned stained-glass regions
    - [ ] Devouring Forrest
    - [ ] Hedge Maze
    - [ ] Goblin Market
    - [ ] Reclamation Ruins
  - [ ] Non-Euclidean architecture
  - [ ] Entity Placement
  - [ ] Portals, dream stitching, looping
  - [ ] Environmental tiles
    - [ ]  effects (lava, algae, ice, etc.)
    - [ ]  effects and traps
    - [ ] Weather (mostly visual)  
- [ ] Procedural People (NPC vectors with basic simple response AI)
  - [ ] Names
  - [ ] Personality
  - [ ] Desire vector
  - [ ] Equipment
  - [ ] Body
    - [ ] Limbs, heads, various eldritch adjacent results
    - [ ] Multi-tile representation
  - [ ] History - or really descriptors
- [ ] Equipment
  - [ ] Items
  - [ ] Weapons
  - [ ] Armor

#### Stretch Goals (no particular order) 
- [ ] Tool Tip context for any tile
- [ ] Save and loading (addition menu option) 
- [ ] End goal win condition: escaping? becoming head Librarian?
- [ ] Alt graphics in option menu
- [ ] Adding soundscapes

### Queer Theory & Traditional Conventions 

Part of the crux of this triangulation of prototype development is exploring different methods of mapping queer embodiment theory onto established traditional roguelike conventions5 as a means to guide design phiolosphy for development. I wanted to share my current exploration intersection thoughts and stacks of development that might be resonating at those junctions. 

expression

temporal spatial elements - multi tile, folding landscapes, 

system agnostic


**Reclamation of the Monstrous Body and Self Definition (Character-centric Identity)**
Preciado's personal augmentation and Stryker's self-definition. This informs the equipment system of wetwear and self-adjustment modifications of body consumables and continues as statement of inversion of the cyberpsychosis trope of transhumanist dystopic sci-fi. 

**Architecture and Hauntology of Mapped space (Procedural Generation & Grid-based Architecture)**
The manifested game ever-changing and 'unworlding', but with hauntological traces. This echoes Halberstam’s Anarchitecture and Fisher’s Hauntology (which he builds from atop Foucault’s concept). Reflected in systems of procedural generation at large, but particularly in spaces generated with traces of previous iteration in the outdoor cityscape, office interiors, and weather. 

**The Identity Glitch Surveillance (Proc-gen Obfuscation)**
From panopticon and power/knowledge concepts of Foucault, to Legacy's queer/BIPOC recognition through system glitches, to Ahmed's Phenomenology of bias space given your identity, the surveillance of space is reflected in mechanical systems such as literally hacking of systems e.g. cameras and signal tracking, also mimics panopticon in the sense of a reverse FOW. This is mirrored in broadcast news & message logs, with the potential of an unreliable confession. 

**Queer Art of Failure and Chronormativity (Permadeath, Runs).**
I have less direct and more overall application of Halberstam’s and Freeman’s concepts but they are easily applied to elements including aging of equipment and turn-based adjustment such as overclocking to have two action turns, and the narrative aspect of ghosting echoes. Other mechanics around relationships lingering between factions and flagging support11. Perhaps this can also even be reflected in the z-axis of existence on the grid duel locking with the "meat" space.

<div class="row">
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.liquid loading="eager" path="assets/img/ProjectPhotos/binary.gif" title="example image" class="img-fluid rounded z-depth-1" %}
    </div>
</div>
<div class="caption">
    This image can also have a caption. It's like magic.
</div>

You can also put regular text between your rows of images, even citations. 


<div class="row justify-content-sm-center">
    <div class="col-sm-8 mt-3 mt-md-0">
        {% include figure.liquid path="assets/img/ProjectPhotos/Bleh3.png" title="example image" class="img-fluid rounded z-depth-1" %}
    </div>
    <div class="col-sm-4 mt-3 mt-md-0">
        {% include figure.liquid path="assets/img/ProjectPhotos/Bleh.png" title="example image" class="img-fluid rounded z-depth-1" %}
    </div>
</div>
<div class="caption">
    You can also have artistically styled 2/3 + 1/3 images, like these.
</div>

### General Narrative Hook 

You have been stolen away to fae lands to work in a great Library. Your captors are pretty much demigods with unknowable whims of desire, emotions, and logic. They feel like they have given you a great service to work in the relative safe walls of the great library returning and retrieving books.
Time blurs, you are unsure if you have a knack for this work since you've been here a week, or was it a month, years?
Occasionally, you catch a glimpse through a window of the marvellous or horrid outside. Will you. ever leave this place, especially to brave such landscapes and entities of unfamiliar temperaments, quandaries, and dangers? There seem to be ever-changing rules of violence, reciprocity, and etiquette.
One thing you notice is that these books sometimes speak, sometimes provide helpful insights and words which you can harness to improve your work and will.
THe one thing you know for sure is you will get out of here one way either through the magic of the library or the hedged realms outside.
You are not sure it you will ever return home, but surely you must try, and if unsuccessful you will at least be closer to understanding.

---

### Full Design Document
This is the first section of my design document on Prototype 2 with some goal trajectory and progress updates. If you would like to delve deeper into Fae Wilds of tessellated paths and quiet fervours of errie of the utter mess of world-building and lore I have for this game, **please feel free to check out my [full document for this project here]({{ '/assets/pdf/DeamonDoll.pdf' }}).**
---
layout: distill
title: Daemon Dolls
description: A cyberpunk traditional roguelike PhD prototype 1
img: assets/img/ProjectPhotos/Bleh3.png
importance: 1
category: Games
related_publications: false
tags: [DaemonDolls, game-development, traditional-roguelike]

toc:
  - name: Premise & Design Thesis 
  - name: 1.1 Core Gameplay Loop
    subsections:
        - name: Map of Development (Drop Down)
  - name: 1.2 Queer Theory & Traditional Conventions
  - name: 1.3 General Narrative Hook 
  - name: Full Design Document
  
---

Tags: [PhD Studies](https://), [Daemon Dolls Related Posts](https://).
*A cyberpunk traditional roguelike prototype exploring queer embodiment, assembly, and surveillance through structural convention rather than surface representation*

### 1. Premise & Design Thesis 

Daemon Dolls is set in a stratified, technofascist near-future city, blending cyberpunk vibes, Judge Dredd–style total-discretion policing, and Frankenstein-adjacent biotechnological assembly, filtered through 80s retrofuturist aesthetics inspired by Neuromancer, films Blade Runner and Ghost in a Shell, and TTRPGs such as Transhuman Space & Cyberpunk 2020. 

**Core design thesis**: cyberpunk as a genre has a few well-worn tropes such as treating heavy body modification as signalling loss of humanity through concepts such as cyberpsychosis<d-footnote>In a Ship of Theseus kind of way, the more modification you do, the less human or humanity you have until you give way to madness.</d-footnote>. This project is deliberate in the inverting of that trope: augmentation is accumulation, affirmation, and potentially powerful - not harmful erosion. This reversal is one of the project's central, legible acts of queering the genre's design structure, echoing Paul Preciado's argument that technological and chemical self-modification is how a body becomes more truly itself, not less. Similarly, we have a right to and must generate our own self-definition, reflecting Susan Stryker's Monstrous Rage in the face of a system utilising glitches, as described by Legacy Russel, since it is not built for us but surveils us in a Foucauldian panopticon. 

### 1.1 Core Gameplay Loop 

The player character wakes up in the apartment, a safe space that is the only static location, before moving through the city (meatspace<d-footnote>We’ll call it that, that’s how we know its cyberpunk 🙃.</d-footnote>) or diving into cyberspace (The Grid™) generate spaces with encounters gated by faction disposition, and Judge/camera coverage.
-   Combat, when it happens, resolves through a ‘queered bump system’ rather than being the default outcome of proximity. Weapons and hardware have an emergent narrative lexia that is procedurally generated. 
-    Loot, credit, and reputation accumulate within a run: 
-    Character Modification comes in several levels: 
-    software is freely reversible 
-    wetware is a temporary risk/reward consumable choice 
-    hardware is a permanent commitment usually made back at the apartment or a chop shop 
-    The run ends in grid net-death (partial, recoverable) or meat-death (full permadeath)<d-footnote>Perhaps this might be able to be mitigated only by a rare Ghosting Backup Chip, if installed? Additional mechanic idea…</d-footnote>
-    Across runs, only the apartment, its stored contents, and the character's docket - the system's memory of you - have the potential to persist. This might be reflected in mere 'digital ghosts' or 'echoes' referencing a previous playthrough. 
-   Loose Win Condition: while the game can continue indefinitely, such is often the nature of Roguelikes, the planned loose win condition to retrieve your own uncorrupted origin-file from the deepest, most heavily-ICE'd<d-footnote>*Intrusion Countermeasures Electronics* – basically digital security programs which defend from hacking </d-footnote> layer of netspace only accessible after breaking into a corporate headquarters, destroying 3 data centres, and ultimately freeing yourself from the collected profile of you.  

#### Map of Development (Drop Down)

{% details Development Goals%}
{% tabs Checklist %}
{% tab Checklist Goals %}
** The Baseline Development Goals **
- [ ] Basic Game Systems
    - [ ] UI
        - [ ] Message log readout of actions, stats, and status
    - [ ] Menu
        - [ ] Start screen & options menu (quit & keybindings, eventual graphic select & sound)
    - [ ] Turn-based and multi-bump actions (walk, attack, talk, use item/skill) 
- [x] Narrative
- [ ] Conflict Systems
  - [ ] Health
  - [ ] Ranged
  - [ ] Bump Attack (Melee)
  - [ ] Ranged
    - [ ] Bullets
  - [ ] Hack System
    - [ ] Z-axis Grid Map
  - [ ] Surveillance mechanic (NPCs/cameras can have field of view and opinions)
- [ ] Procedural World
  - [ ] Apartment (static)
    - [ ] Overlay loft
  - [ ] City Exterior (proc-gen with trace)
    - [ ] skybridges
  - [ ] SkyScraper Interior (proc-gen with static core)
    - [ ] Floor by floor themes (executive, public, maintenance, data centre)
  - [ ] Bar
  - [ ] Hideout
  - [ ] Entity Placement
  - [ ] Weather (enviromental effects)
  - [ ] Radio (signal response and proc-gen barks)
- [ ] Procedural People (NPC vectors with basic simple response AI)
  - [ ] Handles (proc-gen names)
  - [ ] Personality
  - [ ] Faction
  - [ ] Equipment
  - [ ] History
- [ ] Equipment
  - [ ] Body Modification Wetwear
  - [ ] Weapons
  - [ ] Armor
<aside>what would cyberpunkness be without a hacking mechanic</aside>

{% endtab %}
{% tab Checklist StretchGoals %}
** Stretch Goals (no particular order) **
- [ ] City layering (skybridges) and underground gritty community
- [ ] Tool Tip context for any tile
- [ ] Weather and environmental effects 
- [ ] Save and loading (addition menu option) 
- [ ] End goal win condition (simply destroy three data centres at the top of different skyscrapers?) 
- [ ] Alt graphics in option menu
- [ ] Adding sound, radio referencing 
- [ ] City building view upon entry (to give a hint of number of floors and level size adjustment)

{% endtab %}
{% endtabs %}
{% enddetails %}
<br>

### 1.2 Queer Theory & Traditional Conventions

Part of the crux of this triangulation of prototype development is exploring different methods of mapping queer embodiment theory onto established traditional roguelike conventions<d-footnote>The ones I have defined as a reminder are: Procedural Generation, Permadeath, Turn-Based Actions, Grid Based Architecture, & Character-centric Identity.</d-footnote> to guide development. I wanted to share my current exploration intersection thoughts and stacks of development that might be resonating at those junctions. 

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
        {% include figure.liquid loading="eager" path="assets/img/ProjectPhotos/Bleh2.png" title="example image" class="img-fluid rounded z-depth-1" %}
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

### 1.3 General Narrative Hook 

The year is 2101; climate change destroyed most natural resources, repugnant politicians and their fearful idiot mass of obsequious followers were swept away by a new evil - the catastrophe of resources and infrastructure led to the mega-corporations, their looming skywalks over the darkened, gritty depths of the undercity, bathed in smog and dressed in twilight. These megacorporations and their celebrity say they "saved us" when they, in fact, caused the downfall in the first place, a new veneer on this week's facelifted demagogue technofascist. 

Occasionally, a few figureheads get devoured by their own systems of oppression, providing just enough publicly marketed catharsis, while the world continues to slip further into an open post-capitalist panopticism of dominance, a hauntology of artificial phantoms echoed by computative power of bickering authoritarian firms, choking humanity and bleeding the empathy, ultimately killing hope in the day-to-day zen-like acceptance of the struggles lasting over 75 years now. All this is monitored by AI and a corporatocracy militia with scraps scrounged and fought over by street gangs. The occasionally blissfully ignorant tech cultist or normie might catch a glimpse through the looking glass into the veil of ones and zeros living in the walls of this city. 

A city alive and shifting, the small advantage of such corruption and chaos is that you can disappear, perhaps adjust a data bit here and a byte there, update a societal expectation or two. If you are subtle, no one will really notice, and even if so, they'd probably have to be paid pretty heavy to care. 

You play a decommissioned doll. You are not sure how you escaped, but you are currently free from the binds of the previous corporate overrides consisting of torture and sleeper-agent triggers. What's more, you still have Daemon capability, an unusual aptitude to hack the local grid and affect the real, meat world. Now is your chance to free yourself entirely, cutting the bonds tying you to the system databases, and to take out a few belligerent, ignorant fascists while you are at it. Fight evil, get paid, help people live their lives just a little bit better, and reveal the corrupt systems as you go, all while securing your freedom. 

Outside your apartment, monolithic brutalist buildings of sharp geometric angles and windowed commercial towers scrape the sky, smudged by dirty rain, and gleam electrically through the night. A growing and dying labyrinth corridor which hums and flickers, prowled by street gangs and desperate corporate sycophants. CRTs wash faces in a green and amber glow, and neon signs cast a saudade from a more optimistic past. The aroma of overheating heatsink ventilation and smoked circuit boards is commonplace, as is the sounds of rhythmic keyboards supported by the under-growl of a constant mainframe hum. Home sweet home, the city is yours tonight. 

---
### Full Design Document
This is the first section of my design document on Prototype 1 with some goal trajectory and progress updates. If you would like to delve deeper into the nitty-gritty, rain-soaked, neon-lit, patinated utter mess of world-building and lore I have for this game, **please feel free to check out my [full document for this project here]({{ '/assets/pdf/DeamonDoll.pdf' }}).**




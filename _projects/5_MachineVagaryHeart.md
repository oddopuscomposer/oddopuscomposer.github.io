---
layout: distill
title: The Vagary Transducer
description: A Game Boy post-apocalypse puzzle game
img: assets/img/ProjectPhotos/Bleh3.png
importance: 2
category: Games
tags: vagary-transducer, game-development, puzzle-adventure
tabs: true

toc:
  - name: Premise & Design Thesis 
  - name: Core Gameplay Loop
    subsections:
        - name: Map of Development (Drop Down)
  - name: General Narrative 

---
*La machine est la dévoreuse de cœurs.*

**Page in progress.**

I decided to explore making a game in the GB Studio engine, which was delightful in its restriction but freeing in its accessible event based coding and minimal pixel art capabilities.

Narrative Pensive Apocalyptic Puzzler

### Premise & Design Thesis 

### Core Gameplay Loop 

#### Map of Development (Drop Down)
{% details Development Goals%}

{% tabs Checklist %}
{% tab Checklist Goals %}
** The Baseline Development Goals **
- [ ] Basic Game Systems
    - [ ] UI
        - [ ] Internal Dialogue
    - [ ] Menu
        - [ ] Start screen & options menu (quit, keybindings, sound off)
        - [ ] Save / Load
- [ ] Narrative
    - [x] Room One
    - [ ] Room Two
- [ ] Conflict Systems
  - [ ] Puzzles
    - [ ] Puzzle One Switches (Reverse)
    - [ ] Puzzle Two Mirror
    - [ ] Puzzle Three Match
    - [ ] Puzzle Four Mismatch Lock in
    - [ ] Puzzle Five Binary
    - [ ] Puzzle Six Timed Clock
    - [ ] Puzzle Seven Pattern
    - [ ] Puzzle Eight Mismatch
    - [ ] Puzzle nine
    - [ ] Puzzle Ten Button Press
- [ ] Graphics
  - [ ] Top Down World
  - [ ] UI
    - [ ] Puzzle Elements
    - [ ] Font
- [ ] Music
  - [ ] Room One
  - [ ] Room Two
  - [ ] Alt Track
  - [ ] UI Sound Effects?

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

<div class="row">
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.liquid loading="eager" path="assets/img/ProjectPhotos/Bleh3.png" title="example image" class="img-fluid rounded z-depth-1" %}
    </div>
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.liquid loading="eager" path="assets/img/3.jpg" title="example image" class="img-fluid rounded z-depth-1" %}
    </div>
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.liquid loading="eager" path="assets/img/5.jpg" title="example image" class="img-fluid rounded z-depth-1" %}
    </div>
</div>
<div class="caption">
    Caption photos easily. On the left, a road goes through a tunnel. Middle, leaves artistically fall in a hipster photoshoot. Right, in another hipster photoshoot, a lumberjack grasps a handful of pine needles.
</div>
<div class="row">
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.liquid loading="eager" path="assets/img/5.jpg" title="example image" class="img-fluid rounded z-depth-1" %}
    </div>
</div>
<div class="caption">
    This image can also have a caption. It's like magic.
</div>

You can also put regular text between your rows of images.
Say you wanted to write a little bit about your project before you posted the rest of the images.
You describe how you toiled, sweated, _bled_ for your project, and then... you reveal its glory in the next row of images.

<div class="row justify-content-sm-center">
    <div class="col-sm-8 mt-3 mt-md-0">
        {% include figure.liquid path="assets/img/6.jpg" title="example image" class="img-fluid rounded z-depth-1" %}
    </div>
    <div class="col-sm-4 mt-3 mt-md-0">
        {% include figure.liquid path="assets/img/11.jpg" title="example image" class="img-fluid rounded z-depth-1" %}
    </div>
</div>
<div class="caption">
    You can also have artistically styled 2/3 + 1/3 images, like these.
</div>

The code is simple.
Just wrap your images with `<div class="col-sm">` and place them inside `<div class="row">` (read more about the <a href="https://getbootstrap.com/docs/4.4/layout/grid/">Bootstrap Grid</a> system).
To make images responsive, add `img-fluid` class to each; for rounded corners and shadows use `rounded` and `z-depth-1` classes.
Here's the code for the last row of images above:


### General Narrative 

// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "About",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-dev-blog",
          title: "Dev Blog",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/blog/";
          },
        },{id: "dropdown-bookshelf",
              title: "Bookshelf",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "/books/";
              },
            },{id: "dropdown-blog",
              title: "Blog",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "/blog/";
              },
            },{id: "post-procedural-generation-of-text",
        
          title: "Procedural Generation of Text",
        
        description: "procedural generation of names, honorifics, and epithets",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/proc-gen-part-1-names/";
          
        },
      },{id: "books-50-years-of-text-games-amp-58-further-explorations",
          title: '50 Years of Text Games&amp;amp;#58; Further Explorations',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/50%20Years%20of%20Text%20Games%20Further%20Explorations/";
            },},{id: "books-50-years-of-text-games-amp-58-from-oregon-trail-to-a-i-dungeon",
          title: '50 Years of Text Games&amp;amp;#58; From Oregon Trail to A.I. Dungeon',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/50%20Years%20of%20Text%20Games/";
            },},{id: "books-ascii-sprites-and-symbolic-graphics-rogulike-celebration",
          title: 'ASCII, Sprites, and Symbolic Graphics (Rogulike Celebration)',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/ASCII_Sprites_Symbolic_Graphics/";
            },},{id: "books-a-dark-room",
          title: 'A Dark Room',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/A_Dark_Room/";
            },},{id: "books-a-theory-of-fun",
          title: 'A Theory of Fun',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/A_Theory_Of_Fun/";
            },},{id: "books-arcade-game-typography",
          title: 'Arcade Game Typography',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/Arcade%20Game%20Typography/";
            },},{id: "books-balatro",
          title: 'Balatro',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/Balatro/";
            },},{id: "books-baulder-39-s-gate-3",
          title: 'Baulder&amp;#39;s Gate 3',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/BaulderGate3/";
            },},{id: "books-boyfriend-dungeon",
          title: 'Boyfriend Dungeon',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/BoyfriendDungeon/";
            },},{id: "books-cave-story",
          title: 'Cave Story',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/CaveStoryPlus/";
            },},{id: "books-caves-of-qud",
          title: 'Caves Of Qud',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/CavesOfQud/";
            },},{id: "books-cherry-tree-high-comedy-club",
          title: 'Cherry Tree High Comedy Club',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/CherryTreeHighComedyClub/";
            },},{id: "books-citizen-sleeper",
          title: 'Citizen Sleeper',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/CitizenSleeper1/";
            },},{id: "books-citizen-sleeper-2",
          title: 'Citizen Sleeper 2',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/CitizenSleeper2/";
            },},{id: "books-codex-seraphinianus",
          title: 'Codex Seraphinianus',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/Codex%20Seraphinianus/";
            },},{id: "books-end-to-end-procedural-generation-in-caves-of-qud-gdc",
          title: 'End-to-End Procedural Generation in Caves of Qud (GDC)',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/EndToEndProceduralInCavesOfQud/";
            },},{id: "books-exploring-roguelikes",
          title: 'Exploring Roguelikes',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/Exploring_Roguelikes/";
            },},{id: "books-fire-emblem-three-houses",
          title: 'Fire Emblem Three Houses',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/FireEmblemThreeHouses/";
            },},{id: "books-the-timeless-way-of-building",
          title: 'The Timeless Way of Building',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/FromASCIIArtToComicSans/";
            },},{id: "books-game-magic-amp-58-a-designer-39-s-guide-to-magic-systems-in-theory-and-practice",
          title: 'Game Magic&amp;amp;#58; A Designer&amp;#39;s Guide to Magic Systems in Theory and Practice',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/Game_Magic_Designer/";
            },},{id: "books-gender-amp-58-a-graphic-guide",
          title: 'Gender&amp;amp;#58; A Graphic Guide',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/Gender_a_Graphic_Guide/";
            },},{id: "books-hades-ii",
          title: 'Hades II',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/HadesII/";
            },},{id: "books-haven",
          title: 'Haven',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/Haven/";
            },},{id: "books-how-to-lie-with-maps",
          title: 'How to Lie with Maps',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/How_To_Lie_With_Maps/";
            },},{id: "books-infra-arcana",
          title: 'Infra Arcana',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/InfraArcana/";
            },},{id: "books-inkenfell",
          title: 'Inkenfell',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/Inkenfell/";
            },},{id: "books-the-game-narrative-kaleidoscope",
          title: 'The Game Narrative Kaleidoscope',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/Kaleidoscope_The_Game_Narrative/";
            },},{id: "books-the-making-of-dwarf-fortress",
          title: 'The Making of Dwarf Fortress',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/Making_of_Dwarf_Fortress/";
            },},{id: "books-manifestations-of-queerness-in-video-games",
          title: 'Manifestations of Queerness In Video Games',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/Manifestations_Of_Queerness_In_Video_Games/";
            },},{id: "books-mapping-it-out-amp-58-an-alternative-atlas-of-contemporary-cartographies",
          title: 'Mapping It Out&amp;amp;#58; An Alternative Atlas of Contemporary Cartographies',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/MappingItOut/";
            },},{id: "books-nethack",
          title: 'Nethack',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/Nethack/";
            },},{id: "books-princessrl",
          title: 'PrincessRL',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/PrincessRL/";
            },},{id: "books-procedural-generation-in-game-design",
          title: 'Procedural Generation in Game Design',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/Procedural_Generation_in_Game_Design/";
            },},{id: "books-procedural-storytelling-in-game-design",
          title: 'Procedural Storytelling in Game Design',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/Procedural_Storytelling_in_Game_Design/";
            },},{id: "books-queer-as-folklore",
          title: 'Queer as Folklore',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/Queer_As_Folklore/";
            },},{id: "books-queer-amp-58-a-graphic-guide",
          title: 'Queer&amp;amp;#58; A Graphic Guide',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/Queer_a_Graphic_Guide/";
            },},{id: "books-rainbow-arcade-over-30-years-of-queer-video-game-history",
          title: 'Rainbow Arcade over 30 Years of Queer Video Game History',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/Rainbow%20Arcade/";
            },},{id: "books-rise-of-the-videogame-zinster",
          title: 'Rise of the Videogame Zinster',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/Rise%20of%20the%20Videogame%20Zinster/";
            },},{id: "books-roguelike-radio-episode-83-amp-58-ascii",
          title: 'Roguelike Radio - Episode 83&amp;amp;#58; ASCII',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/Roguelike_Radio_ASCII/";
            },},{id: "books-roguelike-radio-episode-163-amp-58-interview-with-tanya-x-short",
          title: 'Roguelike Radio - Episode 163&amp;amp;#58; Interview with Tanya X. Short',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/Roguelike_Radio_Interview_TanyaX/";
            },},{id: "books-roguelike-radio-episode-155-amp-58-magic-systems",
          title: 'Roguelike Radio - Episode 155&amp;amp;#58; Magic Systems',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/Roguelike_Radio_Magic/";
            },},{id: "books-sexuality-amp-58-a-graphic-guide",
          title: 'Sexuality&amp;amp;#58; A Graphic Guide',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/Sexuality_a_Graphic_Guide/";
            },},{id: "books-shifting-genres-amp-58-limits-of-video-game-genre-taxonomy-in-roguelikes",
          title: 'Shifting Genres&amp;amp;#58; Limits of Video Game Genre Taxonomy in Roguelikes',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/Shifting_Genres_TaxonomyRoguelikes/";
            },},{id: "books-sister-bernadette-39-s-barking-dog",
          title: 'Sister Bernadette&amp;#39;s Barking Dog',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/Sister_Bernadettes_Barking_Dog/";
            },},{id: "books-slay-the-princess",
          title: 'Slay The Princess',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/SlayThePrincess/";
            },},{id: "books-spelunky",
          title: 'Spelunky',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/Splunky/";
            },},{id: "books-the-three-wise-monkeys-of-research-amp-58-epistemology-ontology-methodology",
          title: 'The Three Wise Monkeys of Research&amp;amp;#58; Epistemology, Ontology, Methodology',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/The%20Three%20Wise%20Monkeys%20of%20Research:%20Epistemology,%20Ontology,%20Methodology%20/";
            },},{id: "books-the-use-of-ascii-graphics-in-roguelikes-amp-58-aesthetic-nostalgia-and-semiotic-difference",
          title: 'The Use of ASCII Graphics in Roguelikes&amp;amp;#58; Aesthetic Nostalgia and Semiotic Difference',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/The%20Use%20of%20ASCII%20Graphics%20in%20Roguelikes/";
            },},{id: "books-thinking-with-type-2nd-edition",
          title: 'Thinking with Type (2nd Edition)',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/Thinking%20with%20Type/";
            },},{id: "books-titanium-court",
          title: 'Titanium Court',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/Titanium_Court/";
            },},{id: "books-the-big-reveal-amp-58-exploring-trans-femininity-in-metroid",
          title: 'The Big Reveal&amp;amp;#58; Exploring Trans Femininity in Metroid',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/TransFemininity_in_Metroid/";
            },},{id: "books-trans-amp-42-amp-58-a-quick-and-quirky-account-of-gender-variability",
          title: 'Trans&amp;amp;#42;&amp;amp;#58; A Quick and Quirky Account of Gender Variability',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/Trans_A_Quick_And_Quriky/";
            },},{id: "books-typewriter-art",
          title: 'Typewriter Art',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/Typewriter_Art/";
            },},{id: "books-videogame-architecture-amp-58-building-virtual-spaces",
          title: 'Videogame Architecture&amp;amp;#58; Building Virtual Spaces',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/VideoGameArchitectureBuildingVirtualSpaces/";
            },},{id: "books-videogame-atlas-amp-58-mapping-interactive-worlds",
          title: 'Videogame Atlas&amp;amp;#58; Mapping Interactive Worlds',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/VideoGameAtlasMappingInteractiveWorlds/";
            },},{id: "books-the-weird-and-eerie",
          title: 'The Weird And Eerie',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/WeirdAndEerie/";
            },},{id: "books-when-monsters-speak",
          title: 'When Monsters Speak',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/When_Monsters_Speak/";
            },},{id: "books-world-builders-on-world-building",
          title: 'World-Builders on World-Building',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/World-Builders_on_World-Building/";
            },},{id: "books-you-are-here-amp-58-personal-geographies-and-other-maps-of-the-imagination",
          title: 'You Are Here&amp;amp;#58; Personal Geographies and Other Maps of the Imagination',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/YouAreHere/";
            },},{id: "news-new-website-is-live-and-i-m-working-out-some-of-the-wrinkles-sparkles-blush",
          title: 'New website is live, and I’m working out some of the wrinkles! :sparkles:...',
          description: "",
          section: "News",},{id: "projects-daemon-dolls",
          title: 'Daemon Dolls',
          description: "Traditional Roguelike Prototype 1",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1_Deamon_Dolls/";
            },},{id: "projects-fernweh-39-s-athenaeum",
          title: 'Fernweh&amp;#39;s Athenaeum',
          description: "a project with a background image and giscus comments",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2_FernwehsAthenaeum/";
            },},{id: "projects-project-3-with-very-long-name",
          title: 'project 3 with very long name',
          description: "a project that redirects to another website",
          section: "Projects",handler: () => {
              window.location.href = "/projects/3_project/";
            },},{id: "projects-project-4",
          title: 'project 4',
          description: "another without an image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/4_project/";
            },},{id: "projects-project-5",
          title: 'project 5',
          description: "a project with a background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/5_project/";
            },},{id: "projects-project-6",
          title: 'project 6',
          description: "a project with no image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/6_project/";
            },},{id: "projects-project-7",
          title: 'project 7',
          description: "an other project with a background image and giscus comments",
          section: "Projects",handler: () => {
              window.location.href = "/projects/7_project/";
            },},{id: "projects-project-8",
          title: 'project 8',
          description: "a project with no image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/8_project/";
            },},{id: "projects-project-9",
          title: 'project 9',
          description: "another project with an image 🎉",
          section: "Projects",handler: () => {
              window.location.href = "/projects/9_project/";
            },},{
        id: 'social-bluesky',
        title: 'Bluesky',
        section: 'Socials',
        handler: () => {
          window.open("https://bsky.app/profile/nerdess.bsky.social", "_blank");
        },
      },{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%61%70%6C%65%6F%6E%68%61%72%74@%67%6D%61%69%6C.%63%6F%6D", "_blank");
        },
      },{
        id: 'social-instagram',
        title: 'Instagram',
        section: 'Socials',
        handler: () => {
          window.open("https://instagram.com/nerdessmusic", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/aleonhart", "_blank");
        },
      },{
        id: 'social-rss',
        title: 'RSS Feed',
        section: 'Socials',
        handler: () => {
          window.open("/feed.xml", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];

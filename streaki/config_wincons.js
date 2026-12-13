const STREAK_WINCONS = [
  {
    name: "3k+",
    core: true,
    shortName: "3K+",
    preview: "Get at least 3 kills by any means.",
    aliases: [
      "3k +",
      "3k or more"
    ],
    icon: "hatch",
    sections: [
      {
        icon: "killer",
        title: "Killer objective",
        status: "Win",
        description: "Get at least 3 kills. Both 3K and 4K count as wins."
      },
      {
        icon: "hatch",
        title: "Hatch escape",
        status: "Allowed",
        description: "The last survivor may escape through the hatch before or after the final generator is completed, provided you get at least 3 kills."
      },
      {
        icon: "gate",
        title: "Exit-gate escape",
        status: "Allowed",
        description: "The last survivor may escape through an exit gate even after all generators are completed, provided you get at least 3 kills."
      },
      {
        icon: "killer",
        title: "Fewer than 3 kills",
        status: "Loss",
        description: "A result of 0K, 1K or 2K ends the streak."
      },
      {
        icon: "dying",
        title: "Bleed-out",
        status: "Counts as a kill",
        description: "A survivor who bleeds out counts as a kill."
      }
    ]
  },

  {
    name: "4k/3k + hatch",
    core: true,
    shortName: "4K / 3K + Hatch",
    preview: "Get 4 kills, or get 3 kills with at least one generator still unfinished.",
    icon: "hatch",
    sections: [
      {
        icon: "killer",
        title: "Killer objective",
        status: "Win",
        description: "A 4K counts as a win. A 3K counts as a win if at least one generator is still unfinished."
      },
      {
        icon: "hatch",
        title: "Hatch escape with 3K",
        status: "Conditional",
        description: "A hatch escape counts as a win only if at least one generator is unfinished."
      },
      {
        icon: "gate",
        title: "Exit-gate escape with 3K",
        status: "Conditional",
        description: "The last survivor may escape through an exit gate only if at least one generator is still unfinished."
      },
      {
        icon: "generator",
        title: "Escape after the final generator",
        status: "Loss",
        description: "With 3K and all generators completed, an escape through either the hatch or an exit gate counts as a loss."
      },
      {
        icon: "killer",
        title: "Fewer than 3 kills",
        status: "Loss",
        description: "A result of 0K, 1K or 2K ends the streak."
      },
      {
        icon: "dying",
        title: "Bleed-out",
        status: "Counts as a kill",
        description: "A survivor who bleeds out counts as a kill."
      }
    ]
  },

  {
    name: "4k only, no hatch",
    core: true,
    shortName: "4K Only",
    preview: "Get all 4 kills. Any escape ends the streak.",
    icon: "hatch",
    sections: [
      {
        icon: "killer",
        title: "Killer objective",
        status: "Win",
        description: "You must kill all 4 survivors. Any result below 4K ends the streak."
      },
      {
        icon: "hatch",
        title: "Hatch escape",
        status: "Loss",
        description: "A hatch escape ends the streak, regardless of how many generators are unfinished."
      },
      {
        icon: "gate",
        title: "Exit-gate escape",
        status: "Loss",
        description: "An exit-gate escape ends the streak, even if you closed the hatch first and some generators were still unfinished."
      },
      {
        icon: "dying",
        title: "Bleed-out",
        status: "Counts as a kill",
        description: "A survivor who bleeds out counts as a kill."
      }
    ],
    aliases: [
      "4k only",
      "4k",
      "4 k"
    ]
  },

  {
    name: "group copycat",
    shortName: "Group Copycat",
    aliases: ["team virtus"],
    base: "3k+",
    preview: "Copy an opponent’s loadout and take turns playing killer. Win with at least 3 escapes as a survivor team or at least 3 kills as killer.",
    icon: "loadout",
    sections: [
      {
        icon: "loadout",
        title: "Copied loadout",
        status: "Conditional",
        description: "Use the loadout of an opponent from the previous match."
      },
      {
        icon: "team",
        title: "Killer rotation",
        status: "Conditional",
        description: [
          "After each survivor match, one player from the survivor group plays the next match as killer.",
          "No player takes another killer turn until everyone has had one."
        ]
      },
      {
        icon: "escape",
        title: "Survivor team",
        status: "Win",
        description: "At least 3 survivors must escape. Your team can win even if you are the one who dies."
      },
      {
        icon: "dying",
        title: "Two or more deaths",
        status: "Loss",
        description: "On the survivor side, 2 or more deaths end the streak."
      }
    ]
  },

  {
    name: "4k4+ (only 1 gen can be done)",
    shortName: "4K4+",
    base: "4k only, no hatch",
    preview: "Get 4 kills before survivors finish a second generator. Any escape ends the streak.",
    icon: "generator",
    sections: [
      {
        icon: "killer",
        title: "Generator limit",
        status: "Win",
        description: "You must kill all 4 survivors before they complete a second generator.",
      },
      {
        icon: "generator",
        title: "Second generator completed",
        status: "Loss",
        description: "Survivors may complete at most one generator. Completing a second ends the streak, even if you later get 4 kills."
      }
    ]
  },

  {
    name: "hex only 4k/3k + hatch",
    shortName: "Hex Only",
    base: "4k/3k + hatch",
    preview: "Use only Hex perks. Get 4 kills, or get 3 kills with at least one generator still unfinished.",
    icon: "loadout",
    sections: [
      {
        icon: "loadout",
        title: "Perk restriction",
        status: "Conditional",
        description: "Every equipped perk must be a Hex perk."
      }
    ]
  },

  {
    name: "old exposed",
    shortName: "Old Exposed",
    base: "4k/3k + hatch",
    preview: "Only pre-rework Shape matches count. Get 4 kills, or get 3 kills with at least one generator still unfinished.",
    icon: "hatch",
    sections: [
      {
        icon: "rules",
        title: "Eligible matches",
        status: "Conditional",
        description: "Only matches played as The Shape before his rework count."
      }
    ]
  },

  {
    name: "only slug 4k only, no hatch",
    shortName: "Only Slug",
    base: "4k only, no hatch",
    preview: "Get 4 kills using the Only Slug playstyle. Any escape ends the streak.",
    icon: "hatch",
    sections: [
      {
        icon: "dying",
        title: "Only Slug",
        status: "Allowed",
        description: "'Only Slug' refers to the playstyle. Get all 4 kills. Any escape ends the streak."
      }
    ]
  },

  {
    name: "only slug, no hook 4k only, no hatch",
    shortName: "Only Slug · No Hook",
    base: "4k only, no hatch",
    preview: "Get 4 kills without hooking. Any escape ends the streak.",
    icon: "hatch",
    sections: [
      {
        icon: "hook",
        title: "Hook restrictions",
        status: "Conditional",
        description: "Hooking is prohibited unless one of the exceptions below applies."
      },
      {
        icon: "hook",
        title: "Hooking exceptions",
        status: "Allowed",
        description: [
          "You may hook a survivor who has No Mither or Soul Guard equipped.",
          "Once all survivors are in the Dying State, you may hook them to save time."
        ]
      },
      {
        icon: "rules",
        title: "Hooking",
        status: "No exception",
        description: "Hooking a survivor outside these exceptions counts as a loss."
      
      }
    ]
  },

  {
    name: "rpd east showcase 2 days streak",
    shortName: "RPD East",
    base: "4k/3k + hatch",
    preview: "RPD East only during the two-day map showcase. Get 4 kills, or get 3 kills with at least one generator still unfinished.",
    icon: "hatch",
    sections: [
      {
        icon: "rules",
        title: "Map and dates",
        status: "Conditional",
        description: "Only matches played on the East Wing of Raccoon City Police Station during the two-day map showcase count."
      }
    ]
  },

  {
    name: "solo escape",
    shortName: "Solo Escape",
    preview: "Queue alone and escape by any means.",
    aliases: [
      "solo escapes"
    ],
    icon: "escape",
    sections: [
      {
        icon: "escape",
        title: "Solo queue",
        status: "No exception",
        description: "Queue alone."
      },
      {
        icon: "killer",
        title: "Teammate outcomes",
        status: "Allowed",
        description: "Only your own result matters. Your teammates may die or escape."
      },
      {
        icon: "gate",
        title: "Exit gate or hatch",
        status: "Win",
        description: "Hatch and exit-gate escapes both count, regardless of how many generators were completed."
      },
      {
        icon: "dying",
        title: "Death",
        status: "Loss",
        description: "Dying by any means, including bleeding out, ends the streak."
      },
      {
        icon: "rules",
        title: "Killer participation",
        status: "Conditional",
        description: [
          "The match counts as a win if the killer took part and then disconnected.",
          "The match also counts as a win if the killer took part and then gave up or went AFK."
        ]
      },
      {
        icon: "rules",
        title: "Killer inactivity",
        status: "Void",
        description: "Void the match if the killer did not take part, for example by staying AFK for the entire match or disconnecting within the first few seconds."
      },
      {
        icon: "team",
        title: "Teaming with the killer",
        status: "Void",
        description: "Void the match if a teammate works with the killer to find you."
      },
      {
        icon: "generator",
        title: "Early disconnect",
        status: "Void",
        description: "Void the match if a teammate disconnects while all five generators are still unfinished."
      }
    ]
  },

  {
    name: "copycat",
    shortName: "Copycat",
    base: "3k+",
    preview: "Copy an opponent’s loadout from the previous match. Escape as a survivor or get at least 3 kills as killer.",
    icon: "loadout",
    sections: [
      {
        icon: "loadout",
        title: "Copied loadout",
        description: "Use the loadout of an opponent from the previous match."
      },
      {
        icon: "team",
        title: "Roles",
        description: "Both killer and survivor matches count."
      },
      {
        icon: "escape",
        title: "Survivor objective",
        status: "Win",
        description: "As a survivor, escape through the hatch or an exit gate."
      },
      {
        icon: "dying",
        title: "Death",
        status: "Loss",
        description: "Dying by any means, including bleeding out, ends the streak."
      }
    ]
  },

  {
    name: "𝕋𝔼𝔸𝕄 𝔼𝕏𝕀𝕃𝕀𝕌𝕄",
    shortName: "Team Exilium",
    icon: "team",
    preview: "No win condition has been set.",
    sections: []
  },

  {
    name: "team escape",
    shortName: "Team Escape",
    icon: "escape",
    aliases: [
      "team escapes"
    ],
    sections: []
  },
];

function buildWinconRules(entries) {
  const rules = Object.create(null);
  const aliases = Object.create(null);
  const key = value => String(value || '').trim().toLowerCase().replace(/\s+/g, ' ');
  const lines = value => (Array.isArray(value) ? value : [value])
    .filter(text => typeof text === 'string' && text.trim());
  const byName = new Map(entries.map(entry => [key(entry.name), entry]));
  for (const entry of entries) {
    const name = key(entry.name);
    if (!name || rules[name]) {
      console.warn('Missing or duplicate win condition:', entry.name);
      continue;
    }
    const base = byName.get(key(entry.base));
    const readSections = sections => (sections || []).map(section => ({
      icon: section.icon || 'rules',
      title: section.title || 'Rule',
      status: section.status || '',
      lines: lines(section.description)
    })).filter(section => section.lines.length);
    const ownSections = readSections(entry.sections);
    const coreSections = readSections(base?.sections);
    const sections = [...ownSections, ...coreSections];
    const preview = lines(entry.preview)[0] || '';
    rules[name] = {
      name: entry.name,
      shortName: entry.shortName,
      core: entry.core === true,
      baseName: base?.shortName || base?.name,
      coreSectionCount: coreSections.length,
      icon: entry.icon || 'rules',
      preview,
      sections,
      description: [...lines(preview), ...sections.flatMap(section => section.lines)],
      exceptions: lines(entry.exceptions)
    };
  }
  for (const entry of entries) {
    for (const alias of entry.aliases || []) {
      const label = key(alias);
      if (!label || rules[label] || aliases[label]) {
        console.warn('Missing or duplicate win condition alias:', alias);
        continue;
      }
      aliases[label] = key(entry.name);
    }
  }
  return { rules, aliases };
}
const { rules: STREAK_WINCON_RULES, aliases: STREAK_WINCON_ALIASES } = buildWinconRules(STREAK_WINCONS);


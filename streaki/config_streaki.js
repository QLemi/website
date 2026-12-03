const STREAKS_PUBLIC_URL = 'https://qlemi.github.io/website/streaki/';

const STREAK_WINCON_RULES = {
  "team virtus": {
    "description": [
    "Each match uses an opponent’s loadout from the previous match.",
    "After each survivor match, one player from the survivor group plays the next match as killer.",
    "No player takes another killer turn until everyone has had one.",
    "A survivor win requires at least 3 survivors to escape.",
    "Two or more deaths end the streak.",
    "A killer win requires at least 3 kills.",
    "A hatch escape is allowed regardless of how many generators were completed.",
    "An exit-gate escape is allowed if the hatch was closed or all generators were completed.",
    "Bleed-outs count as kills."
  ]
  },
  "3k+": {
    "description": [
      "Get at least three kills. Both 3K and 4K count as wins.",
      "The last survivor may escape through the hatch before or after all generators are completed, provided you still get at least three kills.",
      "An exit-gate escape after you close the hatch or after all generators are completed also counts as a win, provided you still get at least three kills.",
      "A result below 3K ends the streak.",
      "Bleed-outs count as kills."
    ]
  },
  "4k only, no hatch": {
    "description": [
      "Only four kills count as a win.",
      "Any escape ends the streak.",
      "This includes hatch and exit-gate escapes regardless of how many generators were completed, even if you closed the hatch.",
      "Bleed-outs count as kills."
    ]
  },
  "4k/3k + hatch": {
    "description": [
      "Four kills count as a win.",
      "With three kills, a hatch escape counts as a win only if at least one generator is still unfinished.",
      "A hatch escape after all generators are completed is a loss.",
      "With three kills, an exit-gate escape counts as a win only if you closed the hatch first and at least one generator was still unfinished when the survivor escaped.",
      "Bleed-outs count as kills."
    ]
  },
  "4k4+ (only 1 gen can be done)": {
    "description": [
      "Get four kills with at least four generators still unfinished.",
      "The survivors may complete at most one generator.",
      "Completing a second generator ends the streak.",
      "A hatch escape is a loss.",
      "Bleed-outs count as kills.",
      "A 4K by bleed-outs still has to meet the generator limit."
    ]
  },
  "hex only 4k/3k + hatch": {
    "description": [
      "Use only Hex perks.",
      "Four kills count as a win.",
      "With three kills, a hatch escape counts as a win only if at least one generator is still unfinished.",
      "A hatch escape after all generators are completed is a loss.",
      "With three kills, an exit-gate escape counts as a win only if you closed the hatch first and at least one generator was still unfinished when the survivor escaped.",
      "Bleed-outs count as kills."
    ]
  },
  "old exposed": {
    "description": [
      "Only matches played before The Shape's rework count.",
      "The standard 4K/3K + Hatch win conditions apply.",
      "Four kills count as a win.",
      "With three kills, a hatch escape counts as a win only if at least one generator is still unfinished.",
      "A hatch escape after all generators are completed is a loss.",
      "With three kills, an exit-gate escape counts as a win only if you closed the hatch first and at least one generator was still unfinished when the survivor escaped.",
      "Bleed-outs count as kills."
    ]
  },
  "only slug 4k only, no hatch": {
    "description": [
      "Only Slug describes the playstyle. The standard 4K Only, No Hatch rules apply.",
      "Only four kills count as a win.",
      "Any escape ends the streak.",
      "This includes hatch and exit-gate escapes regardless of how many generators were completed, even if you closed the hatch.",
      "Bleed-outs count as kills."
    ]
  },
  "only slug, no hook 4k only, no hatch": {
    "description": [
      "Hooking is prohibited unless the survivor has No Mither or Soul Guard.",
      "You may also hook to save time once all survivors are in the Dying State.",
      "Only four kills count as a win.",
      "Any escape ends the streak.",
      "This includes hatch and exit-gate escapes regardless of how many generators were completed, even if you closed the hatch.",
      "Bleed-outs count as kills."
    ]
  },
  "rpd east showcase 2 days streak": {
    "description": [
      "Only matches on Raccoon City Police Station - East Wing during the two-day showcase count. The standard 4K/3K + Hatch win conditions apply.",
      "Four kills count as a win.",
      "With three kills, a hatch escape counts as a win only if at least one generator is still unfinished.",
      "A hatch escape after all generators are completed is a loss.",
      "With three kills, an exit-gate escape counts as a win only if you closed the hatch first and at least one generator was still unfinished when the survivor escaped.",
      "Bleed-outs count as kills."
    ]
  },
  "solo escape": {
    "description": [
      "Queue alone and escape as a survivor.",
      "Other survivors may die or escape.",
      "Hatch and exit-gate escapes both count, regardless of how many generators were completed.",
      "Dying, including bleeding out, ends the streak.",
      "Void the match if a teammate works with the killer to find you.",
      "Void the match if a teammate disconnects while all five generators are still unfinished."
    ]
  },
  "copycat": {
    "description": [
      "Use a loadout copied from an opponent in the previous match.",
      "Both Killer and Survivor matches count.",
      "As Survivor, you must escape.",
      "Escaping through the hatch or an exit gate counts as a win.",
      "Dying, including bleeding out, ends the streak.",
      "As Killer, get at least three kills. Both 3K and 4K count as wins.",
      "The last survivor may escape through the hatch before or after all generators are completed, provided you still get at least three kills.",
      "An exit-gate escape after you close the hatch or after all generators are completed also counts as a win, provided you still get at least three kills.",
      "A result below 3K ends the streak.",
      "Bleed-outs count as kills."
    ]
  },
  "𝕋𝔼𝔸𝕄 𝔼𝕏𝕀𝕃𝕀𝕌𝕄": {
    "description": [
      "No win condition has been set."
    ]
  }
};

const STREAK_WINCON_ALIASES = {
  '3k +': '3k+',
  '3k or more': '3k+',
  '4 k': '4k',
  'solo escapes': 'solo escape',
  'team escapes': 'team escape'
};

const STREAK_SERIES_METADATA = {};

const STREAKI_PROFILES = [
  {
    page: 'streaki.html',
    PROFILE_LABEL: 'Lemi',
    PROFILE_URL: 'https://steamcommunity.com/id/qlemi/',
    SHEET_ID: '1WrJPj5Pdms2lFV59NCVPm7eU5eLz2-eSp55MFk4qNGg',
    SHEET_MAIN_GID: '0',
    SHEET_INNE_GID: '2135936810',
    SHEET_PLAY_GID: '821403985'
  },
  {
    page: 'kamkiller.html',
    PROFILE_LABEL: 'Kamkiller'
  }
];

const streakPage = decodeURIComponent(location.pathname.split('/').pop());
const STREAKI_CONFIG = {
  ...STREAKI_PROFILES.find(profile => profile.page === streakPage),
  "PLACEHOLDER_IMG": "../SharedFiles/images/fallback.svg",
  "TAG_LABELS": {
    "K": "Killer",
    "S": "Survivor",
    "O": "Both",
    "P": "Playthrough"
  },
  "CUSTOM_PORTRAITS": {
    "Copycat": "https://deadbydaylight.wiki.gg/images/S03_ClaudetteMorel_Portrait.png",
    "Solo Escape": "https://deadbydaylight.wiki.gg/images/S02_MegThomas_Portrait.png",
    "Team Escape": "https://deadbydaylight.wiki.gg/images/S01_DwightFairfield_Portrait.png",
    "Group Copycat": "./assets/virtus.webp"
  }
};

export const TONE_META = {
  professional: {
    label: "Professional",
    hint: "Clear, composed, and ready to send"
  },
  friendly: {
    label: "Friendly",
    hint: "Warm, approachable, and natural"
  },
  concise: {
    label: "Concise",
    hint: "Short, direct, and easy to scan"
  },
  persuasive: {
    label: "Persuasive",
    hint: "Confident, clear, and action-focused"
  }
};

export const SAMPLE_DRAFTS = {
  "team-update": {
    id: "team-update",
    label: "Team update",
    text:
      "hey team just wanted to let u know that we r probably gonna push the release to thursday cuz qa found a couple small layout bugs on mobile and we also wanna clean up the onboarding copy first so users arent confused when they sign in thx for the patience",
    rewrites: {
      professional: [
        "Hi team, quick update: we are moving the release to Thursday. QA spotted a couple of minor mobile layout issues, and we want to refine the onboarding copy so new users have a smooth sign-in experience. Thank you for your patience.",
        "Hello everyone, we plan to shift our release to Thursday so we can address two minor mobile layout issues flagged by QA and polish the onboarding copy for clarity. We appreciate your patience while we wrap this up.",
        "Hi team, we are adjusting the release date to Thursday. Taking two extra days lets us resolve a few small mobile layout issues from QA and clarify the sign-in onboarding text. Thanks for bearing with us."
      ],
      friendly: [
        "Hey team! Quick heads-up—we're going to nudge the release to Thursday. QA caught a couple of small mobile layout bugs, and we'd love to tidy up the onboarding copy so signing in feels effortless. Thanks so much for your patience!",
        "Hi everyone, just a quick update: we're moving the launch to Thursday so we can fix a few small mobile layout quirks and make the onboarding notes clearer for new users. Thanks a lot for hanging tight with us!",
        "Hey team, we're pushing the release back slightly to Thursday. QA found two minor mobile glitches, and we want to smooth out the onboarding copy before people sign in. Really appreciate your patience!"
      ],
      concise: [
        "Team update: We're moving the release to Thursday to fix a few minor mobile layout bugs found in QA and clarify the onboarding copy. Thanks for your patience.",
        "Update: The release is moving to Thursday so we can resolve minor mobile layout issues and refine the sign-in copy. Thanks for bearing with us.",
        "Quick update: Release is now set for Thursday. We're fixing two small mobile layout bugs and polishing onboarding copy first. Thank you for your patience."
      ],
      persuasive: [
        "Hi team—let's move the release to Thursday so we ship our best first impression. Two extra days give us time to fix the mobile layout bugs QA caught and sharpen the onboarding copy so new users feel confident right at sign-in. Thanks for your support!",
        "Hi team, shifting our release to Thursday will pay off right away. It lets us resolve the mobile layout issues from QA and make our onboarding copy crystal clear, giving new users a much stronger start. Thank you for your flexibility!",
        "Team, moving the release to Thursday is the right call for quality. Addressing QA's mobile layout notes and refining the onboarding copy now will prevent user confusion at launch. Thanks for backing this adjustment!"
      ]
    }
  },
  "client-followup": {
    id: "client-followup",
    label: "Client follow-up",
    text:
      "hi sarah i just wanted to check in again about the project timeline i sent over last tuesday no rush at all but if you had a chance to look at it let me know what u think or if we should hop on a quick 15 min call to go over any questions",
    rewrites: {
      professional: [
        "Hi Sarah, I wanted to follow up on the project timeline I shared last Tuesday. Whenever you have a moment to review it, please let me know your thoughts—or I would be glad to schedule a brief 15-minute call to walk through any questions.",
        "Hello Sarah, I am checking in on the project timeline sent last Tuesday. Please let me know if you have any feedback once you have reviewed it, or if a quick 15-minute call would be helpful.",
        "Hi Sarah, just following up on last Tuesday's project timeline. If you have had a chance to look it over, I would welcome your thoughts—and I am happy to jump on a 15-minute call to discuss any details."
      ],
      friendly: [
        "Hi Sarah! Just checking in on the project timeline I sent over last Tuesday. No rush at all—when you've had a chance to look it over, let me know what you think, or we can hop on a quick 15-minute call to chat through any questions.",
        "Hey Sarah, hope your week is going well! Wanted to gently follow up on last Tuesday's project timeline. Feel free to share any thoughts when you have a minute, or let's grab 15 minutes to talk it through.",
        "Hi Sarah, checking in on the timeline from last Tuesday. Take your time, and let me know how it looks to you—always happy to jump on a quick 15-minute call if that's easier!"
      ],
      concise: [
        "Hi Sarah, following up on the project timeline from last Tuesday. Let me know your thoughts when you have a moment, or if a quick 15-minute call would help.",
        "Hi Sarah, checking in on last Tuesday's project timeline. Share any feedback when you can, or let me know if you'd like a brief 15-minute call to review.",
        "Hi Sarah, quick check-in on the project timeline sent Tuesday. Happy to hear your thoughts or hop on a 15-minute call to answer questions."
      ],
      persuasive: [
        "Hi Sarah, I'm following up on the project timeline I sent last Tuesday so we can keep our launch momentum on track. Once you've had a look, let me know your thoughts—or let's take 15 minutes this week to align on any questions and lock in next steps.",
        "Hi Sarah, checking in on last Tuesday's timeline so we can reserve your preferred kickoff window. Whenever you're ready, share your feedback or let's schedule a quick 15-minute call to finalize the plan.",
        "Hi Sarah, I wanted to revisit the timeline from last Tuesday so we stay ahead of your target date. Let me know how it looks, or we can do a focused 15-minute walkthrough to settle any questions right away."
      ]
    }
  },
  "feedback-request": {
    id: "feedback-request",
    label: "Ask for feedback",
    text:
      "hey alex could you maybe take a look at the draft slides i made for thursdays review i feel like section two is kinda wordy and im not sure if the main point actually comes across clearly would love any honest thoughts before tomorrow afternoon",
    rewrites: {
      professional: [
        "Hi Alex, could you please review the draft slides for Thursday's meeting? Section two feels a bit wordy, and I want to make sure the core message comes through clearly. I would appreciate your candid feedback before tomorrow afternoon.",
        "Hello Alex, when you have a moment, would you mind looking over the draft slides for Thursday's review? I am hoping to tighten section two and ensure our main takeaway is clear. Any feedback before tomorrow afternoon would be very helpful.",
        "Hi Alex, I would value your review of the draft slides ahead of Thursday's session. Specifically, could you check whether section two feels overly detailed and if the central point lands clearly? Please share your thoughts by tomorrow afternoon if possible."
      ],
      friendly: [
        "Hey Alex! Could you take a quick look at my draft slides for Thursday's review? I feel like section two is still a bit wordy, and I want to be sure the main point really lands. Would love your honest thoughts before tomorrow afternoon!",
        "Hi Alex, mind giving my draft slides for Thursday a quick read? I think section two runs a little long and could be clearer. Any honest notes you can share before tomorrow afternoon would mean a lot!",
        "Hey Alex! Whenever you have a few minutes, could you look over the draft slides for Thursday? I'm trying to trim section two so the key takeaway shines through—would love your feedback before tomorrow afternoon."
      ],
      concise: [
        "Hi Alex, could you review my draft slides for Thursday? Section two feels wordy, and I want to be sure the main point is clear. Please share any feedback before tomorrow afternoon.",
        "Alex, mind checking the draft slides for Thursday's review? I'd like your honest read on whether section two is too long and if the core point is clear—ideally before tomorrow afternoon.",
        "Hi Alex, looking for quick feedback on Thursday's draft slides before tomorrow afternoon. Mainly wondering if section two is too wordy and if the takeaway lands."
      ],
      persuasive: [
        "Hi Alex, your perspective would make a huge difference on the draft slides for Thursday's review. Right now section two feels a bit dense, and I want to ensure our main takeaway is unmistakable. Could you share your candid notes before tomorrow afternoon so we walk in sharp?",
        "Hi Alex, before we finalize Thursday's deck, I'd love your sharp eye on the draft slides—especially section two, where I want to tighten the copy so our core message stands out immediately. Could you send over your thoughts by tomorrow afternoon?",
        "Alex, could you give Thursday's draft slides a quick sanity check by tomorrow afternoon? Trimming section two and making sure the main point hits clearly will help us get quick alignment in the room."
      ]
    }
  }
};

const SHORTHAND_REPLACEMENTS = [
  [/\bu\b/gi, "you"],
  [/\bur\b/gi, "your"],
  [/\br\b/gi, "are"],
  [/\bcuz\b/gi, "because"],
  [/\bbc\b/gi, "because"],
  [/\bthx\b/gi, "thanks"],
  [/\bty\b/gi, "thank you"],
  [/\bpls\b/gi, "please"],
  [/\bplz\b/gi, "please"],
  [/\bgonna\b/gi, "going to"],
  [/\bwanna\b/gi, "want to"],
  [/\bgotta\b/gi, "have to"],
  [/\bkinda\b/gi, "a bit"],
  [/\bsorta\b/gi, "somewhat"],
  [/\balot\b/gi, "a lot"],
  [/\bteh\b/gi, "the"],
  [/\brecieve\b/gi, "receive"],
  [/\bseperate\b/gi, "separate"],
  [/\bdefinately\b/gi, "definitely"],
  [/\boccured\b/gi, "occurred"],
  [/\buntill\b/gi, "until"],
  [/\bim\b/gi, "I'm"],
  [/\bive\b/gi, "I've"],
  [/\bid\b(?=\s+(like|love|prefer|appreciate|be))/gi, "I'd"],
  [/\bdont\b/gi, "don't"],
  [/\bcant\b/gi, "can't"],
  [/\bwont\b/gi, "won't"],
  [/\barent\b/gi, "aren't"],
  [/\bisnt\b/gi, "isn't"],
  [/\bdidnt\b/gi, "didn't"],
  [/\bwouldnt\b/gi, "wouldn't"],
  [/\bshouldnt\b/gi, "shouldn't"],
  [/\byoure\b/gi, "you're"],
  [/\btheyre\b/gi, "they're"],
  [/\bweve\b/gi, "we've"],
  [/\bmin\b/gi, "minute"],
  [/\bmins\b/gi, "minutes"],
  [/\bqa\b/g, "QA"],
  [/\bi\b/g, "I"]
];

const UK_SPELLING_MAP = [
  [/\bcolor\b/gi, "colour"],
  [/\bcolors\b/gi, "colours"],
  [/\bfavor\b/gi, "favour"],
  [/\bfavors\b/gi, "favours"],
  [/\bbehavior\b/gi, "behaviour"],
  [/\borganize\b/gi, "organise"],
  [/\borganized\b/gi, "organised"],
  [/\borganizing\b/gi, "organising"],
  [/\banalyze\b/gi, "analyse"],
  [/\banalyzed\b/gi, "analysed"],
  [/\bcenter\b/gi, "centre"],
  [/\bcenters\b/gi, "centres"],
  [/\bcanceled\b/gi, "cancelled"],
  [/\bprogram\b/gi, "programme"],
  [/\bfinalize\b/gi, "finalise"],
  [/\bprioritize\b/gi, "prioritise"]
];

const US_SPELLING_MAP = [
  [/\bcolour\b/gi, "color"],
  [/\bcolours\b/gi, "colors"],
  [/\bfavour\b/gi, "favor"],
  [/\bfavours\b/gi, "favors"],
  [/\bbehaviour\b/gi, "behavior"],
  [/\borganise\b/gi, "organize"],
  [/\borganised\b/gi, "organized"],
  [/\borganising\b/gi, "organizing"],
  [/\banalyse\b/gi, "analyze"],
  [/\banalysed\b/gi, "analyzed"],
  [/\bcentre\b/gi, "center"],
  [/\bcentres\b/gi, "centers"],
  [/\bcancelled\b/gi, "canceled"],
  [/\bfinalise\b/gi, "finalize"],
  [/\bprioritise\b/gi, "prioritize"]
];

const WEEKDAYS_AND_PROPER = [
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
  "sunday"
];

function matchCase(replacement, original) {
  if (!original) return replacement;
  if (original === original.toUpperCase() && original.length > 1) {
    return replacement.toUpperCase();
  }
  if (original[0] === original[0].toUpperCase()) {
    return replacement.charAt(0).toUpperCase() + replacement.slice(1);
  }
  return replacement;
}

function applySpelling(text, spelling) {
  const map = spelling === "uk" ? UK_SPELLING_MAP : US_SPELLING_MAP;
  let result = text;
  for (const [pattern, replacement] of map) {
    result = result.replace(pattern, (m) => matchCase(replacement, m));
  }
  return result;
}

function normalizeDraftKey(str) {
  return str.trim().toLowerCase().replace(/\s+/g, " ");
}

function capitalizeSentences(text) {
  let out = text.replace(/\s+/g, " ").trim();
  out = out.replace(/(^\s*|[.!?]\s+)([a-z])/g, (_, prefix, letter) => `${prefix}${letter.toUpperCase()}`);
  for (const day of WEEKDAYS_AND_PROPER) {
    const regex = new RegExp(`\\b${day}\\b`, "gi");
    out = out.replace(regex, day.charAt(0).toUpperCase() + day.slice(1));
  }
  if (out && !/[.!?]$/.test(out)) {
    out += ".";
  }
  return out;
}

function polishCustomText({ text, tone, voiceLevel, spelling, variation }) {
  let result = text.trim().replace(/\s+/g, " ");
  let hadShorthand = false;
  let trimmedFiller = false;
  let adjustedTone = false;
  let splitLongSentence = false;

  // 1. Clean shorthand, typos, and contractions
  for (const [pattern, replacement] of SHORTHAND_REPLACEMENTS) {
    if (pattern.test(result)) {
      if (pattern.source !== "\\bi\\b") {
        hadShorthand = true;
      }
      result = result.replace(pattern, (m) => {
        if (replacement === "I" || replacement === "QA" || replacement.startsWith("I'")) {
          return replacement;
        }
        return matchCase(replacement, m);
      });
    }
  }

  // Capitalize common greeting names like "hi sarah" -> "Hi Sarah,"
  result = result.replace(/^(hi|hey|hello)\s+([a-z]+)(?!\s+(team|everyone|all|there))\b([,!]?)/i, (_, greet, name, punct) => {
    const cleanName = name.charAt(0).toUpperCase() + name.slice(1);
    const cleanGreet = greet.charAt(0).toUpperCase() + greet.slice(1).toLowerCase();
    const sep = punct || ",";
    return `${cleanGreet} ${cleanName}${sep}`;
  });

  // 2. Trim wordy filler based on voiceLevel and tone
  const fillerPatterns = [
    [/\bjust wanted to reach out and let you know( that)?\b/gi, "wanted to share that"],
    [/\bjust wanted to let you know( that)?\b/gi, tone === "concise" ? "" : "wanted to share that"],
    [/\bin order to\b/gi, "to"],
    [/\bdue to the fact that\b/gi, "because"],
    [/\bat this point in time\b/gi, "currently"],
    [/\beach and every\b/gi, "each"],
    [/\bas a matter of fact,?\s*/gi, ""],
    [/\bactually,?\s+/gi, voiceLevel === "light" ? "$&" : ""],
    [/\bbasically,?\s+/gi, voiceLevel === "light" ? "$&" : ""],
    [/\bprobably going to\b/gi, tone === "persuasive" ? "planning to" : "likely to"],
    [/\ba couple\b(?!\s+of)/gi, "a couple of"]
  ];

  for (const [pattern, replacement] of fillerPatterns) {
    if (pattern.test(result)) {
      const next = result.replace(pattern, replacement);
      if (next !== result) {
        trimmedFiller = true;
        result = next;
      }
    }
  }

  // 3. Tone-specific adjustments and variations
  if (tone === "professional") {
    const profMap = [
      [/\bhey\b/gi, variation % 3 === 1 ? "Hello" : "Hi"],
      [/\bsuper\b/gi, "very"],
      [/\bawesome\b/gi, "great"],
      [/\bstuff\b/gi, "details"],
      [/\bhung up\b/gi, "delayed"],
      [/\bthanks\b/gi, variation % 3 === 2 ? "Thank you" : "Thanks"],
      [/\bhonest thoughts\b/gi, "candid feedback"],
      [/\bhop on\b/gi, "join"],
      [/\bwould love\b/gi, "would appreciate"],
      [/\bI'm\b/g, voiceLevel === "structured" ? "I am" : "I'm"],
      [/\bwe're\b/gi, voiceLevel === "structured" ? "we are" : "we're"]
    ];
    for (const [pat, rep] of profMap) {
      if (pat.test(result)) {
        adjustedTone = true;
        result = result.replace(pat, (m) => matchCase(rep, m));
      }
    }
    if (variation % 3 === 1 && !/^(Hi|Hello|Dear)\b/i.test(result) && result.split(" ").length > 8) {
      result = `Quick update: ${result.charAt(0).toLowerCase()}${result.slice(1)}`;
      adjustedTone = true;
    }
  } else if (tone === "friendly") {
    const friendlyMap = [
      [/\bhello\b/gi, variation % 3 === 1 ? "Hey" : "Hi"],
      [/\bthank you\b/gi, variation % 3 === 2 ? "thanks so much" : "thanks"],
      [/\bplease advise\b/gi, "let me know what you think"],
      [/\bi am writing to\b/gi, "I wanted to"]
    ];
    for (const [pat, rep] of friendlyMap) {
      if (pat.test(result)) {
        adjustedTone = true;
        result = result.replace(pat, (m) => matchCase(rep, m));
      }
    }
    if (variation % 3 === 2 && !/[!]$/.test(result)) {
      result = result.replace(/\.$/, "!");
    }
  } else if (tone === "concise") {
    const conciseMap = [
      [/\bI just wanted to check in again about\b/gi, "Following up on"],
      [/\bI just wanted to\b/gi, ""],
      [/\bjust wanted to\b/gi, ""],
      [/\bno rush at all,?\s*(but)?\s*/gi, ""],
      [/\bwhen you have a chance to\b/gi, "once you"],
      [/\bif you had a chance to look at it,?\s*/gi, "once you've reviewed it, "],
      [/\bplease let me know\b/gi, "let me know"],
      [/\bfeel free to\b/gi, "please"]
    ];
    for (const [pat, rep] of conciseMap) {
      if (pat.test(result)) {
        trimmedFiller = true;
        adjustedTone = true;
        result = result.replace(pat, rep);
      }
    }
    if (variation % 3 === 1) {
      result = result.replace(/\bin order\s+/gi, "");
    }
  } else if (tone === "persuasive") {
    const persuasiveMap = [
      [/\bcould you maybe\b/gi, "could you"],
      [/\bmaybe we could\b/gi, "we should"],
      [/\bi think we should\b/gi, "let's"],
      [/\bi feel like\b/gi, "I've noticed"],
      [/\bit would be nice if\b/gi, "it will help if"],
      [/\bno rush at all\b/gi, "to keep us moving forward"],
      [/\bso users aren't confused\b/gi, "so new users feel confident right away"]
    ];
    for (const [pat, rep] of persuasiveMap) {
      if (pat.test(result)) {
        adjustedTone = true;
        result = result.replace(pat, (m) => matchCase(rep, m));
      }
    }
    if (variation % 3 === 1 && !/\bnext step|\bforward|\bimpact/i.test(result)) {
      result = result.replace(/[.!?]?$/, " so we can move forward smoothly.");
      adjustedTone = true;
    } else if (variation % 3 === 2 && !/^(Let's|To keep)/i.test(result)) {
      result = result.replace(/^(Hi [^,!]+[,!]\s*)/i, "$1let's align on this: ");
      adjustedTone = true;
    }
  }

  // 4. Split overly long run-on sentences (> 26 words) if balanced or structured
  if (voiceLevel !== "light" && result.split(/\s+/).length > 24 && !result.includes(". ")) {
    const splitMatch = result.replace(/\s+(and also|so we can|which means)\s+/i, ". $1 ");
    if (splitMatch !== result) {
      result = splitMatch;
      splitLongSentence = true;
    }
  }

  // Separate trailing "thanks" / "thank you" if run together without punctuation
  result = result.replace(/([^\s.!?])\s+(thanks(?: so much)?|thank you)\b(?=[.!?]?$)/i, "$1. $2");

  result = result.replace(/\s+([,.!?])/g, "$1").replace(/,\s*,+/g, ",");
  result = capitalizeSentences(result);
  result = applySpelling(result, spelling);

  return {
    polished: result,
    signals: {
      hadShorthand,
      trimmedFiller,
      adjustedTone,
      splitLongSentence
    }
  };
}

/**
 * Word-level Longest Common Subsequence diff for Before & After highlights.
 */
export function computeWordDiff(beforeText, afterText) {
  const tokenize = (s) => s.trim().split(/\s+/).filter(Boolean);
  const a = tokenize(beforeText);
  const b = tokenize(afterText);
  const m = a.length;
  const n = b.length;

  // Guard for very long texts so diff remains instant
  if (m * n > 90000) {
    return [
      { type: "del", text: beforeText.trim() },
      { type: "add", text: afterText.trim() }
    ];
  }

  const dp = Array.from({ length: m + 1 }, () => new Uint16Array(n + 1));
  for (let i = m - 1; i >= 0; i--) {
    for (let j = n - 1; j >= 0; j--) {
      if (a[i].toLowerCase() === b[j].toLowerCase() && a[i] === b[j]) {
        dp[i][j] = dp[i + 1][j + 1] + 1;
      } else {
        dp[i][j] = Math.max(dp[i + 1][j], dp[i][j + 1]);
      }
    }
  }

  const tokens = [];
  let i = 0;
  let j = 0;
  while (i < m && j < n) {
    if (a[i] === b[j]) {
      tokens.push({ type: "same", text: b[j] });
      i++;
      j++;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      tokens.push({ type: "del", text: a[i] });
      i++;
    } else {
      tokens.push({ type: "add", text: b[j] });
      j++;
    }
  }
  while (i < m) {
    tokens.push({ type: "del", text: a[i++] });
  }
  while (j < n) {
    tokens.push({ type: "add", text: b[j++] });
  }

  // Merge adjacent tokens of the same type for clean visual pills
  const merged = [];
  for (const tok of tokens) {
    const prev = merged[merged.length - 1];
    if (prev && prev.type === tok.type) {
      prev.text += " " + tok.text;
    } else {
      merged.push({ ...tok });
    }
  }
  return merged;
}

export function createAIResult({ text, polished, tone = "professional", variation = 0 }) {
  const original = text.trim();
  const cleanPolished = polished.trim();
  const originalWords = original.split(/\s+/).filter(Boolean).length;
  const polishedWords = cleanPolished.split(/\s+/).filter(Boolean).length;
  const diffPct = originalWords > 0
    ? Math.round(((originalWords - polishedWords) / originalWords) * 100)
    : 0;
  const suggestions = [
    {
      category: "Clarity",
      title: diffPct >= 8 ? "Trimmed extra filler" : "Sharpened structure",
      detail: diffPct >= 8
        ? `Reduced wordiness by ${diffPct}% so your core message lands faster.`
        : "Brought your main point forward so readers understand the takeaway immediately."
    },
    {
      category: "Grammar",
      title: "Refined grammar & punctuation",
      detail: "Corrected grammar and punctuation while preserving the original meaning."
    },
    {
      category: "Tone",
      title: `${TONE_META[tone].label} balance`,
      detail: `Adjusted phrasing to match a ${TONE_META[tone].label.toLowerCase()} tone.`
    }
  ];
  if (originalWords > 26) {
    suggestions.push({
      category: "Flow",
      title: "Easier reading rhythm",
      detail: "Improved sentence flow while keeping the original message intact."
    });
  }

  return {
    original,
    polished: cleanPolished,
    tone,
    variation,
    diffTokens: computeWordDiff(original, cleanPolished),
    suggestions: suggestions.slice(0, 4),
    originalWords,
    polishedWords
  };
}

function buildSuggestions({ original, polished, tone, signals }) {
  const suggestions = [];
  const origWords = original.trim().split(/\s+/).filter(Boolean).length;
  const newWords = polished.trim().split(/\s+/).filter(Boolean).length;
  const diffPct = origWords > 0 ? Math.round(((origWords - newWords) / origWords) * 100) : 0;

  if (signals.trimmedFiller || diffPct >= 8) {
    suggestions.push({
      category: "Clarity",
      title: "Trimmed extra filler",
      detail:
        diffPct >= 8
          ? `Reduced wordiness by ${diffPct}% so your core message lands faster.`
          : "Removed hedging words while keeping your original intent."
    });
  } else {
    suggestions.push({
      category: "Clarity",
      title: "Sharpened structure",
      detail: "Brought your main point forward so readers understand the takeaway immediately."
    });
  }

  if (signals.hadShorthand || original !== original.trim() || !/[.!?]$/.test(original.trim())) {
    suggestions.push({
      category: "Grammar",
      title: "Cleaned punctuation & shorthand",
      detail: "Replaced casual abbreviations and added clear sentence boundaries."
    });
  } else {
    suggestions.push({
      category: "Grammar",
      title: "Refined phrasing & punctuation",
      detail: "Smoothed small phrasing bumps and ensured consistent capitalization."
    });
  }

  const toneDescriptions = {
    professional: "Aligned greetings and word choice for a calm, workplace-ready tone.",
    friendly: "Kept warm, natural phrasing so the message reads like a real conversation.",
    concise: "Condensed side remarks so busy readers can scan it in seconds.",
    persuasive: "Replaced tentative phrasing with confident, action-oriented language."
  };

  suggestions.push({
    category: "Tone",
    title: `${TONE_META[tone].label} balance`,
    detail: toneDescriptions[tone]
  });

  if (signals.splitLongSentence || origWords > 26) {
    suggestions.push({
      category: "Flow",
      title: "Easier reading rhythm",
      detail: "Broke longer thoughts into smoother sentences without losing your natural voice."
    });
  }

  return suggestions.slice(0, 4);
}

/**
 * Main polishing entry point. Handles both sample drafts and arbitrary user input.
 */
export function improveText({ text, tone = "professional", voiceLevel = "balanced", spelling = "us", variation = 0 }) {
  const cleanOriginal = text.trim();
  const normalizedInput = normalizeDraftKey(cleanOriginal);

  // Check if input matches one of the curated sample drafts
  let curatedMatch = null;
  for (const sample of Object.values(SAMPLE_DRAFTS)) {
    if (normalizeDraftKey(sample.text) === normalizedInput) {
      curatedMatch = sample;
      break;
    }
  }

  let polished = "";
  let signals = {
    hadShorthand: /\b(u|r|cuz|thx|gonna|wanna|kinda|im|arent)\b/i.test(cleanOriginal),
    trimmedFiller: /\b(just wanted to|maybe|kinda|a couple|actually)\b/i.test(cleanOriginal),
    adjustedTone: true,
    splitLongSentence: cleanOriginal.split(/\s+/).length > 26
  };

  if (curatedMatch && curatedMatch.rewrites[tone]) {
    const variants = curatedMatch.rewrites[tone];
    const index = ((variation % variants.length) + variants.length) % variants.length;
    polished = applySpelling(variants[index], spelling);
  } else {
    const custom = polishCustomText({ text: cleanOriginal, tone, voiceLevel, spelling, variation });
    polished = custom.polished;
    signals = custom.signals;
  }

  const diffTokens = computeWordDiff(cleanOriginal, polished);
  const suggestions = buildSuggestions({
    original: cleanOriginal,
    polished,
    tone,
    signals
  });

  return {
    original: cleanOriginal,
    polished,
    tone,
    variation,
    diffTokens,
    suggestions,
    originalWords: cleanOriginal.split(/\s+/).filter(Boolean).length,
    polishedWords: polished.split(/\s+/).filter(Boolean).length
  };
}

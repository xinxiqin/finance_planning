// Navigation structure.
// Level 1 = top-menu section, Level 2 = "Group: Item" label -> page key.
// The text before ":" is used to group items inside the dropdown.
// Any key not handled in Content.jsx shows the "coming soon" page.

const menuData = {
  Home: "Introduction",
  Retirement: {
    "Strategy: Overall": "RetireAt59AndHalf",
    "Strategy: SS Claim": "SSClaim",
    "Strategy: IRA/401K": "IRAStrategy",
    "Calculator: SS Amount": "SSAmountCalculator",
    "Calculator: SS Claim": "SSClaimCalculator",
  },

  Investments: {
    Equity: "UnderConstruction",
    "Fixed Income": "UnderConstruction",
  },

  Tax: {
    "Tax Bracket": "TaxCalculator",
    "Tax Loss Harvesting": "UnderConstruction",
    "Tax Efficient Investing": "UnderConstruction",
    "Income Tax": "UnderConstruction",
    "Capital Gains Tax": "UnderConstruction",
    "Estate Tax": "UnderConstruction",
  },

  Insurance: {
    "Life Insurance": "UnderConstruction",
    "Health Insurance": "UnderConstruction",
    "Disability Insurance": "UnderConstruction",
    "Long-Term Care Insurance": "UnderConstruction",
    "Life Insurance Needs": "UnderConstruction",
    "Health Insurance Costs": "UnderConstruction",
    "Disability Insurance Needs": "UnderConstruction",
    "Long-Term Care Insurance Costs": "UnderConstruction",
  },

  Estate: {
    "Wills and Trusts": "UnderConstruction",
    "Power of Attorney": "UnderConstruction",
    "Healthcare Proxy": "UnderConstruction",
    "Estate Taxes": "UnderConstruction",
    "Estate Value": "UnderConstruction",
    "Estate Tax Liability": "UnderConstruction",
    "Trust Funding": "UnderConstruction",
    "Beneficiary Designations": "UnderConstruction",
  },

  Health: {
    Cardio: "UnderConstruction",
    Strength: "UnderConstruction",
    Vitamins: "UnderConstruction",
    Hydration: "UnderConstruction",
  },

  Activity: {
    "Golf: Fitness": "GolfFitness",
    "Golf: Courses": "UnderConstruction",
    "Golf: Coach": "UnderConstruction",

    "Pickleball: Fitness": "GolfFitness",
    "Pickleball: Courses": "UnderConstruction",
    "Pickleball: Coach": "UnderConstruction",

    "Ski: Fitness": "GolfFitness",
    "Ski: Courses": "UnderConstruction",
    "Ski: Coach": "UnderConstruction",

    Travel: "UnderConstruction",

    "Chess: Fitness": "GolfFitness",
    "Chess: Courses": "UnderConstruction",
    "Chess: Coach": "UnderConstruction",
  },
  Other: {
    "Focus Wheel": "FocusWheel",
  },
};

// Presentation details for each top-level section (used on the home page).
export const sectionMeta = {
  Retirement: { icon: "🏖️", blurb: "Phase-by-phase retirement plan, Social Security timing and IRA/401(k) withdrawals." },
  Investments: { icon: "📈", blurb: "Equity and fixed-income allocation." },
  Tax: { icon: "🧾", blurb: "Federal brackets, a progressive tax calculator and tax-efficient strategies." },
  Insurance: { icon: "🛡️", blurb: "Life, health, disability and long-term-care coverage." },
  Estate: { icon: "🏛️", blurb: "Wills, trusts, powers of attorney and beneficiary designations." },
  Health: { icon: "💪", blurb: "Cardio, strength, nutrition and hydration." },
  Activity: { icon: "⛳", blurb: "Golf, pickleball, ski, chess and travel." },
  Other: { icon: "🧭", blurb: "Mindset tools like the Focus Wheel." },
};

export const PLACEHOLDER = "UnderConstruction";

// Split "Group: Item" labels into dropdown groups, preserving order.
export function groupItems(items) {
  const groups = [];
  const byName = new Map();
  Object.entries(items).forEach(([label, page]) => {
    const idx = label.indexOf(":");
    const group = idx >= 0 ? label.slice(0, idx).trim() : "";
    const name = idx >= 0 ? label.slice(idx + 1).trim() : label;
    if (!byName.has(group)) {
      const g = { group, items: [] };
      byName.set(group, g);
      groups.push(g);
    }
    byName.get(group).items.push({ label, name, page });
  });
  return groups;
}

export default menuData;

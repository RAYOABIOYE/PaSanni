import {
  wivesAndProgenitor,
  children16,
  FamilyMember,
} from "@/data/familyData";

export type PortraitKind = "photo" | "cutout" | "monogram";
export type HouseId = "wife-1" | "wife-2" | "wife-3";

export interface ProgenitorRecord {
  id: string;
  displayName: string;
  rawName: string;
  epithet: string;
  years: string;
  role: string;
  image: string;
  portraitKind: PortraitKind;
  monogram: string;
}

export interface GenealogyDescendant {
  index: number;
  letter: string;
  displayName: string;
  rawName: string;
}

export interface GenealogySubBranch {
  index: number;
  roman: string;
  displayName: string;
  rawName: string;
  members: GenealogyDescendant[];
}

export interface GenealogyBranch {
  id: string;
  order: number;
  paddedOrder: string;
  houseId: HouseId;
  houseName: string;
  houseShortName: string;
  houseRoman: "I" | "II" | "III";
  displayName: string;
  rawName: string;
  epithet?: string;
  role: string;
  image: string;
  portraitKind: PortraitKind;
  monogram: string;
  subBranches: GenealogySubBranch[];
  totalDescendants: number;
  rawLineage: string;
}

export interface MaternalHouse {
  id: HouseId;
  roman: "I" | "II" | "III";
  displayName: string;
  rawName: string;
  shortName: string;
  epithet?: string;
  role: string;
  image: string;
  portraitKind: PortraitKind;
  monogram: string;
  branchRangeLabel: string;
  branches: GenealogyBranch[];
  totalDescendants: number;
}

export interface AncestrySearchResult {
  uid: string;
  displayName: string;
  rawName: string;
  generation: 1 | 2 | 3 | 4;
  generationLabel: string;
  houseId?: HouseId;
  branchId?: string;
  subBranchIndex?: number;
  memberIndex?: number;
  path: string[];
}

export interface DynastyStats {
  birthYear: number;
  deathYear: number;
  housesCount: number;
  primaryBranchesCount: number;
  secondaryHeadsCount: number;
  totalDocumentedDescendants: number;
}

export interface DynastyGraph {
  progenitor: ProgenitorRecord;
  houses: MaternalHouse[];
  allBranches: GenealogyBranch[];
  directory: AncestrySearchResult[];
  stats: DynastyStats;
}

const HONORIFIC_MAP: Record<string, string> = {
  PA: "Pa",
  ALHAJI: "Alhaji",
  ALHAJA: "Alhaja",
  PROF: "Prof.",
  "PROF.": "Prof.",
  DR: "Dr.",
  "DR.": "Dr.",
  ENGR: "Engr.",
  "ENGR.": "Engr.",
  MR: "Mr.",
  "MR.": "Mr.",
  MRS: "Mrs.",
  "MRS.": "Mrs.",
  "(MRS.)": "(Mrs.)",
  "(MRS)": "(Mrs.)",
  MISS: "Miss",
  MS: "Ms.",
  "MS.": "Ms.",
  MADAM: "Madam",
  IMAM: "Imam",
  "(JNR)": "(Jnr)",
  JNR: "Jnr",
  IYA: "Iya",
  BABA: "Baba",
};

function titleCaseToken(token: string): string {
  if (!token) return token;
  const upper = token.toUpperCase();
  if (HONORIFIC_MAP[upper]) return HONORIFIC_MAP[upper];

  // Handle parenthesized tokens like "(IYA" or "ONIJOGI)"
  if (token.startsWith("(") && token.endsWith(")")) {
    const inner = token.slice(1, -1);
    return `(${titleCaseToken(inner)})`;
  }
  if (token.startsWith("(")) {
    return `(${titleCaseToken(token.slice(1))}`;
  }
  if (token.endsWith(")")) {
    return `${titleCaseToken(token.slice(0, -1))})`;
  }

  // Handle hyphenated names like ABDUL-KAREEM, KAMAR-AZEEZ, ABDUR-RAHMAN
  if (token.includes("-")) {
    return token
      .split("-")
      .map((part) => titleCaseToken(part))
      .join("-");
  }

  return token.charAt(0).toUpperCase() + token.slice(1).toLowerCase();
}

export function formatPersonName(raw: string): string {
  return raw
    .trim()
    .replace(/\s+/g, " ")
    .split(" ")
    .map(titleCaseToken)
    .join(" ");
}

export function formatElderName(raw: string): {
  displayName: string;
  epithet?: string;
} {
  const cleaned = raw.trim().replace(/\s+/g, " ");

  // Handle "SURAKATU ABIOYE – BABA AGBA 1ST CHILD"
  const dashSplit = cleaned.split(/\s+[–—-]\s+/);
  if (dashSplit.length >= 2) {
    const base = formatPersonName(dashSplit[0]);
    const rawEpithet = dashSplit
      .slice(1)
      .join(" ")
      .replace(/\b\d+(ST|ND|RD|TH)\s+CHILD\b/gi, "")
      .trim();
    return {
      displayName: base,
      epithet: rawEpithet ? formatPersonName(rawEpithet) : undefined,
    };
  }

  // Handle parenthesized epithets on matriarchs like "AWANATU (IYA ONIJOGI)"
  const parenMatch = cleaned.match(/^(.+?)\s*\(([^)]+)\)$/);
  if (parenMatch) {
    const inside = parenMatch[2].trim();
    if (!/^JNR\.?$/i.test(inside) && !/^MRS\.?$/i.test(inside)) {
      return {
        displayName: formatPersonName(parenMatch[1]),
        epithet: formatPersonName(inside),
      };
    }
  }

  return { displayName: formatPersonName(cleaned) };
}

export function classifyPortrait(image: string): PortraitKind {
  const lower = image.toLowerCase();
  if (lower.includes("abioye logo")) return "monogram";
  if (lower.includes("removebg-preview")) return "cutout";
  return "photo";
}

const HONORIFIC_WORDS = new Set([
  "pa",
  "alhaji",
  "alhaja",
  "prof.",
  "prof",
  "dr.",
  "dr",
  "(mrs.)",
  "engr.",
  "mr.",
  "mrs.",
  "miss",
  "ms.",
  "madam",
  "imam",
  "iya",
  "baba",
]);

export function computeMonogram(displayName: string): string {
  const tokens = displayName
    .split(/\s+/)
    .map((t) => t.replace(/[()]/g, ""))
    .filter((t) => t.length > 0 && !HONORIFIC_WORDS.has(t.toLowerCase()));

  if (tokens.length === 0) return "SA";
  if (tokens.length === 1) return tokens[0].slice(0, 2).toUpperCase();
  return (tokens[0][0] + tokens[tokens.length - 1][0]).toUpperCase();
}

export function parseRawLineage(raw?: string): GenealogySubBranch[] {
  if (!raw) return [];
  const rawLines = raw.split("\n").filter((l) => l.trim().length > 0);

  const subBranches: GenealogySubBranch[] = [];
  let current: GenealogySubBranch | null = null;

  for (const rawLine of rawLines) {
    const isIndented = /^\s+/.test(rawLine);
    const trimmed = rawLine.trim();

    if (isIndented) {
      const memberMatch = trimmed.match(/^([a-z])\.\s+(.+)$/i);
      if (memberMatch && current) {
        const letter = memberMatch[1].toLowerCase();
        const rawMember = memberMatch[2].trim();
        current.members.push({
          index: current.members.length,
          letter,
          displayName: formatPersonName(rawMember),
          rawName: rawMember,
        });
      }
      continue;
    }

    const romanMatch = trimmed.match(/^(x?ix|x?iv|x?v?i{1,3}|x|v)\.\s+(.+)$/i);
    if (romanMatch) {
      if (current) subBranches.push(current);
      const roman = romanMatch[1].toLowerCase();
      const rawHead = romanMatch[2].trim();
      current = {
        index: subBranches.length,
        roman,
        displayName: formatPersonName(rawHead),
        rawName: rawHead,
        members: [],
      };
      continue;
    }

    // Fallback for any unindented lettered descendant if present
    const fallbackMember = trimmed.match(/^([a-z])\.\s+(.+)$/i);
    if (fallbackMember && current) {
      const letter = fallbackMember[1].toLowerCase();
      const rawMember = fallbackMember[2].trim();
      current.members.push({
        index: current.members.length,
        letter,
        displayName: formatPersonName(rawMember),
        rawName: rawMember,
      });
    }
  }

  if (current) subBranches.push(current);
  return subBranches;
}

function getHouseIdForChildOrder(order: number): HouseId {
  if (order <= 4) return "wife-1";
  if (order <= 10) return "wife-2";
  return "wife-3";
}

function formatRoleLabel(role: string): string {
  const lower = role.trim().toLowerCase();
  if (lower === "1st wife") return "First Matriarch";
  if (lower === "2nd wife") return "Second Matriarch";
  if (lower === "3rd wife") return "Third Matriarch";
  return role;
}

export function buildDynastyGraph(): DynastyGraph {
  const rawProgenitor =
    wivesAndProgenitor.find((m) => m.id === "progenitor") ||
    wivesAndProgenitor[0];

  const progenitor: ProgenitorRecord = {
    id: rawProgenitor.id,
    displayName: formatPersonName(rawProgenitor.name),
    rawName: rawProgenitor.name,
    epithet: "Omo Alaaye · Gbagura, Abeokuta",
    years: "1856 – 1944",
    role: "Family Progenitor",
    image: rawProgenitor.image,
    portraitKind: classifyPortrait(rawProgenitor.image),
    monogram: "SA",
  };

  const houseMeta: Record<
    HouseId,
    { roman: "I" | "II" | "III"; shortName: string; range: string }
  > = {
    "wife-1": { roman: "I", shortName: "Iya Adeagba", range: "Branches 1 – 4" },
    "wife-2": { roman: "II", shortName: "Iya Onijogi", range: "Branches 5 – 10" },
    "wife-3": { roman: "III", shortName: "Iya Alaro", range: "Branches 11 – 16" },
  };

  const housesMap: Record<HouseId, MaternalHouse> = {} as Record<
    HouseId,
    MaternalHouse
  >;

  for (const hId of ["wife-1", "wife-2", "wife-3"] as HouseId[]) {
    const rawWife = wivesAndProgenitor.find((w) => w.id === hId) as FamilyMember;
    const { displayName, epithet } = formatElderName(rawWife.name);
    const meta = houseMeta[hId];
    housesMap[hId] = {
      id: hId,
      roman: meta.roman,
      displayName,
      rawName: rawWife.name,
      shortName: meta.shortName,
      epithet,
      role: formatRoleLabel(rawWife.role),
      image: rawWife.image,
      portraitKind: classifyPortrait(rawWife.image),
      monogram: computeMonogram(displayName),
      branchRangeLabel: meta.range,
      branches: [],
      totalDescendants: 0,
    };
  }

  const allBranches: GenealogyBranch[] = children16.map((child, idx) => {
    const order = parseInt(child.id.replace("child-", ""), 10) || idx + 1;
    const houseId = getHouseIdForChildOrder(order);
    const house = housesMap[houseId];
    const { displayName, epithet } = formatElderName(child.name);
    const subBranches = parseRawLineage(child.rawLineage);
    const totalDescendants = subBranches.reduce(
      (sum, s) => sum + s.members.length + 1,
      0
    );

    const branch: GenealogyBranch = {
      id: child.id,
      order,
      paddedOrder: String(order).padStart(2, "0"),
      houseId,
      houseName: house.epithet
        ? `${house.displayName} (${house.epithet})`
        : house.displayName,
      houseShortName: house.shortName,
      houseRoman: house.roman,
      displayName,
      rawName: child.name,
      epithet,
      role: child.role,
      image: child.image,
      portraitKind: classifyPortrait(child.image),
      monogram: computeMonogram(displayName),
      subBranches,
      totalDescendants,
      rawLineage: child.rawLineage || "",
    };

    house.branches.push(branch);
    house.totalDescendants += totalDescendants + 1; // primary child + documented descendants
    return branch;
  });

  const houses: MaternalHouse[] = [
    housesMap["wife-1"],
    housesMap["wife-2"],
    housesMap["wife-3"],
  ];

  // Build flat searchable directory with full ancestry paths
  const directory: AncestrySearchResult[] = [];

  for (const house of houses) {
    const houseLabel = house.epithet
      ? `${house.displayName} (${house.epithet})`
      : house.displayName;

    directory.push({
      uid: house.id,
      displayName: houseLabel,
      rawName: house.rawName,
      generation: 1,
      generationLabel: `House ${house.roman} · ${house.role}`,
      houseId: house.id,
      path: [progenitor.displayName, houseLabel],
    });

    for (const branch of house.branches) {
      const branchLabel = branch.epithet
        ? `${branch.displayName} (${branch.epithet})`
        : branch.displayName;

      directory.push({
        uid: branch.id,
        displayName: branchLabel,
        rawName: branch.rawName,
        generation: 2,
        generationLabel: `Branch ${branch.paddedOrder} · Primary Child`,
        houseId: house.id,
        branchId: branch.id,
        path: [progenitor.displayName, house.shortName, branch.displayName],
      });

      for (const sub of branch.subBranches) {
        directory.push({
          uid: `${branch.id}-sub-${sub.index}`,
          displayName: sub.displayName,
          rawName: sub.rawName,
          generation: 3,
          generationLabel: `Sub-branch ${sub.roman} · Grandchild`,
          houseId: house.id,
          branchId: branch.id,
          subBranchIndex: sub.index,
          path: [
            progenitor.displayName,
            house.shortName,
            branch.displayName,
            sub.displayName,
          ],
        });

        for (const member of sub.members) {
          directory.push({
            uid: `${branch.id}-sub-${sub.index}-m-${member.index}`,
            displayName: member.displayName,
            rawName: member.rawName,
            generation: 4,
            generationLabel: "Great-Grandchild",
            houseId: house.id,
            branchId: branch.id,
            subBranchIndex: sub.index,
            memberIndex: member.index,
            path: [
              progenitor.displayName,
              house.shortName,
              branch.displayName,
              sub.displayName,
              member.displayName,
            ],
          });
        }
      }
    }
  }

  const secondaryHeadsCount = allBranches.reduce(
    (sum, b) => sum + b.subBranches.length,
    0
  );
  const totalDocumentedDescendants = allBranches.reduce(
    (sum, b) => sum + b.totalDescendants,
    0
  );

  return {
    progenitor,
    houses,
    allBranches,
    directory,
    stats: {
      birthYear: 1856,
      deathYear: 1944,
      housesCount: 3,
      primaryBranchesCount: allBranches.length,
      secondaryHeadsCount,
      totalDocumentedDescendants,
    },
  };
}

export function searchDirectory(
  directory: AncestrySearchResult[],
  query: string,
  houseFilter: HouseId | "all" = "all",
  limit = 40
): { results: AncestrySearchResult[]; totalMatches: number } {
  const q = query.trim().toLowerCase();
  if (!q) return { results: [], totalMatches: 0 };

  const tokens = q.split(/\s+/).filter(Boolean);
  const scored: { item: AncestrySearchResult; score: number }[] = [];

  for (const item of directory) {
    if (houseFilter !== "all" && item.houseId !== houseFilter) continue;
    const haystack = `${item.displayName} ${item.rawName}`.toLowerCase();
    const allTokensMatch = tokens.every((t) => haystack.includes(t));
    if (!allTokensMatch) continue;

    let score = 0;
    const lowerDisplay = item.displayName.toLowerCase();
    if (lowerDisplay === q) score += 100;
    else if (lowerDisplay.startsWith(q)) score += 60;
    else if (lowerDisplay.includes(q)) score += 35;
    else score += 15;

    // Slight priority to higher generations when tie-breaking
    score += (5 - item.generation) * 2;
    scored.push({ item, score });
  }

  scored.sort((a, b) => b.score - a.score);
  return {
    results: scored.slice(0, limit).map((s) => s.item),
    totalMatches: scored.length,
  };
}

export function formatPrintableLineageText(
  branch: GenealogyBranch,
  progenitorName: string
): string {
  const lines: string[] = [
    `${progenitorName.toUpperCase()} — FAMILY LINEAGE RECORD`,
    `House ${branch.houseRoman}: ${branch.houseName}`,
    `Branch ${branch.paddedOrder} (${branch.role}): ${branch.displayName}${
      branch.epithet ? ` (${branch.epithet})` : ""
    }`,
    "",
  ];

  for (const sub of branch.subBranches) {
    lines.push(`${sub.roman}. ${sub.displayName}`);
    for (const member of sub.members) {
      lines.push(`   ${member.letter}. ${member.displayName}`);
    }
    lines.push("");
  }

  return lines.join("\n").trim();
}

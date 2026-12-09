/**
 * Pure helpers backing the repo invariant tests in scripts/__tests__/repo-guard.test.ts.
 * Kept dependency-free so the rules can be checked by CI without booting the app.
 */
const MUTATION_METHODS = ["POST", "PUT", "PATCH", "DELETE"] as const;

export function findUnguardedMutations(source: string): string[] {
  const exported = new Set<string>();
  const exportPattern = /export\s+(?:async\s+)?(?:const|function)\s+(POST|PUT|PATCH|DELETE)\b/g;
  for (const match of source.matchAll(exportPattern)) {
    exported.add(match[1]);
  }

  if (exported.size === 0 || source.includes("validateSameOriginWrite")) {
    return [];
  }

  return MUTATION_METHODS.filter((method) => exported.has(method)).sort();
}

export function findSpecViolations(markdown: string): string[] {
  const issues: string[] = [];
  const placeholders = new Set(
    [...markdown.matchAll(/<[a-zA-Z][^>\n]*>/g)].map((match) => match[0])
  );
  for (const placeholder of placeholders) {
    issues.push(`contains unresolved placeholder ${placeholder}`);
  }
  if (/\b(?:TBD|TODO)\b/i.test(markdown)) {
    issues.push("contains TBD/TODO marker");
  }
  if (!/\*\*Status\*\*:\s*(?:Draft|Approved|Implemented)\b/.test(markdown)) {
    issues.push("missing a valid **Status** (Draft | Approved | Implemented)");
  }
  return issues;
}

export type SpecStatus = "Draft" | "Approved" | "Implemented";

export function getSpecStatus(markdown: string): SpecStatus | null {
  const match = markdown.match(/\*\*Status\*\*:\s*(Draft|Approved|Implemented)\b/);
  return (match?.[1] as SpecStatus | undefined) ?? null;
}

/**
 * Every `AC-N` acceptance criterion in an approved/implemented spec must appear
 * in a test title so the spec cannot silently drift from the test suite.
 */
export function findUntracedAcceptanceCriteria(markdown: string, testSources: string[]): string[] {
  const criteria = [...new Set([...markdown.matchAll(/\bAC-\d+\b/g)].map((match) => match[0]))];
  return criteria.filter((id) => !testSources.some((source) => source.includes(id))).sort();
}

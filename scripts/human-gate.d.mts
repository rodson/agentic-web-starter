export interface HumanGateInput {
  changedFiles: string[];
  specStatuses: Record<string, string>;
  prBody: string;
}
export interface HumanGateResult {
  ok: boolean;
  reason: string;
}
export declare function evaluateHumanGate(input: HumanGateInput): HumanGateResult;

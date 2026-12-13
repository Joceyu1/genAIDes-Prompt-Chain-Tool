export const PROMPT_CHARACTER_LIMIT = 2000;
export const PROMPT_VARIABLE_PATTERN =
  /\{\{\s*(input|previous|step\.(\d+))\s*\}\}/g;

export function findUnavailableStepReference(
  prompt: string,
  earlierStepCount: number,
): string | undefined {
  for (const [token, , number] of prompt.matchAll(PROMPT_VARIABLE_PATTERN)) {
    if (number === undefined) continue;
    const position = Number(number);
    if (position < 1 || position > earlierStepCount) return token;
  }
}

export function chainPromptReferenceIssue(
  steps: readonly { name: string; prompt: string }[],
): string {
  for (const [index, step] of steps.entries()) {
    const token = findUnavailableStepReference(step.prompt, index);
    if (token)
      return `Step ${index + 1} (“${step.name}”) uses ${token}. Reference an earlier step.`;
  }
  return "";
}

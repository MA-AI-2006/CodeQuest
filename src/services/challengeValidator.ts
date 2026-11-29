import { codeExecutor } from './codeExecutor';
import type {
  BattleChallenge,
  ChallengeLanguageSpec,
  ChallengeValidationResult,
  EfficiencyRating,
  ProgrammingLanguage,
} from '../types/game';

function evaluateEfficiency(
  code: string,
  spec: ChallengeLanguageSpec
): { rating: EfficiencyRating; multiplier: number; reason: string } {
  const regex = new RegExp(spec.targetConceptPattern, 'm');
  const usedTargetConcept = regex.test(code);
  const nonEmptyLines = code
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l.length > 0 && !l.startsWith('#') && !l.startsWith('//'));

  const hasReadableStructure =
    nonEmptyLines.length >= 2 &&
    nonEmptyLines.every((line) => line.length <= 120) &&
    !code.includes(';;');

  if (usedTargetConcept && hasReadableStructure) {
    return {
      rating: 'CRITICAL HIT',
      multiplier: 1.6,
      reason: `CRITICAL HIT (1.6x)! Clean, readable code that uses ${spec.targetConceptName} effectively.`,
    };
  }

  if (usedTargetConcept) {
    return {
      rating: 'SKILLED HIT',
      multiplier: 1.3,
      reason: `SKILLED HIT (1.3x)! Great job applying ${spec.targetConceptName} in your solution.`,
    };
  }

  return {
    rating: 'NORMAL HIT',
    multiplier: 1.0,
    reason: `NORMAL HIT (1.0x)! Your output worked! ${spec.efficiencyTip}`,
  };
}

export async function runAndValidateChallenge(
  challenge: BattleChallenge,
  language: ProgrammingLanguage,
  playerCode: string
): Promise<ChallengeValidationResult> {
  const spec = language === 'python' ? challenge.python : challenge.cpp;
  const execution = await codeExecutor.execute(language, playerCode, spec.harnessCode);

  if (!execution.ok) {
    return {
      passed: false,
      execution,
      rating: null,
      ratingMultiplier: 0,
      ratingReason: '',
      feedbackMessage:
        execution.phase === 'timeout'
          ? 'Your code ran too long and timed out. Check for an infinite loop!'
          : execution.phase === 'compile'
            ? 'Your C++ code has a syntax or compiler error. Check the diagnostics below or ask Code Buddy!'
            : 'Your program hit a runtime error. Check the error details below or ask Code Buddy!',
    };
  }

  const normalizedStdout = execution.stdout.replace(/\r\n/g, '\n').trim();
  const nonEmptyLines = normalizedStdout
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);

  // If the challenge uses a test harness, require __CQ_HARNESS__:PASS
  if (spec.harnessCode && spec.harnessCode.trim()) {
    const harnessLines = execution.harnessStdout.replace(/\r\n/g, '\n').trim();
    if (!harnessLines.includes('__CQ_HARNESS__:PASS')) {
      const failDetail = harnessLines
        .split('\n')
        .find((l) => l.startsWith('__CQ_HARNESS__:FAIL:'))
        ?.replace('__CQ_HARNESS__:FAIL:', '')
        .trim();

      return {
        passed: false,
        execution,
        rating: null,
        ratingMultiplier: 0,
        ratingReason: '',
        feedbackMessage:
          failDetail ||
          'Your code ran without errors, but the challenge test check did not pass yet. Double-check the objective!',
      };
    }
  }

  // Check expected stdout tokens (case-insensitive trimmed check if needed, exact substring preferred)
  if (spec.expectedStdoutIncludes && spec.expectedStdoutIncludes.length > 0) {
    const missing = spec.expectedStdoutIncludes.filter(
      (expected) => !normalizedStdout.toLowerCase().includes(expected.toLowerCase())
    );
    if (missing.length > 0) {
      return {
        passed: false,
        execution,
        rating: null,
        ratingMultiplier: 0,
        ratingReason: '',
        feedbackMessage: `Your code ran, but output is missing expected result: "${missing[0]}".`,
      };
    }
  }

  // Check expected number of output lines (e.g., 4 attacks in loop challenge)
  if (typeof spec.expectedLineCount === 'number') {
    if (nonEmptyLines.length !== spec.expectedLineCount) {
      return {
        passed: false,
        execution,
        rating: null,
        ratingMultiplier: 0,
        ratingReason: '',
        feedbackMessage: `Expected ${spec.expectedLineCount} output line(s), but your program printed ${nonEmptyLines.length}.`,
      };
    }
  }

  const eff = evaluateEfficiency(playerCode, spec);
  return {
    passed: true,
    execution,
    rating: eff.rating,
    ratingMultiplier: eff.multiplier,
    ratingReason: eff.reason,
    feedbackMessage: `Attack cast! ${eff.reason}`,
  };
}

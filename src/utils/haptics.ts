export function triggerHaptic(durationMs = 10): void {
  if (
    typeof navigator !== 'undefined' &&
    typeof navigator.vibrate === 'function'
  ) {
    try {
      navigator.vibrate(durationMs);
    } catch {
      // Ignore if vibration is blocked or unsupported
    }
  }
}

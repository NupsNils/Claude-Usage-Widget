// @vitest-environment happy-dom
import { describe, expect, it } from 'vitest';
import { DEFAULT_COLORS } from '../shared/gradient';
import { UsageBar } from './usageBar';

const now = Date.now();
const limit = { utilization: 5, resetsAt: now + 3 * 3_600_000 };

describe('UsageBar', () => {
  it('hides itself without data when hideWhenMissing is set, and shows again with data', () => {
    const bar = new UsageBar('Fable limit', true);
    bar.update(null, DEFAULT_COLORS, now);
    expect(bar.element.hidden).toBe(true);

    bar.update(limit, DEFAULT_COLORS, now);
    expect(bar.element.hidden).toBe(false);
    const text = bar.element.textContent ?? '';
    expect(text).toContain('Fable limit');
    expect(text).toContain('5%');
    expect(text).toContain('95% left');
    expect(text).toContain('Resets in');

    bar.update(null, DEFAULT_COLORS, now);
    expect(bar.element.hidden).toBe(true);
  });

  it('stays visible without data by default', () => {
    const bar = new UsageBar('Weekly limit');
    bar.update(null, DEFAULT_COLORS, now);
    expect(bar.element.hidden).toBe(false);
    expect(bar.element.textContent).toContain('Not available');
  });
});

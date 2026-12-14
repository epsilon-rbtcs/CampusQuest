import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import RetroButton from './RetroButton';
import RetroCard from './RetroCard';

describe('retro components', () => {
  it.each(['primary', 'success', 'warning', 'error', 'neutral'] as const)(
    'supports the %s variant and native attributes',
    (variant) => {
      const html = renderToStaticMarkup(
        <RetroCard variant={variant} aria-label="Quest" className="p-2">
          <RetroButton disabled variant={variant}>
            Accept
          </RetroButton>
        </RetroCard>,
      );
      expect(html).toContain('aria-label="Quest"');
      expect(html).toContain(`nes-container retro-card is-${variant} p-2`);
      expect(html).toContain(`nes-btn retro-button is-${variant} is-disabled`);
      expect(html).toContain('disabled=""');
      expect(html).toContain('type="button"');
    },
  );

  it('allows explicit form submission', () => {
    expect(renderToStaticMarkup(<RetroButton type="submit">Save</RetroButton>)).toContain(
      'type="submit"',
    );
  });
});

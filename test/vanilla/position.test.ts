import { afterEach, expect, it, vi } from 'vitest'
import { createPositioner } from '../../src/vanilla/position'

afterEach(() => vi.unstubAllGlobals())

it.each([
  { origin: -325, y: 167, side: 'bottom', top: '546px', available: 229 },
  { origin: 0, y: 492, side: 'bottom', top: '546px', available: 229 },
  { origin: -325, y: 330, side: 'top', top: 'auto', available: 326 },
])(
  'aligns the popup at fixed origin $origin and field y=$y',
  ({ origin, y, side, top, available }) => {
    vi.stubGlobal('visualViewport', { offsetTop: 325, height: 450 })
    vi.stubGlobal('innerHeight', 900)
    const input = document.createElement('input')
    const popup = document.createElement('div')
    Object.assign(popup, { showPopover: vi.fn(), hidePopover: vi.fn() })
    vi.spyOn(input, 'getBoundingClientRect').mockReturnValue(
      DOMRect.fromRect({ y, height: 50, width: 280 })
    )
    vi.spyOn(popup, 'offsetHeight', 'get').mockImplementation(() => {
      expect(popup.style.width).toBe('280px')
      return 200
    })
    vi.spyOn(popup, 'getBoundingClientRect').mockImplementation(() =>
      DOMRect.fromRect({ y: origin + (parseFloat(popup.style.top) || 0), height: 200 })
    )
    const positioner = createPositioner({
      input,
      popup,
      placement: 'auto',
      popover: true,
      offset: 4,
    })
    positioner.update()
    expect(popup.dataset.placement).toBe(side)
    expect(popup.style.maxHeight).toContain(available + 'px')
    expect(popup.style.top).toBe(top)
    if (side === 'top') expect(popup.style.bottom).toBe('249px')
  }
)

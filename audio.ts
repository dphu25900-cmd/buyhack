/**
 * Tiny Web Audio sfx engine — all sounds synthesized in the browser, no files.
 * Used for clicks, add-to-cart, payment success, etc.
 */

export type SfxName = 'click' | 'add' | 'success' | 'open' | 'close' | 'error' | 'coin';

class SfxEngine {
  private ctx: AudioContext | null = null;
  private bus: GainNode | null = null;
  muted = false;

  private ensure() {
    if (!this.ctx) {
      const AC: typeof AudioContext =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AC();
      this.bus = this.ctx.createGain();
      this.bus.gain.value = 0.18;
      this.bus.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') void this.ctx.resume();
    return this.ctx;
  }

  private tone(
    freq: number,
    dur: number,
    opts: { type?: OscillatorType; gain?: number; slideTo?: number; delay?: number } = {}
  ) {
    if (this.muted) return;
    const ctx = this.ensure();
    if (!this.bus) return;
    const t0 = ctx.currentTime + (opts.delay ?? 0);
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = opts.type ?? 'square';
    osc.frequency.setValueAtTime(freq, t0);
    if (opts.slideTo) osc.frequency.exponentialRampToValueAtTime(Math.max(20, opts.slideTo), t0 + dur);
    const peak = opts.gain ?? 0.4;
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(peak, t0 + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g);
    g.connect(this.bus);
    osc.start(t0);
    osc.stop(t0 + dur + 0.03);
  }

  play(name: SfxName) {
    if (this.muted) return;
    switch (name) {
      case 'click':
        this.tone(920, 0.045, { type: 'square', gain: 0.22, slideTo: 1400 });
        break;
      case 'add':
        this.tone(660, 0.07, { type: 'triangle', gain: 0.45 });
        this.tone(990, 0.1, { type: 'triangle', gain: 0.4, delay: 0.06 });
        break;
      case 'success':
        [523, 659, 784, 1047].forEach((f, i) =>
          this.tone(f, 0.17, { type: 'square', gain: 0.34, delay: i * 0.09 })
        );
        break;
      case 'open':
        this.tone(420, 0.08, { type: 'sine', gain: 0.32, slideTo: 780 });
        break;
      case 'close':
        this.tone(560, 0.07, { type: 'sine', gain: 0.28, slideTo: 320 });
        break;
      case 'error':
        this.tone(240, 0.14, { type: 'sawtooth', gain: 0.28, slideTo: 130 });
        break;
      case 'coin':
        this.tone(1318, 0.06, { type: 'square', gain: 0.3 });
        this.tone(1760, 0.12, { type: 'square', gain: 0.26, delay: 0.055 });
        break;
    }
  }
}

export const sfx = new SfxEngine();

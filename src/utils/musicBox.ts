import { MelodyType } from '../types/letter';

interface NoteStep {
  freq: number;
  duration: number;
  harmony?: number;
}

const MELODIES: Record<Exclude<MelodyType, 'ninguna'>, NoteStep[]> = {
  cumpleanos: [
    { freq: 392.0, duration: 0.36, harmony: 261.63 },
    { freq: 392.0, duration: 0.26 },
    { freq: 440.0, duration: 0.56, harmony: 293.66 },
    { freq: 392.0, duration: 0.56, harmony: 261.63 },
    { freq: 523.25, duration: 0.56, harmony: 329.63 },
    { freq: 493.88, duration: 0.96, harmony: 392.0 },
    { freq: 392.0, duration: 0.36, harmony: 246.94 },
    { freq: 392.0, duration: 0.26 },
    { freq: 440.0, duration: 0.56, harmony: 293.66 },
    { freq: 392.0, duration: 0.56, harmony: 246.94 },
    { freq: 587.33, duration: 0.56, harmony: 349.23 },
    { freq: 523.25, duration: 0.96, harmony: 329.63 },
    { freq: 392.0, duration: 0.36, harmony: 261.63 },
    { freq: 392.0, duration: 0.26 },
    { freq: 783.99, duration: 0.56, harmony: 392.0 },
    { freq: 659.25, duration: 0.56, harmony: 329.63 },
    { freq: 523.25, duration: 0.56, harmony: 261.63 },
    { freq: 493.88, duration: 0.56, harmony: 293.66 },
    { freq: 440.0, duration: 0.96, harmony: 349.23 },
    { freq: 698.46, duration: 0.36, harmony: 349.23 },
    { freq: 698.46, duration: 0.26 },
    { freq: 659.25, duration: 0.56, harmony: 329.63 },
    { freq: 523.25, duration: 0.56, harmony: 261.63 },
    { freq: 587.33, duration: 0.56, harmony: 293.66 },
    { freq: 523.25, duration: 1.3, harmony: 261.63 },
  ],
  vals: [
    { freq: 523.25, duration: 0.45, harmony: 261.63 },
    { freq: 659.25, duration: 0.45, harmony: 329.63 },
    { freq: 783.99, duration: 0.45, harmony: 392.0 },
    { freq: 659.25, duration: 0.45 },
    { freq: 587.33, duration: 0.45, harmony: 293.66 },
    { freq: 739.99, duration: 0.45, harmony: 369.99 },
    { freq: 880.0, duration: 0.9, harmony: 440.0 },
    { freq: 783.99, duration: 0.45, harmony: 392.0 },
    { freq: 659.25, duration: 0.45, harmony: 329.63 },
    { freq: 587.33, duration: 0.45, harmony: 293.66 },
    { freq: 523.25, duration: 1.1, harmony: 261.63 },
  ],
  brisa: [
    { freq: 440.0, duration: 0.42, harmony: 220.0 },
    { freq: 523.25, duration: 0.42, harmony: 261.63 },
    { freq: 659.25, duration: 0.42, harmony: 329.63 },
    { freq: 783.99, duration: 0.72, harmony: 392.0 },
    { freq: 659.25, duration: 0.42, harmony: 349.23 },
    { freq: 587.33, duration: 0.42, harmony: 293.66 },
    { freq: 523.25, duration: 0.85, harmony: 261.63 },
    { freq: 493.88, duration: 0.42, harmony: 246.94 },
    { freq: 587.33, duration: 0.42, harmony: 293.66 },
    { freq: 659.25, duration: 0.95, harmony: 329.63 },
  ],
};

class MusicBoxEngine {
  private ctx: AudioContext | null = null;
  private isPlaying = false;
  private timerId: number | null = null;
  private stepIndex = 0;
  private currentMelody: MelodyType = 'cumpleanos';
  private listeners = new Set<(playing: boolean) => void>();

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public subscribe(fn: (playing: boolean) => void): () => void {
    this.listeners.add(fn);
    fn(this.isPlaying);
    return () => this.listeners.delete(fn);
  }

  private notify(): void {
    this.listeners.forEach((fn) => fn(this.isPlaying));
  }

  public getPlaying(): boolean {
    return this.isPlaying;
  }

  private playChimeNote(freq: number, volume = 0.075, decay = 1.75): void {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const harmonic = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();
    const harmonicGain = ctx.createGain();

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2400, now);

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    harmonic.type = 'triangle';
    harmonic.frequency.setValueAtTime(freq * 2, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + decay);

    harmonicGain.gain.setValueAtTime(0.0001, now);
    harmonicGain.gain.exponentialRampToValueAtTime(volume * 0.18, now + 0.012);
    harmonicGain.gain.exponentialRampToValueAtTime(0.0001, now + decay * 0.45);

    osc.connect(filter);
    filter.connect(gain);
    harmonic.connect(harmonicGain);
    gain.connect(ctx.destination);
    harmonicGain.connect(ctx.destination);

    osc.start(now);
    harmonic.start(now);
    osc.stop(now + decay + 0.06);
    harmonic.stop(now + decay + 0.06);
  }

  public playCardSlide(): void {
    this.playChimeNote(659.25, 0.024, 0.45);
  }

  public playHeartPulse(): void {
    this.playChimeNote(523.25, 0.045, 1.0);
    window.setTimeout(() => this.playChimeNote(659.25, 0.05, 1.3), 130);
  }

  public playWaxCrackChime(): void {
    this.playChimeNote(523.25, 0.055, 0.9);
    window.setTimeout(() => this.playChimeNote(659.25, 0.055, 1.15), 95);
    window.setTimeout(() => this.playChimeNote(783.99, 0.065, 1.45), 190);
  }

  public playWishSparkle(): void {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((f, idx) => {
      window.setTimeout(() => this.playChimeNote(f, 0.055, 1.7), idx * 105);
    });
  }

  private scheduleNext(): void {
    if (!this.isPlaying || this.currentMelody === 'ninguna') return;
    const sequence = MELODIES[this.currentMelody];
    const step = sequence[this.stepIndex % sequence.length];

    this.playChimeNote(step.freq, 0.07, 1.8);
    if (step.harmony) {
      this.playChimeNote(step.harmony, 0.032, 1.95);
    }

    this.stepIndex = (this.stepIndex + 1) % sequence.length;
    this.timerId = window.setTimeout(() => this.scheduleNext(), step.duration * 1000);
  }

  public start(melody: MelodyType): void {
    if (melody === 'ninguna') {
      this.stop();
      return;
    }
    this.ensureContext();
    this.stop();
    this.currentMelody = melody;
    this.stepIndex = 0;
    this.isPlaying = true;
    this.notify();
    this.scheduleNext();
  }

  public stop(): void {
    if (this.timerId !== null) {
      window.clearTimeout(this.timerId);
      this.timerId = null;
    }
    if (this.isPlaying) {
      this.isPlaying = false;
      this.notify();
    }
  }

  public toggle(melody: MelodyType): void {
    if (this.isPlaying) {
      this.stop();
    } else {
      this.start(melody);
    }
  }
}

export const musicBox = new MusicBoxEngine();

export type HeartSound = "S1" | "S2";
/** Lazily creates audio only after a user gesture. Educational sound synthesis, not diagnostic audio. */
export class HeartbeatAudio {
  private context: AudioContext | null = null;
  private getContext(): AudioContext {
    if (!this.context) this.context = new AudioContext();
    return this.context;
  }
  play(sound: HeartSound, bpm: number): void {
    const context = this.getContext();
    if (context.state === "suspended") void context.resume();
    const now = context.currentTime;
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    const filter = context.createBiquadFilter();
    oscillator.type = "sine"; oscillator.frequency.value = sound === "S1" ? 52 : 92;
    filter.type = "lowpass"; filter.frequency.value = sound === "S1" ? 85 : 145;
    const duration = sound === "S1" ? 0.12 : 0.085;
    const scale = Math.min(1, Math.max(0.25, bpm / 75));
    gain.gain.setValueAtTime(0.0001, now); gain.gain.exponentialRampToValueAtTime(0.22 * scale, now + 0.008); gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    oscillator.connect(filter); filter.connect(gain); gain.connect(context.destination);
    oscillator.start(now); oscillator.stop(now + duration + 0.01);
  }
  dispose(): void { if (this.context) void this.context.close(); this.context = null; }
}

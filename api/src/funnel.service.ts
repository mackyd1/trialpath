import { Injectable } from "@nestjs/common";

export type FunnelStep = "started" | "connected" | "published" | "completed";

@Injectable()
export class FunnelService {
  private readonly counts: Record<FunnelStep, number> = {
    started: 0,
    connected: 0,
    published: 0,
    completed: 0,
  };
  private readonly events: { step: FunnelStep; trialId: string; at: string }[] = [];

  track(step: FunnelStep, trialId: string) {
    this.counts[step] += 1;
    this.events.push({ step, trialId, at: new Date().toISOString() });
    if (this.events.length > 200) this.events.shift();
  }

  snapshot() {
    const started = this.counts.started || 1;
    return {
      counts: { ...this.counts },
      conversion: {
        connectRate: this.counts.connected / started,
        publishRate: this.counts.published / started,
        completeRate: this.counts.completed / started,
      },
      recent: this.events.slice(-20).reverse(),
    };
  }
}

import { Injectable, NotFoundException, OnModuleInit } from "@nestjs/common";
import { v4 as uuid } from "uuid";
import { FunnelService } from "./funnel.service";
import { RedisService } from "./redis.service";

export type TrialStatus = "started" | "connected" | "published" | "completed";

export interface TrialSession {
  id: string;
  email: string;
  status: TrialStatus;
  channel: string;
  messages: { id: string; body: string; at: string }[];
  createdAt: string;
}

@Injectable()
export class TrialService implements OnModuleInit {
  private readonly sessions = new Map<string, TrialSession>();

  constructor(
    private readonly redis: RedisService,
    private readonly funnel: FunnelService,
  ) {}

  async onModuleInit() {
    try {
      await this.redis.connect();
    } catch (e) {
      console.warn("Redis not ready yet; publish will retry via client:", e);
    }
  }

  start(email: string): TrialSession {
    const id = uuid();
    const session: TrialSession = {
      id,
      email: email || "developer@example.com",
      status: "started",
      channel: `trial:${id}`,
      messages: [],
      createdAt: new Date().toISOString(),
    };
    this.sessions.set(id, session);
    this.funnel.track("started", id);
    return session;
  }

  get(id: string): TrialSession {
    const s = this.sessions.get(id);
    if (!s) throw new NotFoundException("Trial not found");
    return s;
  }

  connect(id: string): TrialSession {
    const s = this.get(id);
    if (s.status === "started") {
      s.status = "connected";
      this.funnel.track("connected", id);
    }
    return s;
  }

  async publish(id: string, body: string): Promise<TrialSession> {
    const s = this.get(id);
    if (s.status === "started") this.connect(id);

    const msg = {
      id: uuid(),
      body: body || "Hello from TrialPath — first real-time message!",
      at: new Date().toISOString(),
    };
    s.messages.push(msg);

    try {
      await this.redis.client.publish(s.channel, JSON.stringify(msg));
      await this.redis.client.lpush(`history:${s.id}`, JSON.stringify(msg));
    } catch (e) {
      console.warn("Redis publish failed (session still updated):", e);
    }

    if (s.status !== "published" && s.status !== "completed") {
      s.status = "published";
      this.funnel.track("published", id);
    }
    s.status = "completed";
    this.funnel.track("completed", id);
    return s;
  }
}

import { Injectable, OnModuleDestroy } from "@nestjs/common";
import Redis from "ioredis";

@Injectable()
export class RedisService implements OnModuleDestroy {
  readonly client: Redis;
  readonly sub: Redis;

  constructor() {
    const url = process.env.REDIS_URL || "redis://127.0.0.1:6379";
    this.client = new Redis(url, { maxRetriesPerRequest: 3, lazyConnect: true });
    this.sub = new Redis(url, { maxRetriesPerRequest: 3, lazyConnect: true });
  }

  async connect() {
    if (this.client.status === "wait") await this.client.connect();
    if (this.sub.status === "wait") await this.sub.connect();
  }

  async onModuleDestroy() {
    await Promise.allSettled([this.client.quit(), this.sub.quit()]);
  }
}

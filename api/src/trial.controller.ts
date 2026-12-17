import { Body, Controller, Get, Param, Post } from "@nestjs/common";
import { FunnelService } from "./funnel.service";
import { TrialService } from "./trial.service";

@Controller()
export class TrialController {
  constructor(
    private readonly trials: TrialService,
    private readonly funnel: FunnelService,
  ) {}

  @Get("health")
  health() {
    return { ok: true, service: "trialpath-api" };
  }

  @Post("trial")
  start(@Body() body: { email?: string }) {
    return this.trials.start(body?.email || "");
  }

  @Get("trial/:id")
  get(@Param("id") id: string) {
    return this.trials.get(id);
  }

  @Post("trial/:id/connect")
  connect(@Param("id") id: string) {
    return this.trials.connect(id);
  }

  @Post("trial/:id/publish")
  publish(@Param("id") id: string, @Body() body: { message?: string }) {
    return this.trials.publish(id, body?.message || "");
  }

  @Get("funnel")
  funnelStats() {
    return this.funnel.snapshot();
  }
}

import { Module } from "@nestjs/common";
import { TrialController } from "./trial.controller";
import { TrialService } from "./trial.service";
import { FunnelService } from "./funnel.service";
import { RedisService } from "./redis.service";

@Module({
  controllers: [TrialController],
  providers: [TrialService, FunnelService, RedisService],
})
export class AppModule {}

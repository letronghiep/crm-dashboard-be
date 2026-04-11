import { Global, Module } from "@nestjs/common";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { IORedisKey } from "./redis.constants";
import Redis from "ioredis";
import { RedisService } from "./redis.service";

@Global()
@Module({
  imports: [ConfigModule],
  providers: [
    {
      provide: IORedisKey,
      useFactory: async (configService: ConfigService) => {
        return new Redis(
          configService.getOrThrow('redis')
        );
      },
      inject: [ConfigService],
    },
    RedisService, // 👈 phải có
  ],
  exports: [RedisService], // 👈 QUAN TRỌNG
})
export class RedisModule {}
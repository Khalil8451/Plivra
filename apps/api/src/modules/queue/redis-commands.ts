/**
 * BullMQ 6 exposes the shared Redis client through the queue backend.
 * Its ioredis adapter forwards ping and eval, but BullMQ only declares
 * the commands it uses internally. Keep the extra commands scoped here.
 */
export interface RedisCommands {
  ping(): Promise<string>;
  set(key: string, value: string, mode: 'PX', ttlMs: number): Promise<unknown>;
  eval(script: string, numKeys: number, ...keysAndArgs: string[]): Promise<unknown>;
}

/** Narrows a BullMQ queue's client to the commands declared above. */
export async function redisCommands(queue: {
  getBackend(): { client: Promise<unknown> };
}): Promise<RedisCommands> {
  return (await queue.getBackend().client) as RedisCommands;
}

export async function withLock<T>(lock: Lock, task: () => Promise<T>): Promise<T> {
  await lock.acquire();
  try {
    return await task();
  } finally {
    lock.release();
  }
}

interface Lock { acquire(): Promise<void>; release(): void }

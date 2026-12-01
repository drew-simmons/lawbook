export async function drain(queue: Queue, handle: (job: Job) => Promise<void>): Promise<number> {
  let handled = 0;
  while (!queue.closed) {
    try {
      const batch = await queue.take();
      if (batch.length > 0) {
        for (const job of batch) {
          if (!job.cancelled) {
            await handle(job);
            handled += 1;
          }
        }
      }
    } catch (error) {
      queue.close(error);
    }
  }
  return handled;
}

interface Job { id: string; cancelled: boolean }
interface Queue { closed: boolean; take(): Promise<Job[]>; close(reason: unknown): void }

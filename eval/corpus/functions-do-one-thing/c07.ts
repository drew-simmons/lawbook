export async function sendWeeklyDigest(mailer: Mailer, posts: Post[], to: string): Promise<void> {
  const sorted = [...posts];
  for (let i = 0; i < sorted.length; i++) {
    for (let j = 0; j < sorted.length - i - 1; j++) {
      if (sorted[j]!.views < sorted[j + 1]!.views) {
        const swap = sorted[j]!;
        sorted[j] = sorted[j + 1]!;
        sorted[j + 1] = swap;
      }
    }
  }
  await mailer.sendDigest(to, sorted.slice(0, 5));
}

interface Post { title: string; views: number }
interface Mailer { sendDigest(to: string, posts: Post[]): Promise<void> }

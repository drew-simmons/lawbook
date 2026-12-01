export async function publish(store: Store, post: Post): Promise<string> {
  const slug = post.title.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  await store.put(`posts/${slug}.json`, JSON.stringify(post));
  await store.invalidate(`/blog/${slug}`);
  return slug;
}

interface Post { title: string; body: string }
interface Store { put(key: string, body: string): Promise<void>; invalidate(path: string): Promise<void> }

export function preview(post: { body: string }): string {
  return post.body.length > 280 ? `${post.body.slice(0, 277)}...` : post.body;
}

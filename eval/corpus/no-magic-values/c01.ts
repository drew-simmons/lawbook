export function startSession(onExpire: () => void): () => void {
  const timer = setTimeout(onExpire, 1800000);
  return () => clearTimeout(timer);
}

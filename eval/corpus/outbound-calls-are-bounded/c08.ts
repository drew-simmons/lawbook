export async function rebuildIndex(lock: Lock, index: SearchIndex): Promise<void> {
  await lock.acquire("search-index");
  const docs = await index.allDocuments();
  await index.replace(docs.map((doc) => ({ ...doc, tokens: doc.body.split(/\s+/) })));
  await lock.release("search-index");
}

interface Lock { acquire(name: string): Promise<void>; release(name: string): Promise<void> }
interface SearchIndex {
  allDocuments(): Promise<{ id: string; body: string }[]>;
  replace(docs: object[]): Promise<void>;
}

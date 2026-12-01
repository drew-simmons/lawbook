type Hook = (event: string, payload: unknown) => void;

const hooks: Hook[] = [];

export function registerHook(hook: Hook): void {
  hooks.push(hook);
}

export function saveNote(store: Map<string, string>, id: string, text: string): void {
  store.set(id, text);
}

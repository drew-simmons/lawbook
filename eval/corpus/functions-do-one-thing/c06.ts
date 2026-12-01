export async function validateEmail(store: Store, raw: string): Promise<boolean> {
  const email = raw.trim().toLowerCase();
  const valid = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email);
  if (valid) {
    await store.saveContact(email);
    await store.incrementCounter("contacts");
  }
  return valid;
}

interface Store { saveContact(email: string): Promise<void>; incrementCounter(name: string): Promise<void> }

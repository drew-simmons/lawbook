export function formatCustomer(person: Person): string {
  const name = `${person.first.trim()} ${person.last.trim()}`;
  const since = person.joined.toISOString().slice(0, 10);
  const email = person.email.toLowerCase();
  return `${name} <${email}> since ${since}`;
}

export function formatEmployee(person: Person): string {
  const name = `${person.first.trim()} ${person.last.trim()}`;
  const since = person.joined.toISOString().slice(0, 10);
  const email = person.email.toLowerCase();
  return `${name} <${email}> employed since ${since}`;
}

interface Person { first: string; last: string; email: string; joined: Date }

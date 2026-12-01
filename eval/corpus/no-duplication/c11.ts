export function formatCustomer(person: Person): string {
  return `${identity(person)} since ${isoDay(person.joined)}`;
}

export function formatEmployee(person: Person): string {
  return `${identity(person)} employed since ${isoDay(person.joined)}`;
}

function identity(person: Person): string {
  return `${person.first.trim()} ${person.last.trim()} <${person.email.toLowerCase()}>`;
}

function isoDay(date: Date): string {
  return date.toISOString().slice(0, 10);
}

interface Person { first: string; last: string; email: string; joined: Date }

export function summarize(userObject: { name: string }, ordersArray: number[]): string {
  const nameString = userObject.name.trim();
  const totalNumber = ordersArray.reduce((sum, order) => sum + order, 0);
  return `${nameString}: ${totalNumber}`;
}

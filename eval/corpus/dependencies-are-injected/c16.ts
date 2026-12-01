export function ageInYears(birthDate: Date, today: Date): number {
  const age = today.getFullYear() - birthDate.getFullYear();
  const birthdayPassed =
    today.getMonth() > birthDate.getMonth() ||
    (today.getMonth() === birthDate.getMonth() && today.getDate() >= birthDate.getDate());
  return birthdayPassed ? age : age - 1;
}

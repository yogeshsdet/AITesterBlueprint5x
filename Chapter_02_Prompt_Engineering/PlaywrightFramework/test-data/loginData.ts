export interface InvalidLoginCase {
  readonly title: string;
  readonly email: string;
  readonly password: string;
}

export const invalidLoginCases: readonly InvalidLoginCase[] = [
  { title: 'unregistered email with wrong password', email: 'qa.invalid.user.zz91@example.com', password: 'WrongPass@123' },
  { title: 'unregistered email with another wrong password', email: 'not.registered.wingify.user@example.org', password: 'Invalid#2026' },
  { title: 'email without @ symbol', email: 'notanemail', password: 'WrongPass@123' },
  { title: 'valid email format with blank password', email: 'qa.invalid.user.zz91@example.com', password: '' },
  { title: 'blank email with password', email: '', password: 'WrongPass@123' },
  { title: 'blank email and blank password', email: '', password: '' },
];

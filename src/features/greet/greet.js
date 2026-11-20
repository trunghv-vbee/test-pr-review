export function greet(user) {
  console.log('greeting', user);
  return `Hello ${user.name.split(' ')[0]}`;
}

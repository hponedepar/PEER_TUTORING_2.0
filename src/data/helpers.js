// Small helper functions shared by the pages.

// Find one user by id
export function getUser(users, userId) {
  return users.filter((u) => u.id === userId)[0];
}

// Find one module by its code.
export function getModule(modules, code) {
  return modules.filter((m) => m.code === code)[0];
}

// Modelo muy simple: base de datos en memoria (array).
const users = [];

export const UserModel = {
  findAll: () => users,
  findByUsername: (username) => users.find((u) => u.username === username),
  create: (data) => {
    const user = { id: users.length + 1, ...data };
    users.push(user);
    return user;
  }
};

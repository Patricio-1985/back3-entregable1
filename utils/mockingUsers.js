import bcrypt from 'bcryptjs';

export const generateMockUser = () => {
  const roles = ['user', 'admin'];
  return {
    name: `User ${Math.floor(Math.random() * 1000)}`,
    email: `user${Math.floor(Math.random() * 1000)}@test.com`,
    password: bcrypt.hashSync('coder123', 10),
    role: roles[Math.floor(Math.random() * roles.length)],
    pets: []
  };
};

export const generateMockUsers = (count) => {
  const users = [];
  for (let i = 0; i < count; i++) {
    users.push(generateMockUser());
  }
  return users;
};
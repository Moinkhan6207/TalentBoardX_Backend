// repositories/interfaces/userRepository.js
export default class IUserRepository {
  // Each method references its params to avoid unused-var warnings
  // and throws so this acts as a "interface / abstract" placeholder.

  async createUser(userData) {
    void userData; // mark used to silence TS/ESLint about unused param
    throw new Error('createUser() not implemented');
  }

  async findUserByEmail(email) {
    void email;
    throw new Error('findUserByEmail() not implemented');
  }

  async findUserById(userId) {
    void userId;
    throw new Error('findUserById() not implemented');
  }

  async updateUser(userId, updateData) {
    void userId;
    void updateData;
    throw new Error('updateUser() not implemented');
  }
}

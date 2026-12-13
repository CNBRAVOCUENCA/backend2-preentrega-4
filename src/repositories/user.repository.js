import { UserDAO } from '../dao/user.dao.js';

// El repository es lo que usan los services: si mañana cambia la persistencia,
// solo se cambia el DAO y el resto del código no se entera.
class UserRepository {
  constructor(dao) {
    this.dao = dao;
  }

  getByEmail(email) {
    return this.dao.findByEmail(email);
  }

  getById(id) {
    return this.dao.findById(id);
  }

  getAll() {
    return this.dao.findAll();
  }

  create(data) {
    return this.dao.create(data);
  }
}

export const userRepository = new UserRepository(new UserDAO());

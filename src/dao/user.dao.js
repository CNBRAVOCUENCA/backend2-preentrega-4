import { UserModel } from '../models/user.model.js';

// El DAO es la única capa que habla directamente con Mongoose.
export class UserDAO {
  findByEmail(email) {
    return UserModel.findOne({ email }).lean();
  }

  findById(id) {
    return UserModel.findById(id).lean();
  }

  findAll() {
    return UserModel.find().lean();
  }

  create(data) {
    return UserModel.create(data).then((doc) => doc.toObject());
  }
}

import { EventModel } from '../models/event.model.js';

// El DAO es la única capa que habla directamente con Mongoose.
export class EventDAO {
  find(filter = {}) {
    return EventModel.find(filter).sort({ date: 1 }).lean();
  }
}

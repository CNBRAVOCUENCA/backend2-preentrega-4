import { EventDAO } from '../dao/event.dao.js';
import { EVENT_STATUS } from '../models/event.model.js';

// El repository es lo que usan los services: si mañana cambia la persistencia,
// solo se cambia el DAO y el resto del código no se entera.
class EventRepository {
  constructor(dao) {
    this.dao = dao;
  }

  getPublished() {
    return this.dao.find({ status: EVENT_STATUS.PUBLISHED });
  }
}

export const eventRepository = new EventRepository(new EventDAO());

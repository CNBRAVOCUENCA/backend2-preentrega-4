import { eventRepository } from '../repositories/event.repository.js';

export const listPublishedEvents = () => eventRepository.getPublished();

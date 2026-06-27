import { NoteRepositoryImpl } from '../../../data/repositories/NoteRepository';

const repository = new NoteRepositoryImpl();

export const GetNotesUseCase = async () => {
  return await repository.getNotes();
};

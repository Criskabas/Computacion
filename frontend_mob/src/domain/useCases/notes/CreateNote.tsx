import { NoteRepositoryImpl } from '../../../data/repositories/NoteRepository';

const repository = new NoteRepositoryImpl();

export const CreateNoteUseCase = async (description: string) => {
  return await repository.create(description);
};

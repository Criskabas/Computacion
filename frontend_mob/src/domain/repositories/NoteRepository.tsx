import { ResponseApiDelivery } from '../../data/sources/remote/models/ResponseApiDelivery';
import { Note } from '../entities/Note';

export interface NoteRepository {
  getNotes(): Promise<Note[]>;
  create(description: string): Promise<ResponseApiDelivery>;
}

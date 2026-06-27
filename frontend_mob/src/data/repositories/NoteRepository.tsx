import { AxiosError } from 'axios';
import { Note } from '../../domain/entities/Note';
import { NoteRepository } from '../../domain/repositories/NoteRepository';
import { ApiDelivery } from '../sources/remote/api/ApiDelivery';
import { ResponseApiDelivery } from '../sources/remote/models/ResponseApiDelivery';

export class NoteRepositoryImpl implements NoteRepository {
  async getNotes(): Promise<Note[]> {
    try {
      const response = await ApiDelivery.get<ResponseApiDelivery>('/notes');
      return Promise.resolve(response.data.data || []);
    }
    catch (error) {
      const e = error as AxiosError;
      console.log('Error Notas: ' + JSON.stringify(e.response?.data));
      return Promise.resolve([]);
    }
  }

  async create(description: string): Promise<ResponseApiDelivery> {
    try {
      const response = await ApiDelivery.post<ResponseApiDelivery>('/notes/create', { description });
      return Promise.resolve(response.data);
    }
    catch (error) {
      const e = error as AxiosError<ResponseApiDelivery>;
      console.log('Error Crear Nota: ' + JSON.stringify(e.response?.data));
      return Promise.resolve(e.response?.data || {
        success: false,
        message: 'Error al crear nota'
      });
    }
  }
}

import { useEffect, useState } from 'react';
import { Note } from '../../../domain/entities/Note';
import { CreateNoteUseCase } from '../../../domain/useCases/notes/CreateNote';
import { GetNotesUseCase } from '../../../domain/useCases/notes/GetNotes';

const AnotacionesViewModel = () => {
  const [note, setNote] = useState('');
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    getNotes();
  }, []);

  const getNotes = async () => {
    setLoading(true);
    const response = await GetNotesUseCase();
    setNotes(response);
    setLoading(false);
  };

  const saveNote = async () => {
    setErrorMessage('');
    setSuccessMessage('');

    if (note.trim() === '') {
      setErrorMessage('La nota es requerida');
      return;
    }

    setLoading(true);
    const response = await CreateNoteUseCase(note.trim());
    setLoading(false);

    if (!response.success) {
      setErrorMessage(response.message || 'Error al guardar nota');
      return;
    }

    setNote('');
    setSuccessMessage('Nota guardada correctamente');
    await getNotes();
  };

  return {
    note,
    notes,
    loading,
    errorMessage,
    successMessage,
    setNote,
    saveNote,
    getNotes
  };
};

export default AnotacionesViewModel;

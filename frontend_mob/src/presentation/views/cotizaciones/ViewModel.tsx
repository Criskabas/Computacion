import { useEffect, useState } from 'react';
import { Quotation } from '../../../domain/entities/Quotation';
import { CreateQuotationUseCase } from '../../../domain/useCases/quotations/CreateQuotation';
import { GetQuotationsUseCase } from '../../../domain/useCases/quotations/GetQuotations';

const CotizacionesViewModel = () => {
  const [quotations, setQuotations] = useState<Quotation[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [values, setValues] = useState({
    client: '',
    total: '',
    expiration_date: ''
  });

  useEffect(() => {
    getQuotations();
  }, []);

  const onChange = (property: string, value: string) => {
    setValues({
      ...values,
      [property]: value
    });
  };

  const getQuotations = async () => {
    setLoading(true);
    const response = await GetQuotationsUseCase();
    setQuotations(response);
    setLoading(false);
  };

  const isValidForm = () => {
    setErrorMessage('');

    if (values.client.trim() === '') {
      setErrorMessage('El cliente es requerido');
      return false;
    }

    if (values.total.trim() === '' || Number(values.total) <= 0) {
      setErrorMessage('El total debe ser mayor a cero');
      return false;
    }

    if (values.expiration_date.trim() === '') {
      setErrorMessage('La fecha de vencimiento es requerida');
      return false;
    }

    return true;
  };

  const createQuotation = async () => {
    setSuccessMessage('');

    if (!isValidForm()) {
      return;
    }

    setLoading(true);
    const response = await CreateQuotationUseCase({
      client: values.client.trim(),
      total: Number(values.total),
      expiration_date: values.expiration_date.trim()
    });
    setLoading(false);

    if (!response.success) {
      setErrorMessage(response.message || 'Error al crear cotizacion');
      return;
    }

    setValues({
      client: '',
      total: '',
      expiration_date: ''
    });
    setSuccessMessage('Cotizacion creada correctamente');
    await getQuotations();
  };

  return {
    ...values,
    quotations,
    loading,
    errorMessage,
    successMessage,
    onChange,
    createQuotation,
    getQuotations
  };
};

export default CotizacionesViewModel;

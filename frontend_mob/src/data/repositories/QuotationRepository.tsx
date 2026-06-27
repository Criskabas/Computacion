import { AxiosError } from 'axios';
import { Quotation } from '../../domain/entities/Quotation';
import { QuotationRepository } from '../../domain/repositories/QuotationRepository';
import { ApiDelivery } from '../sources/remote/api/ApiDelivery';
import { ResponseApiDelivery } from '../sources/remote/models/ResponseApiDelivery';

export class QuotationRepositoryImpl implements QuotationRepository {
  async getQuotations(): Promise<Quotation[]> {
    try {
      const response = await ApiDelivery.get<ResponseApiDelivery>('/quotations');
      return Promise.resolve(response.data.data || []);
    }
    catch (error) {
      const e = error as AxiosError;
      console.log('Error Cotizaciones: ' + JSON.stringify(e.response?.data));
      return Promise.resolve([]);
    }
  }

  async create(quotation: Quotation): Promise<ResponseApiDelivery> {
    try {
      const response = await ApiDelivery.post<ResponseApiDelivery>('/quotations/create', quotation);
      return Promise.resolve(response.data);
    }
    catch (error) {
      const e = error as AxiosError<ResponseApiDelivery>;
      console.log('Error Crear Cotizacion: ' + JSON.stringify(e.response?.data));
      return Promise.resolve(e.response?.data || {
        success: false,
        message: 'Error al crear cotizacion'
      });
    }
  }
}

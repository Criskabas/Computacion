import { ResponseApiDelivery } from '../../data/sources/remote/models/ResponseApiDelivery';
import { Quotation } from '../entities/Quotation';

export interface QuotationRepository {
  getQuotations(): Promise<Quotation[]>;
  create(quotation: Quotation): Promise<ResponseApiDelivery>;
}

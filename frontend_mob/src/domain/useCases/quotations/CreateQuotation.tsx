import { QuotationRepositoryImpl } from '../../../data/repositories/QuotationRepository';
import { Quotation } from '../../entities/Quotation';

const repository = new QuotationRepositoryImpl();

export const CreateQuotationUseCase = async (quotation: Quotation) => {
  return await repository.create(quotation);
};

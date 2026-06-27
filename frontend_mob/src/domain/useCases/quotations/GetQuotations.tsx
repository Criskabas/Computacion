import { QuotationRepositoryImpl } from '../../../data/repositories/QuotationRepository';

const repository = new QuotationRepositoryImpl();

export const GetQuotationsUseCase = async () => {
  return await repository.getQuotations();
};

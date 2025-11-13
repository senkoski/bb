import type { AuthenticatedUser, CompanyFilter } from './index';

declare global {
  namespace Express {
    interface Request {
      user?: AuthenticatedUser;
      companyFilter?: CompanyFilter;
    }
  }
}

export {};
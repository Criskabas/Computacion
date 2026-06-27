export interface User {
  id?: number;
  name: string;
  lastname: string;
  phone: string;
  email: string;
  sellerId?: string;
  password?: string;
  confirmPassword?: string;
  image?: string;
  role?: string;
  session_token?: string;
}

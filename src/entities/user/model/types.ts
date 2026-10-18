export interface User {
  id: number;
  firstName: string;
  lastName: string;
  age: number;
  gender: string;
  email: string;
  phone: string;
  username: string;
  password?: string;
  image?: string;
  address?: {
    address: string;
    city: string;
    state: string;
    postalCode: string;
  };
}
export type CreateUserDto = Omit<User, "id" | "image" | "address">;
export type UpdateUserDto = Partial<CreateUserDto>;
export interface UsersResponse {
  users: User[];
  total: number;
  skip: number;
  limit: number;
}

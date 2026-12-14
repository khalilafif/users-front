export interface User {
  id?: number;
  firstName: string;
  lastName: string;
  email: string;
}

export interface UsersResponse {
  users: User[];
  total: number;
  skip: number;
  limit: number;
}

export interface CreateUserDto {
  firstName: string;
  lastName: string;
  email: string;
}

export type UpdateUserDto = Partial<CreateUserDto>;

export type UserFormData = Omit<User, "id">;

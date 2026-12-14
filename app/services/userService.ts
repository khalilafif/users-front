import { User, CreateUserDto, UpdateUserDto, UsersResponse } from "@/types/user";
const API_URL = `${process.env.NEXT_PUBLIC_DOMAIN_URL}/api/users`;

// GET: Retrieve users
export async function getUsers(): Promise<User[]> {
  const response = await fetch(API_URL);
  if (!response.ok) {
    throw new Error("Failed to fetch users");
  }
  return response.json();
}

// GET: Retrieve user
export async function getUser(id: string): Promise<User> {
  const response = await fetch(`${API_URL}/${id}`);
  if (!response.ok) {
    throw new Error("Failed to fetch user");
  }
  return response.json();
}

// POST: Create user
export async function createUser(
  user: CreateUserDto
): Promise<User> {
  console.log('Creating user:dddddd', user);
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(user),
  });

  if (!response.ok) {
    throw new Error("Failed to create user");
  }

  return response.json();
}

// PATCH: Update user
export async function updateUser(
  id: number,
  user: UpdateUserDto
): Promise<User> {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(user),
  });

  if (!response.ok) {
    throw new Error("Failed to update user");
  }

  return response.json();
}

// DELETE: Delete user
export async function deleteUser(id: number): Promise<void> {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Failed to delete user");
  }
}

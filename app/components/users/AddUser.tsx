"use client";

import { useTransition } from "react";
import { createUser } from "@/services/userService";
import { CreateUserDto } from "@/types/user";
import UserForm from "@/components/users/UserForm"; 

export function AddUser({ onClose }: { onClose: () => void }) {

  // Add user
    async function handleAdd(user: CreateUserDto) {
      const newUser = await createUser(user);
      console.log("User added:", user);
      onClose(); // Redirect to the home page after adding the user
    }
  
  return (
    <UserForm onSubmit={handleAdd} />
  );
}
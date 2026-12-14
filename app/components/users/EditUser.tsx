'use client'
import { User, UpdateUserDto } from "@/types/user";
import { useEffect, useState } from "react";
import { getUser, updateUser } from "@/services/userService";
import  UserForm  from "./UserForm";
import { redirect } from 'next/navigation'
interface Props {
  id: number | string;
}

export default function EditUser({
  id
}: Props) {
  const [user, setUser] = useState<User>({
      firstName:  "",
      lastName: "",
      email: "",
    });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
  
    // Retrieve user
      useEffect(() => {
        async function loadUsers() {
          try {
            console.log("Fetching user...");
            const editedUser = await getUser(id as string);
            if (editedUser) {
              setUser(prevUser => ({ ...prevUser, ...editedUser }));
            }
          } catch(error) {
            console.error("Error fetching users:", error);
            setError("Unable to load users");
          } finally {
            console.log('tetetetetet',user)
            setLoading(false);
          }
        }
    
        loadUsers();
      }, [id]);

      useEffect(() => {
    console.log("User updated:", user);
}, [user]);
  
    // Update user
    async function handleUpdate(user: UpdateUserDto) {
          const updatedUser = await updateUser(id as number, user);
          console.log("User updated:", updatedUser);
          redirect('/'); // Call the onClose function to redirect to the home page after updating the user
        }
  
    if (!user) {
      return <p>User not found</p>;
    }
  
    return (
        <UserForm user={user} onSubmit={handleUpdate} />
    );
  }

"use client";

import { useEffect, useState } from "react";
import { User, CreateUserDto, UpdateUserDto } from "@/types/user";

import {
  getUsers,
  updateUser,
  deleteUser,
} from "@/services/userService";

import UserRow from "./UserRow";
import DeleteUser from "./DeleteUser";

export default function UserTable() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleteId, setDeleteId] = useState(null as number | null);
  const [showDeleteModal, setShowDeleteModal] = useState(true);
  const [error, setError] = useState("");

  // Retrieve users
  useEffect(() => {
    async function loadUsers() {
      try {
        console.log("Fetching users...");
        const data = await getUsers();
        console.log("Fetched users:", data);
        setUsers(data);
      } catch(error) {
        console.error("Error fetching users:", error);
        setError("Unable to load users");
      } finally {
        setLoading(false);
      }
    }

    loadUsers();
  }, []);

  // Update user
  async function handleUpdate(id: number, data: UpdateUserDto) {
    const updatedUser = await updateUser(id, data);

    setUsers((prev) =>
      prev.map((user) =>
        user.id === id ? updatedUser : user
      )
    );
  }

  async function confirmDelete() {
    console.log("Deleting user with ID:", deleteId);
    if (deleteId === null) return;
    await deleteUser(deleteId);

    setUsers((prev) =>
      prev.filter((user) => user.id !== deleteId)
    );
    setDeleteId(null);
  }

  // Delete user
  async function handleDelete(id: number) {
    console.log("Preparing to delete user with ID:", id);
    setDeleteId(id);
    setShowDeleteModal(!showDeleteModal);
  }

  if (loading) return <p>Loading users...</p>;

  if (error) return <p>{error}</p>;

  return (
    <div>
      <table className="w-full border-collapse border">
        <thead>
          <tr className="bg-gray-100">
            <th className="p-3 border">ID</th>
            <th className="p-3 border">First Name</th>
            <th className="p-3 border">Last Name</th>
            <th className="p-3 border">Email</th>
            <th className="p-3 border">Actions</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => (
            <UserRow
              key={user.id}
              user={user}
              onDelete={handleDelete}
            />
          ))}
        </tbody>
      </table>
      <DeleteUser isOpen={showDeleteModal} onDelete={confirmDelete} onClose={() => setDeleteId(null)} />
    </div>
  );
}
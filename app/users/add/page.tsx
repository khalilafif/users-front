'use client'

import { redirect } from 'next/navigation'
import { AddUser } from "@/components/users/AddUser";

export default function AddUserPage() {

  const handleClose = () => {
    redirect('/');
  };

  return (
    <main className="p-8">
      <div className="w-full max-w-md">
        <h1 className="text-3xl font-bold underline">Add User</h1>
        <a 
            href={`/`} className="text-blue-500 hover:underline mr-2">
            Home
        </a>
          <AddUser onClose={handleClose} />
      </div>
    </main>
  );
}
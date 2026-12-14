import UserTable from "@/components/users/UserTable";
import { cacheLife } from 'next/cache'
import { Suspense } from "react";

export default async function Home() {
  'use cache'
  cacheLife('hours')
  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold underline">
        User Management
      </h1>
      <a 
        href={`/users/add`} className="text-blue-500 hover:underline mr-2">
        Add new user
      </a>
      <Suspense fallback={<div>Loading user...</div>}>
        <UserTable/>
      </Suspense>
    </main>
  );
}

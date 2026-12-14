import EditUser from "@/components/users/EditUser";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function EditUserPage({params}: PageProps)
{
  const { id } = await params;

  return (
    <main className="p-8">
      <div className="w-full max-w-md">
        <h1 className="text-3xl font-bold underline">Edit User</h1>
        <a 
            href={`/`} className="text-blue-500 hover:underline mr-2">
            Home
        </a>
        <EditUser id={id}/>
      </div>
    </main>
  );
}
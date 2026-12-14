import { Suspense } from "react";
import EditUserPage from "./EditUserPage";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function Page({ params }: PageProps) {
  return (
    <Suspense fallback={<div>Loading user...</div>}>
      <EditUserPage params={params} />
    </Suspense>
  );
}
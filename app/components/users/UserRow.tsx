import { User, UpdateUserDto } from "@/types/user";
import EditUser from "./EditUser";

interface Props {
  user: User;
  onDelete: (id: number) => Promise<void>;
}

export default function UserRow({
  user,
  onDelete,
}: Props) {
    return (
      <tr>
        <td className="p-3 border">{user.id}</td>
        <td className="p-3 border">{user.firstName}</td>
        <td className="p-3 border">{user.lastName}</td>
        <td className="p-3 border">{user.email}</td>

        <td className="p-3 border">
          <a href={`/users/edit/${user.id}`} className="text-blue-500 hover:underline mr-2">
            Edit
          </a>
          <button
            onClick={() => onDelete(user.id as number)}
            className="text-red-500 hover:underline"
          >
            Delete
          </button>
        </td>
      </tr>
    );
}

import { useEffect, useState } from "react";
import { getUsers } from "../services/userApi";
import type { UserInterface } from "../components/UserInterface";
import UserDetailsModal from "./UserDetailsModal";

const User = () => {
    const [users, setUsers] = useState<UserInterface[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [selectedUser, setSelectedUser] = useState<any>(null)

    useEffect(() => {
        getUsers()
            .then(setUsers)
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));
    }, []);

    if (loading) return <p>Loading...</p>;
    if (error) return <p>Error: {error}</p>;

    return (
        <div className="mx-4 mt-4 rounded-xl bg-slate-100 p-6 shadow-sm">
            <h1 className="mb-4 text-center text-xl font-semibold text-slate-800">
                User List
            </h1>

            {/* Header */}
            <div className="mb-2 grid grid-cols-6 gap-4 rounded-lg bg-slate-200 px-4 py-2 text-sm font-semibold text-slate-700">
                <span className="col-span-2">Name</span>
                <span className="col-span-3">Email</span>
                <span className="col-span-1 text-center">Action</span>
            </div>

            {/* Rows */}
            <ul className="space-y-2">
                {users.map((user) => (
                    <li
                        key={user.id}
                        className="grid grid-cols-6 items-center gap-4 rounded-lg bg-white px-4 py-3 shadow-sm transition hover:bg-slate-50"
                    >
                        <span className="col-span-2 font-medium text-slate-900">
                            {user.name}
                        </span>

                        <span className="col-span-3 text-sm text-slate-600 truncate">
                            {user.email}
                        </span>

                        <button onClick={() => setSelectedUser(user)} className="col-span-1 rounded-md bg-blue-600 px-3 py-1 text-sm text-white hover:bg-blue-700">
                            View
                        </button>
                    </li>
                ))}
            </ul>
            {selectedUser && (
                <UserDetailsModal
                    user={selectedUser}
                    onClose={() => setSelectedUser(null)}
                />
            )}
        </div>

    );
};

export default User;

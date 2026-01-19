import type { UserInterface } from "./UserInterface"

type UserDetailsModalProps = {
    user: UserInterface
    onClose: () => void
}

const UserDetailsModal: React.FC<UserDetailsModalProps> = ({ user, onClose }) => {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
            <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-lg">
                <h2 className="mb-4 text-xl font-semibold">User Details</h2>

                <div className="space-y-2 text-sm">
                    <p><strong>Name:</strong> {user.name}</p>
                    <p><strong>Email:</strong> {user.email}</p>
                </div>

                <div className="mb-6 rounded-lg bg-slate-50 p-4">
                    <h3 className="mb-2 text-sm font-semibold text-slate-700">
                        Address
                    </h3>

                    <p className="text-sm text-slate-600">
                        {user?.address?.suite}, {user?.address?.street}
                    </p>
                    <p className="text-sm text-slate-600">
                        {user?.address?.city} – {user?.address?.zipcode}
                    </p>
                </div>

                <div className="rounded-lg bg-slate-50 p-4">
                    <h3 className="mb-2 text-sm font-semibold text-slate-700">
                        Company
                    </h3>

                    <p className="text-sm text-slate-600">
                        {user?.company?.name}
                    </p>
                    <p className="text-xs italic text-slate-500">
                        “{user?.company?.catchPhrase}”
                    </p>
                </div>

                <div className="mt-6 text-right">
                    <button
                        onClick={onClose}
                        className="rounded-md bg-red-500 px-4 py-2 text-white hover:bg-red-600"
                    >
                        Close
                    </button>
                </div>
            </div>
        </div>
    )
}

export default UserDetailsModal

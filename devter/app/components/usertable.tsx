"use client"

export default function UserTable({ users, deleteUser }: { users: any[], deleteUser: (id: number) => void }) {

    return (

        <table className="table-auto border w-full">

            <thead>

                <tr className="bg-gray-200">
                    <th>ID</th>
                    <th>Nombre</th>
                    <th>Email</th>
                    <th>Acciones</th>
                </tr>

            </thead>

            <tbody>

                {users.map((user: any) => (

                    <tr key={user.id}>

                        <td>{user.id}</td>
                        <td>{user.name}</td>
                        <td>{user.email}</td>

                        <td>

                            <button
                                className="bg-red-500 text-white px-2 py-1"
                                onClick={() => deleteUser(user.id)}
                            >
                                Eliminar
                            </button>

                        </td>

                    </tr>

                ))}

            </tbody>

        </table>

    )
}
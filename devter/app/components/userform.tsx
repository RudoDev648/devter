"use client"

import { useState } from "react"
import { API } from "../services/api"

export default function UserForm({ reload }: { reload: () => void }) {

    const [name, setName] = useState("")
    const [email, setEmail] = useState("")

    const createUser = async () => {

        await fetch(`${API}/users`, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({ name, email })

        })

        reload()

    }

    return (

        <div className="mb-4">

            <input
                className="border p-2"
                placeholder="Nombre"
                onChange={(e) => setName(e.target.value)}
            />

            <input
                className="border p-2 ml-2"
                placeholder="Email"
                onChange={(e) => setEmail(e.target.value)}
            />

            <button
                className="bg-blue-500 text-white p-2 ml-2"
                onClick={createUser}
            >

                Crear

            </button>

        </div>

    )

}
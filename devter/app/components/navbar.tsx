import Link from "next/link"

export default function Navbar() {

    return (

        <nav className="bg-black text-white p-4">

            <Link href="/">Inicio</Link>

            <Link href="/dashboard" className="ml-4">
                Dashboard
            </Link>

            <Link href="/users" className="ml-4">
                Usuarios
            </Link>

        </nav>

    )

}
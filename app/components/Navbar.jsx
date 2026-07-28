import Link from "next/link";

export default function Navbar() {
    return(
    <nav className="border flex justify-center gap-8 py-4 bg-pink-100">
        <Link href="/">Home</Link>
        <Link href="/about">About Us</Link>
        <Link href="/footer">Login Siswa</Link>
    </nav>
)
}

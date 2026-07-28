import Link from "next/link";

export default function Navbar() {
    return(
    <nav className="border flex justify-center gap-8 py-4 bg-pink-100">
        <Link href="/about">About</Link>
        <a href="#">Services</a>
        <a href="#">Contact</a>
        <a href="#">Login</a>
    </nav>
)
}
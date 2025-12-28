import Link from "next/link"

export default function Header() {
    return <header className="bg-sports-primary text-white shadow-lg sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
            <Link href="/"><h1 className="text-3xl font-heading font-bold italic tracking-wider">SPORTSZONE</h1></Link>
            <nav className="space-x-6 font-semibold">
                <Link href="/" className="hover:text-sports-accent transition-colors">HOME</Link>
                <Link href="/about" className="hover:text-sports-accent transition-colors">ABOUT</Link>
                <Link href="/contact" className="hover:text-sports-accent transition-colors">CONTACT</Link>
            </nav>
        </div>
    </header>
}
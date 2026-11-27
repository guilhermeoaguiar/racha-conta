import Link from "next/link";

export function Header() {
  return (
    <header className="border-b">
      <nav className="mx-auto flex max-w-2xl items-center justify-between p-4">
        <Link href="/" className="text-lg font-bold">
          🍻 Racha Conta
        </Link>
        <Link href="/como-funciona" className="text-sm hover:underline">
          Como funciona
        </Link>
      </nav>
    </header>
  );
}
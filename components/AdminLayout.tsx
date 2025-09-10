
import Link from 'next/link';

export default function AdminLayout({ children }: any) {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="sticky top-0 z-10 border-b bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-pink-600 text-white font-bold">Q</span>
            <Link href="/admin" className="font-semibold">Quiz Time Admin</Link>
          </div>
          <nav className="text-sm">
            <Link href="/admin/quizzes" className="rounded-lg px-3 py-1 hover:bg-gray-100">Quizzes</Link>
            <a href="/admin/logout" className="ml-2 rounded-lg px-3 py-1 hover:bg-gray-100">Logout</a>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-6">{children}</main>
    </div>
  );
}

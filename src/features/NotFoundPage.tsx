import { Link } from 'react-router-dom';
import { APP_ROUTES } from '@/config/routes';

export function NotFoundPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-zinc-100 px-4 text-zinc-900">
      <section className="w-full max-w-md rounded-lg border border-zinc-200 bg-white p-8 text-center shadow-sm">
        <p className="text-sm font-medium text-emerald-700">404</p>
        <h1 className="mt-2 text-2xl font-semibold tracking-normal">Không tìm thấy trang</h1>
        <p className="mt-3 text-sm text-zinc-500">Đường dẫn này chưa được khai báo trong router.</p>
        <Link
          className="mt-6 inline-flex h-10 items-center justify-center rounded-md bg-zinc-950 px-4 text-sm font-semibold text-white transition hover:bg-zinc-800"
          to={APP_ROUTES.dashboard}
        >
          Về dashboard
        </Link>
      </section>
    </main>
  );
}

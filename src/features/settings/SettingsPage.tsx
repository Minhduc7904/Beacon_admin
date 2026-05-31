import { env } from '@/config/env';

export function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-medium text-emerald-700">Cấu hình</p>
        <h1 className="mt-1 text-2xl font-semibold tracking-normal text-zinc-950">Thiết lập hệ thống</h1>
      </div>

      <section className="grid gap-4 lg:grid-cols-2">
        <form className="rounded-lg border border-zinc-200 bg-white p-5 shadow-sm">
          <h2 className="text-lg font-semibold tracking-normal text-zinc-950">Thông tin ứng dụng</h2>
          <div className="mt-5 space-y-4">
            <label className="block space-y-2">
              <span className="text-sm font-medium text-zinc-700">Tên ứng dụng</span>
              <input
                className="h-10 w-full rounded-md border border-zinc-300 px-3 text-sm outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                defaultValue={env.appName}
              />
            </label>
            <label className="block space-y-2">
              <span className="text-sm font-medium text-zinc-700">Backend API</span>
              <input
                className="h-10 w-full rounded-md border border-zinc-300 px-3 text-sm outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                defaultValue={env.apiBaseUrl}
              />
            </label>
          </div>
          <button
            className="mt-5 rounded-md bg-zinc-950 px-4 py-2 text-sm font-semibold text-white transition hover:bg-zinc-800"
            type="button"
          >
            Lưu cấu hình
          </button>
        </form>

        <div className="rounded-lg border border-zinc-200 bg-white p-5 shadow-sm">
          <h2 className="text-lg font-semibold tracking-normal text-zinc-950">Biến môi trường</h2>
          <dl className="mt-5 space-y-4 text-sm">
            <div>
              <dt className="font-medium text-zinc-700">VITE_APP_NAME</dt>
              <dd className="mt-1 rounded-md bg-zinc-100 px-3 py-2 text-zinc-700">{env.appName}</dd>
            </div>
            <div>
              <dt className="font-medium text-zinc-700">VITE_API_BASE_URL</dt>
              <dd className="mt-1 rounded-md bg-zinc-100 px-3 py-2 text-zinc-700">{env.apiBaseUrl}</dd>
            </div>
            <div>
              <dt className="font-medium text-zinc-700">VITE_API_TIMEOUT_MS</dt>
              <dd className="mt-1 rounded-md bg-zinc-100 px-3 py-2 text-zinc-700">{env.apiTimeoutMs}</dd>
            </div>
          </dl>
        </div>
      </section>
    </div>
  );
}

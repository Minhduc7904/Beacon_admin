import { LockKeyhole, ServerCog } from 'lucide-react';

export function SuperAdminApiHeader() {
  return (
    <section className="rounded-lg border border-stone-200 bg-white p-5 shadow-[0_18px_70px_rgba(28,25,23,0.04)]">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <p className="text-sm font-medium text-stone-500">Super admin</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-normal text-stone-950">API console</h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-stone-500">
            Màn hình gọi các API vận hành cấp hệ thống. Giao diện mô phỏng Swagger để xem endpoint, auth, request và
            response ngay trên cùng một khối.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:w-[420px]">
          <div className="rounded-lg border border-stone-200 bg-stone-50 p-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-stone-950">
              <ServerCog size={17} />
              Scope
            </div>
            <p className="mt-2 text-sm leading-6 text-stone-500">Maintenance API cho dữ liệu quyền hệ thống.</p>
          </div>
          <div className="rounded-lg border border-amber-200 bg-amber-50 p-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-amber-950">
              <LockKeyhole size={17} />
              Auth
            </div>
            <p className="mt-2 text-sm leading-6 text-amber-800">Chỉ token SuperAdmin được phép thực thi.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

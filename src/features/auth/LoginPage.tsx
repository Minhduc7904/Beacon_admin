import type { FormEvent } from 'react';
import { ArrowRight, BadgeCheck, LockKeyhole, ShieldCheck, UserRound } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { env } from '@/config/env';
import { APP_ROUTES } from '@/config/routes';
import { loginAdmin } from '@/features/auth/store/authSlice';
import { Button } from '@/shared/components/Button';
import { FormInput } from '@/shared/components/FormInput';
import { useAppDispatch, useAppSelector } from '@/store/hooks';

export function LoginPage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const authStatus = useAppSelector((state) => state.auth.status);
  const authError = useAppSelector((state) => state.auth.error);
  const isSubmitting = authStatus === 'loading';

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const username = String(formData.get('username') ?? '');
    const password = String(formData.get('password') ?? '');

    const resultAction = await dispatch(loginAdmin({ username, password }));

    if (loginAdmin.fulfilled.match(resultAction)) {
      navigate(APP_ROUTES.dashboard);
    }
  };

  return (
    <main className="min-h-dvh overflow-hidden bg-[#f7f6f3] text-stone-950">
      <div className="grid min-h-dvh lg:grid-cols-[minmax(0,1fr)_520px]">
        <section className="relative hidden border-r border-stone-200 px-10 py-10 lg:flex lg:flex-col">
          <div className="absolute inset-0 opacity-[0.045] [background-image:linear-gradient(#111_1px,transparent_1px),linear-gradient(90deg,#111_1px,transparent_1px)] [background-size:42px_42px]" />
          <div className="relative flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-stone-200 bg-white">
              <ShieldCheck size={20} />
            </div>
            <div>
              <p className="text-sm font-semibold">{env.appName}</p>
              <p className="text-xs text-stone-500">Admin console</p>
            </div>
          </div>

          <div className="relative mt-auto max-w-3xl pb-12">
            <div className="mb-8 inline-flex items-center gap-2 rounded-md border border-stone-200 bg-white/75 px-3 py-2 text-xs font-medium text-stone-600">
              <BadgeCheck size={15} />
              Quyền truy cập nội bộ
            </div>
            <h1 className="max-w-2xl text-6xl font-semibold leading-[0.95] tracking-normal text-stone-950 xl:text-7xl">
              Kiểm soát vận hành từ một màn hình rõ ràng.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-stone-600">
              Đăng nhập để quản lý tài khoản, quyền truy cập và dữ liệu hệ thống Beacon.
            </p>
          </div>

          <div className="relative grid grid-cols-3 gap-3">
            {[
              ['RBAC', 'Quyền admin'],
              ['2 token', 'Tự làm mới phiên'],
              ['Audit', 'Log API đầy đủ'],
            ].map(([value, label]) => (
              <div className="rounded-lg border border-stone-200 bg-white/80 p-4" key={value}>
                <p className="text-xl font-semibold tabular-nums">{value}</p>
                <p className="mt-1 text-xs text-stone-500">{label}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="flex min-h-dvh items-center justify-center px-5 py-10 sm:px-8">
          <div className="w-full max-w-[420px]">
            <div className="mb-10 lg:hidden">
              <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-lg border border-stone-200 bg-white">
                <ShieldCheck size={22} />
              </div>
              <p className="text-sm font-medium text-stone-500">Admin console</p>
              <h1 className="mt-2 text-4xl font-semibold leading-tight tracking-normal">{env.appName}</h1>
            </div>

            <div className="rounded-lg border border-stone-200 bg-white p-6 shadow-[0_20px_80px_rgba(28,25,23,0.06)] sm:p-8">
              <div className="mb-8">
                <p className="text-sm font-medium text-stone-500">Chào mừng quay lại</p>
                <h2 className="mt-2 text-3xl font-semibold tracking-normal text-stone-950">Đăng nhập</h2>
                <p className="mt-3 text-sm leading-6 text-stone-500">
                  Dùng tài khoản admin được cấp để tiếp tục.
                </p>
              </div>

              <form className="space-y-5" onSubmit={handleSubmit}>
                <FormInput
                  autoComplete="username"
                  disabled={isSubmitting}
                  label="Tên đăng nhập"
                  leftIcon={<UserRound size={18} />}
                  name="username"
                  placeholder="Nhập username"
                  required
                  type="text"
                />

                <FormInput
                  autoComplete="current-password"
                  disabled={isSubmitting}
                  label="Mật khẩu"
                  leftIcon={<LockKeyhole size={18} />}
                  name="password"
                  placeholder="Nhập mật khẩu"
                  required
                  type="password"
                />

                {authError ? (
                  <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm leading-6 text-red-700">
                    {authError.message}
                  </div>
                ) : null}

                <Button
                  fullWidth
                  isLoading={isSubmitting}
                  loadingLabel="Đang đăng nhập"
                  rightIcon={<ArrowRight size={18} />}
                  type="submit"
                >
                  Đăng nhập
                </Button>
              </form>
            </div>

            <p className="mt-6 text-center text-xs leading-5 text-stone-500">
              Truy cập hệ thống đồng nghĩa với việc phiên làm việc sẽ được ghi nhận để kiểm toán.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}

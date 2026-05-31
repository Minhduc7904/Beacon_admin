import { useState } from 'react';
import { Plus, Search } from 'lucide-react';
import { Dropdown } from '@/shared/components/Dropdown';

const users = [
  { id: 'U-1001', name: 'Nguyen Van An', email: 'an@beacon.local', role: 'Admin', status: 'Active' },
  { id: 'U-1002', name: 'Tran Minh Chau', email: 'chau@beacon.local', role: 'Staff', status: 'Active' },
  { id: 'U-1003', name: 'Le Hoang Nam', email: 'nam@beacon.local', role: 'Reviewer', status: 'Pending' },
];

export function UsersPage() {
  const [roleFilter, setRoleFilter] = useState('');

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <p className="text-sm font-medium text-emerald-700">Feature</p>
          <h1 className="mt-1 text-2xl font-semibold tracking-normal text-zinc-950">Quản lý người dùng</h1>
        </div>
        <button className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-zinc-950 px-4 text-sm font-semibold text-white transition hover:bg-zinc-800">
          <Plus size={18} />
          Thêm người dùng
        </button>
      </div>

      <section className="rounded-lg border border-zinc-200 bg-white shadow-sm">
        <div className="flex flex-col gap-3 border-b border-zinc-200 p-4 md:flex-row md:items-end md:justify-between">
          <div className="relative w-full md:max-w-sm">
            <label className="sr-only" htmlFor="user-search">
              Tìm kiếm người dùng
            </label>
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" size={18} />
            <input
              className="h-10 w-full rounded-md border border-zinc-300 pl-10 pr-3 text-sm outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
              id="user-search"
              placeholder="Tìm theo tên hoặc email"
              type="search"
            />
          </div>
          <Dropdown
            className="w-full md:w-44"
            items={[
              { id: '', label: 'Tất cả vai trò' },
              { id: 'Admin', label: 'Admin' },
              { id: 'Staff', label: 'Staff' },
              { id: 'Reviewer', label: 'Reviewer' },
            ]}
            label="Vai trò"
            onSelect={setRoleFilter}
            selectedId={roleFilter}
          />
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-zinc-200 text-left text-sm">
            <thead className="bg-zinc-50 text-xs uppercase text-zinc-500">
              <tr>
                <th className="px-4 py-3 font-semibold">Mã</th>
                <th className="px-4 py-3 font-semibold">Tên</th>
                <th className="px-4 py-3 font-semibold">Email</th>
                <th className="px-4 py-3 font-semibold">Vai trò</th>
                <th className="px-4 py-3 font-semibold">Trạng thái</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100">
              {users.map((user) => (
                <tr className="transition hover:bg-zinc-50" key={user.id}>
                  <td className="px-4 py-4 font-medium text-zinc-900">{user.id}</td>
                  <td className="px-4 py-4 text-zinc-700">{user.name}</td>
                  <td className="px-4 py-4 text-zinc-700">{user.email}</td>
                  <td className="px-4 py-4 text-zinc-700">{user.role}</td>
                  <td className="px-4 py-4">
                    <span className="rounded-md bg-emerald-50 px-2 py-1 text-xs font-semibold text-emerald-700">
                      {user.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

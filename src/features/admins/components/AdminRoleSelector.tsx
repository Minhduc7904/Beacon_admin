import { ShieldCheck } from 'lucide-react';
import { useAdminRoleOptions } from '@/features/admins/hooks/useAdminRoleOptions';

type AdminRoleSelectorProps = {
  disabled?: boolean;
  onChange: (roleIds: string[]) => void;
  selectedRoleIds: string[];
};

export function AdminRoleSelector({ disabled = false, onChange, selectedRoleIds }: AdminRoleSelectorProps) {
  const { isLoading, roles } = useAdminRoleOptions();

  const toggleRole = (roleId: string) => {
    if (selectedRoleIds.includes(roleId)) {
      onChange(selectedRoleIds.filter((selectedRoleId) => selectedRoleId !== roleId));
      return;
    }

    onChange([...selectedRoleIds, roleId]);
  };

  return (
    <section className="rounded-lg border border-stone-200 bg-stone-50/70 p-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-stone-950">Role của admin</p>
          <p className="mt-1 text-sm text-stone-500">Chọn role đang hoạt động để gắn vào tài khoản admin.</p>
        </div>
        <span className="font-mono text-xs font-semibold tabular-nums text-stone-500">
          {selectedRoleIds.length} role
        </span>
      </div>

      <div className="mt-4 max-h-72 overflow-y-auto rounded-lg border border-stone-200 bg-white">
        {isLoading ? (
          <div className="divide-y divide-stone-100">
            {Array.from({ length: 4 }).map((_, index) => (
              <div className="h-14 animate-pulse bg-stone-50" key={index} />
            ))}
          </div>
        ) : roles.length ? (
          <div className="divide-y divide-stone-100">
            {roles.map((role) => {
              const isSelected = selectedRoleIds.includes(role.id);

              return (
                <label
                  className={[
                    'flex cursor-pointer items-center justify-between gap-4 p-3 transition hover:bg-stone-50',
                    disabled ? 'cursor-not-allowed opacity-60' : '',
                  ].join(' ')}
                  key={role.id}
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-stone-100 text-stone-600">
                      <ShieldCheck size={17} />
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-semibold text-stone-950">{role.name}</span>
                      <span className="mt-1 block truncate text-xs text-stone-500">
                        {role.description ?? 'Chưa có mô tả'}
                      </span>
                    </span>
                  </span>
                  <input
                    checked={isSelected}
                    className="h-4 w-4 rounded border-stone-300 text-stone-950 focus:ring-stone-300"
                    disabled={disabled}
                    onChange={() => toggleRole(role.id)}
                    type="checkbox"
                  />
                </label>
              );
            })}
          </div>
        ) : (
          <div className="p-4 text-sm text-stone-500">Chưa có role hoạt động để gắn.</div>
        )}
      </div>
    </section>
  );
}

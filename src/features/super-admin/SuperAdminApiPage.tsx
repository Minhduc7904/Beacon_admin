import { SuperAdminApiHeader } from '@/features/super-admin/components/SuperAdminApiHeader';
import { UpsertPermissionsApiOperation } from '@/features/super-admin/components/UpsertPermissionsApiOperation';

export function SuperAdminApiPage() {
  return (
    <div className="space-y-6">
      <SuperAdminApiHeader />

      <section className="space-y-3">
        <div>
          <p className="text-sm font-medium text-stone-500">Endpoints</p>
          <h2 className="mt-1 text-xl font-semibold text-stone-950">Permission maintenance</h2>
        </div>
        <UpsertPermissionsApiOperation />
      </section>
    </div>
  );
}

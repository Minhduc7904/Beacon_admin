import { Database, Play, RotateCcw } from 'lucide-react';
import { ApiCodeBlock } from '@/features/super-admin/components/ApiCodeBlock';
import { ApiInfoRow } from '@/features/super-admin/components/ApiInfoRow';
import { ApiMethodBadge } from '@/features/super-admin/components/ApiMethodBadge';
import { ApiResponsePanel } from '@/features/super-admin/components/ApiResponsePanel';
import { useUpsertPermissionsApi } from '@/features/super-admin/hooks/useUpsertPermissionsApi';
import { Button } from '@/shared/components/Button';

const DOCUMENTED_ENDPOINT = '/api/v1/admin/super-admin/permissions/upsert';

const SUCCESS_SCHEMA = `{
  "success": true,
  "message": "Success",
  "code": null,
  "data": {
    "total": 11,
    "created": 11,
    "updated": 0,
    "unchanged": 0,
    "permissions": [
      {
        "id": "guid",
        "name": "string",
        "description": "string",
        "group": "string"
      }
    ]
  },
  "errors": null
}`;

export function UpsertPermissionsApiOperation() {
  const { error, execute, isLoading, reset, result, status } = useUpsertPermissionsApi();

  return (
    <article className="overflow-hidden rounded-lg border border-stone-200 bg-white">
      <div className="border-b border-stone-200 bg-emerald-50/60 px-4 py-3">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex min-w-0 items-center gap-3">
            <ApiMethodBadge method="POST" />
            <div className="min-w-0">
              <p className="truncate font-mono text-sm font-semibold text-stone-950">{DOCUMENTED_ENDPOINT}</p>
              <p className="mt-1 text-sm text-stone-600">Upsert permission constants vào database</p>
            </div>
          </div>
          <span className="inline-flex w-fit items-center rounded-md border border-amber-200 bg-amber-50 px-2 py-1 text-xs font-semibold text-amber-800">
            SuperAdmin only
          </span>
        </div>
      </div>

      <div className="grid gap-0 lg:grid-cols-[minmax(0,1fr)_360px]">
        <div className="p-5">
          <div className="flex items-start gap-3">
            <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-stone-100 text-stone-600">
              <Database size={18} />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-stone-950">Upsert toàn bộ permission</h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-stone-500">
                API đọc danh sách quyền từ file constants, tạo mới permission chưa tồn tại theo name và cập nhật
                description, group cho permission đã có. API không xóa permission ngoài file constants.
              </p>
            </div>
          </div>

          <dl className="mt-5 rounded-lg border border-stone-200 px-4">
            <ApiInfoRow
              label="Authorization"
              value={<code className="font-mono text-sm text-stone-950">Bearer {'{superAdminAccessToken}'}</code>}
            />
            <ApiInfoRow label="Request body" value={<span>Không có body</span>} />
            <ApiInfoRow
              label="Source"
              value={
                <code className="break-words font-mono text-sm text-stone-950">
                  Beacon.Shared/Constants/PermissionCodes.cs
                </code>
              }
            />
            <ApiInfoRow
              label="Error codes"
              value={
                <div className="flex flex-wrap gap-2">
                  <CodeBadge>UNAUTHORIZED</CodeBadge>
                  <CodeBadge>FORBIDDEN</CodeBadge>
                </div>
              }
            />
          </dl>

          <div className="mt-5">
            <p className="mb-2 text-sm font-semibold text-stone-950">Response schema</p>
            <ApiCodeBlock maxHeightClassName="max-h-72">{SUCCESS_SCHEMA}</ApiCodeBlock>
          </div>
        </div>

        <aside className="border-t border-stone-200 bg-stone-50/70 p-5 lg:border-l lg:border-t-0">
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <Button
              disabled={isLoading}
              fullWidth
              isLoading={isLoading}
              leftIcon={<Play size={17} />}
              loadingLabel="Đang gọi API"
              onClick={() => void execute()}
            >
              Execute
            </Button>
            <Button disabled={isLoading && !result} fullWidth leftIcon={<RotateCcw size={17} />} onClick={reset} variant="secondary">
              Reset response
            </Button>
          </div>

          <div className="mt-5">
            <p className="mb-2 text-sm font-semibold text-stone-950">Response</p>
            <ApiResponsePanel error={error} isLoading={isLoading} result={result} status={status} />
          </div>
        </aside>
      </div>
    </article>
  );
}

type CodeBadgeProps = {
  children: string;
};

function CodeBadge({ children }: CodeBadgeProps) {
  return (
    <code className="rounded-md border border-stone-200 bg-stone-50 px-2 py-1 font-mono text-xs font-semibold text-stone-700">
      {children}
    </code>
  );
}

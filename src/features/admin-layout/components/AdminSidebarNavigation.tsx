import { ChevronRight } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { APP_ROUTES } from '@/config/routes';
import { adminNavigationGroups } from '@/features/admin-layout/config/navigation';
import { closeSidebar, selectIsSidebarCollapsed } from '@/features/admin-layout/store/adminLayoutSlice';
import { useAppDispatch, useAppSelector } from '@/store/hooks';

export function AdminSidebarNavigation() {
  const dispatch = useAppDispatch();
  const isSidebarCollapsed = useAppSelector(selectIsSidebarCollapsed);

  return (
    <nav
      className={[
        'flex-1 overflow-y-auto px-4 py-5 transition-[padding] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]',
        isSidebarCollapsed ? 'lg:px-3' : '',
      ].join(' ')}
    >
      <div className="space-y-7">
        {adminNavigationGroups.map((group) => (
          <section key={group.title}>
            <div
              className={[
                'mb-3 overflow-hidden px-2 transition-[height,opacity,transform] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]',
                isSidebarCollapsed ? 'lg:h-0 lg:-translate-x-2 lg:opacity-0' : 'lg:h-[38px] lg:translate-x-0 lg:opacity-100',
              ].join(' ')}
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-stone-400">{group.title}</p>
              <p className="mt-1 text-xs text-stone-500">{group.description}</p>
            </div>
            <div className="space-y-1">
              {group.items.map((item) => {
                const Icon = item.icon;

                return (
                  <NavLink
                    className={({ isActive }) =>
                      [
                        'group flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition duration-200',
                        'focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-stone-200',
                        isSidebarCollapsed ? 'lg:justify-center lg:px-2' : '',
                        isActive
                          ? 'bg-stone-950 text-white shadow-[0_12px_34px_rgba(28,25,23,0.10)]'
                          : 'text-stone-600 hover:bg-white hover:text-stone-950',
                      ].join(' ')
                    }
                    end={item.to === APP_ROUTES.dashboard}
                    key={item.to}
                    onClick={() => dispatch(closeSidebar())}
                    title={isSidebarCollapsed ? item.label : undefined}
                    to={item.to}
                  >
                    {({ isActive }) => (
                      <>
                        <span className="flex items-center gap-3">
                          <span
                            className={[
                              'grid h-8 w-8 place-items-center rounded-md transition',
                              isActive
                                ? 'bg-white/10 text-white'
                                : 'bg-stone-100 text-stone-500 group-hover:bg-stone-200',
                            ].join(' ')}
                          >
                            <Icon size={17} />
                              </span>
                          <span
                            className={[
                              'overflow-hidden whitespace-nowrap transition-[opacity,width,transform] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]',
                              isSidebarCollapsed
                                ? 'lg:w-0 lg:-translate-x-2 lg:opacity-0'
                                : 'lg:w-[150px] lg:translate-x-0 lg:opacity-100',
                            ].join(' ')}
                          >
                            {item.label}
                          </span>
                        </span>
                        <ChevronRight
                          className={`transition duration-200 ${isSidebarCollapsed ? 'lg:hidden' : ''} ${
                            isActive ? 'translate-x-0 opacity-100' : '-translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-60'
                          }`}
                          size={16}
                        />
                      </>
                    )}
                  </NavLink>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </nav>
  );
}

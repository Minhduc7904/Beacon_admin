import type { ReactNode } from 'react';

type StatisticCardProps = {
  children: ReactNode;
  className?: string;
  description?: string;
  title: string;
};

export function StatisticCard({ children, className, description, title }: StatisticCardProps) {
  return (
    <section className={['rounded-lg border border-stone-200 bg-white p-5', className ?? ''].join(' ')}>
      <div>
        <h2 className="text-base font-semibold text-stone-950">{title}</h2>
        {description ? <p className="mt-1 text-sm leading-6 text-stone-500">{description}</p> : null}
      </div>
      <div className="mt-5">{children}</div>
    </section>
  );
}

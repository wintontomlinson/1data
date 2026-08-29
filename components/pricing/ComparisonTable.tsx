import { CheckIcon, MinusIcon } from '@/components/icons';
import { comparison } from '@/lib/content';

function Cell({ value }: { value: string | boolean }) {
  if (value === true) {
    return (
      <>
        <CheckIcon className="mx-auto h-5 w-5 text-brand-600" strokeWidth={2.2} />
        <span className="sr-only">Included</span>
      </>
    );
  }

  if (value === false) {
    return (
      <>
        <MinusIcon className="mx-auto h-5 w-5 text-ink-muted/50" />
        <span className="sr-only">Not included</span>
      </>
    );
  }

  return <span className="text-ink-soft">{value}</span>;
}

export function ComparisonTable() {
  return (
    <div className="overflow-x-auto rounded-2xl border border-line bg-white shadow-xs">
      <table className="w-full min-w-[46rem] border-collapse text-left text-sm">
        <caption className="sr-only">Feature comparison across Starter, Pro, and Enterprise plans</caption>
        <thead>
          <tr className="border-b border-line bg-surface-subtle">
            <th scope="col" className="w-2/5 px-5 py-4 font-semibold text-ink sm:px-6">
              Feature
            </th>
            <th scope="col" className="px-5 py-4 text-center font-semibold text-ink">
              Starter
            </th>
            <th scope="col" className="px-5 py-4 text-center font-semibold text-brand-700">
              Pro
            </th>
            <th scope="col" className="px-5 py-4 text-center font-semibold text-ink">
              Enterprise
            </th>
          </tr>
        </thead>

        {comparison.map((group) => (
          <tbody key={group.title} className="border-b border-line last:border-b-0">
            <tr>
              <th
                scope="colgroup"
                colSpan={4}
                className="border-y border-line bg-surface-subtle/60 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted sm:px-6"
              >
                {group.title}
              </th>
            </tr>
            {group.rows.map((row) => (
              <tr key={row.label} className="border-b border-line/70 last:border-b-0">
                <th scope="row" className="px-5 py-3.5 font-normal text-ink sm:px-6">
                  {row.label}
                </th>
                <td className="px-5 py-3.5 text-center">
                  <Cell value={row.starter} />
                </td>
                <td className="bg-brand-50/40 px-5 py-3.5 text-center">
                  <Cell value={row.pro} />
                </td>
                <td className="px-5 py-3.5 text-center">
                  <Cell value={row.enterprise} />
                </td>
              </tr>
            ))}
          </tbody>
        ))}
      </table>
    </div>
  );
}

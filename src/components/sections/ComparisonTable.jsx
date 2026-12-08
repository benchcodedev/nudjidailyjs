import { productsData } from '../../data/products';
import { Icon } from '../Icon';
import { SectionLabel } from '../SectionLabel';

export function ComparisonTable({ data = productsData.comparison }) {
  const renderMark = (passed, isNudji = false) => {
    if (isNudji) {
      return (
        <span
          className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-terracotta text-white shadow-sm"
          aria-label="Included"
        >
          <Icon name="check" className="w-3.5 h-3.5" />
        </span>
      );
    }

    if (passed) {
      return (
        <span
          className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-brand-900/10 text-brand-900/75"
          aria-label="Yes"
        >
          <Icon name="check" className="w-3.5 h-3.5" />
        </span>
      );
    }

    return (
      <span
        className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-brand-900/5 text-brand-900/35"
        aria-label="No"
      >
        <Icon name="cross" className="w-3 h-3" />
      </span>
    );
  };

  return (
    <section className="section-pad bg-cream border-t border-brand-900/10">
      <div className="container-nudji">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Narrative Points */}
          <div className="lg:col-span-5" data-reveal="true">
            <SectionLabel tone="terracotta">{data.label}</SectionLabel>
            <h2 className="heading-section mt-4 text-brand-900">{data.heading}</h2>
            <p className="mt-4 text-sm sm:text-base text-brand-900/75 leading-relaxed text-justify">
              {data.subtitle}
            </p>

            <div className="mt-8 space-y-5">
              {data.leftPoints.map((point) => (
                <div key={point.title} className="pt-5 border-t border-brand-900/10">
                  <h3 className="font-display font-bold uppercase text-lg tracking-tight text-brand-900">
                    {point.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-brand-900/75 leading-relaxed text-justify">
                    {point.body}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Comparison Card */}
          <div className="lg:col-span-7" data-reveal="true" data-reveal-delay="1">
            <div className="rounded-3xl bg-white border border-brand-900/10 p-5 sm:p-8 overflow-x-auto">
              <table className="w-full border-separate border-spacing-0 min-w-[460px]">
                <thead>
                  <tr>
                    <th className="py-4 px-3 text-left align-bottom text-[11px] font-bold uppercase tracking-widest text-brand-900/50 border-b border-brand-900/10">
                      Daily Factor
                    </th>
                    <th className="py-4 px-3 text-center align-middle rounded-t-2xl bg-apricot-soft/80 border-t border-x border-b border-apricot/45 w-[136px]">
                      <span className="block font-brand font-black lowercase tracking-[-0.03em] text-lg text-terracotta leading-none">
                        nudji daily
                      </span>
                      <span className="mt-1 block text-[10px] font-bold uppercase tracking-wider text-brand-900/70">
                        Practical Oatmeal
                      </span>
                    </th>
                    <th className="py-4 px-2 text-center align-middle text-[11px] font-bold uppercase tracking-wider text-brand-900/70 border-b border-brand-900/10 w-[92px]">
                      Fast Food
                    </th>
                    <th className="py-4 px-2 text-center align-middle text-[11px] font-bold uppercase tracking-wider text-brand-900/70 border-b border-brand-900/10 w-[92px]">
                      Skipping Meals
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {data.rows.map((row, idx) => {
                    const isLast = idx === data.rows.length - 1;
                    const rowBorder = isLast ? '' : 'border-b border-brand-900/10';
                    const nudjiRowBorder = isLast ? 'rounded-b-2xl border-b border-apricot/45' : 'border-b border-apricot/30';

                    return (
                      <tr key={row.feature}>
                        <td className={`py-4 px-3 pr-4 align-middle ${rowBorder}`}>
                          <p className="text-sm font-medium text-brand-900 leading-snug">{row.feature}</p>
                          {row.sub && (
                            <p className="mt-0.5 text-xs text-brand-900/55">{row.sub}</p>
                          )}
                        </td>
                        <td
                          className={`py-4 px-3 text-center align-middle bg-apricot-soft/80 border-x border-apricot/45 ${nudjiRowBorder}`}
                        >
                          {renderMark(row.nudji, true)}
                        </td>
                        <td className={`py-4 px-2 text-center align-middle ${rowBorder}`}>
                          {renderMark(row.fastfood)}
                        </td>
                        <td className={`py-4 px-2 text-center align-middle ${rowBorder}`}>
                          {renderMark(row.skip)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

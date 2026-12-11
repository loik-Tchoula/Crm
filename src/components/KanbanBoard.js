'use client';

export default function KanbanBoard({ contacts, stages, currency, onMoveStage }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {stages.map((stage) => {
        const stageDeals = contacts.filter((c) => c.stage === stage);
        const totalValue = stageDeals.reduce((sum, item) => sum + item.dealValue, 0);

        return (
          <div key={stage} className="bg-slate-100/80 p-4 rounded-xl border border-slate-200 flex flex-col min-h-[420px]">
            <div className="flex justify-between items-center mb-3 pb-2 border-b border-slate-200">
              <h3 className="font-semibold text-sm text-slate-700">{stage}</h3>
              <span className="text-xs font-medium bg-white px-2 py-0.5 rounded-full text-slate-600 border border-slate-200">
                {currency}{totalValue.toLocaleString()}
              </span>
            </div>

            <div className="space-y-3 flex-1">
              {stageDeals.map((deal) => (
                <div key={deal.id} className="bg-white p-3.5 rounded-lg shadow-sm border border-slate-200 hover:border-indigo-300 transition-all">
                  <div className="flex justify-between items-start">
                    <h4 className="font-semibold text-sm text-slate-900">{deal.company}</h4>
                    <span className="text-xs font-bold text-indigo-600">
                      {currency}{deal.dealValue.toLocaleString()}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">{deal.name}</p>
                  {deal.companyDescription && (
                    <p className="text-xs text-slate-600 mt-2 bg-slate-50 p-2 rounded border border-slate-100 line-clamp-2">
                      {deal.companyDescription}
                    </p>
                  )}

                  <div className="mt-3 pt-2 border-t border-slate-100 flex justify-between items-center">
                    <span className="text-[11px] text-slate-400">Move to:</span>
                    <select
                      value={deal.stage}
                      onChange={(e) => onMoveStage(deal.id, e.target.value)}
                      className="text-xs border border-slate-200 rounded px-1.5 py-0.5 bg-slate-50 text-slate-700"
                    >
                      {stages.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}


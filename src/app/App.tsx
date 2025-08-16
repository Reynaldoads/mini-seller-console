import { useLeads } from '@hooks/useLeads'
import { LeadTable, LeadDetailPanel, OpportunitiesTable } from '@components'

export default function App() {
  const leads = useLeads()

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="sticky top-0 z-10 bg-white/80 backdrop-blur border-b">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-3">
          <h1 className="font-semibold text-lg">Mini Seller Console</h1>
          <div className="ml-auto flex gap-2">
            <input
              value={leads.filters.query}
              onChange={e => leads.setFilters({ ...leads.filters, query: e.target.value })}
              placeholder="Search by name or company"
              className="input"
            />
            <select
              value={leads.filters.status}
              onChange={e => leads.setFilters({ ...leads.filters, status: e.target.value as typeof leads.filters.status })}
              className="input"
            >
              <option value="all">All</option>
              <option value="new">New</option>
              <option value="contacted">Contacted</option>
              <option value="qualified">Qualified</option>
              <option value="unqualified">Unqualified</option>
            </select>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-6 grid md:grid-cols-3 gap-6">
        <section className="md:col-span-2">
          <LeadTable
            isLoading={leads.isLoading}
            errorMessage={leads.errorMessage}
            leads={leads.filteredLeads}
            onSelectLead={leads.setSelectedLead}
          />
        </section>
        <aside className="md:col-span-1">
          <OpportunitiesTable opportunities={leads.opportunities} />
        </aside>
      </main>
      <LeadDetailPanel
        open={!!leads.selectedLead}
        lead={leads.selectedLead}
        onClose={() => leads.setSelectedLead(null)}
        onSave={leads.updateLead}
        onConvert={leads.convertToOpportunity}
      />
    </div>
  )
}

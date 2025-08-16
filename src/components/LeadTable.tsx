import { type LeadTableProps } from '@types'
import { LeadRow } from '@components'

export default function LeadTable({ isLoading, errorMessage, leads, onSelectLead }: LeadTableProps) {
    if (isLoading) return <StateBox>Loading…</StateBox>
    if (errorMessage) return <StateBox>{errorMessage}</StateBox>
    if (leads.length === 0) return <StateBox>No leads found</StateBox>

    return (
        <div className="overflow-hidden rounded-lg border bg-white">
            <table className="min-w-full text-sm">
                <thead className="bg-gray-50">
                    <tr className="text-left">
                        <Th>Name</Th>
                        <Th>Company</Th>
                        <Th>Email</Th>
                        <Th>Source</Th>
                        <Th>Score</Th>
                        <Th>Status</Th>
                    </tr>
                </thead>
                <tbody className="divide-y">
                    {leads.map(lead => (
                        <LeadRow key={lead.id} lead={lead} onSelect={onSelectLead} />
                    ))}
                </tbody>
            </table>
        </div>
    )
}

function Th({ children }: { children: React.ReactNode }) {
    return <th className="px-3 py-2.5 text-xs font-semibold uppercase tracking-wide text-gray-500">{children}</th>
}

function StateBox({ children }: { children: React.ReactNode }) {
    return <div className="rounded-lg border bg-white p-6 text-center text-sm text-gray-600">{children}</div>
}

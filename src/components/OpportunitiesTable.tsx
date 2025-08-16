import type { OpportunitiesTableProps } from '@types'

export default function OpportunitiesTable({ opportunities }: OpportunitiesTableProps) {
    return (
        <div className="overflow-hidden rounded-lg border bg-white">
            <div className="border-b px-3 py-2 font-medium text-sm">Opportunities</div>

            {opportunities.length === 0 ? (
                <div className="p-4 text-sm text-gray-600">No opportunities</div>
            ) : (
                <table className="min-w-full text-sm">
                    <thead className="bg-gray-50">
                        <tr className="text-left">
                            <Th>Name</Th>
                            <Th>Account</Th>
                            <Th>Stage</Th>
                            <Th>Amount</Th>
                        </tr>
                    </thead>
                    <tbody className="divide-y">
                        {opportunities.map((opportunity) => (
                            <tr key={opportunity.id}>
                                <Td className="font-medium">{opportunity.name}</Td>
                                <Td>{opportunity.accountName}</Td>
                                <Td>{opportunity.stage}</Td>
                                <Td className="tabular-nums">
                                    {opportunity.amount?.toLocaleString() ?? '—'}
                                </Td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    )
}

function Th({ children }: { children: React.ReactNode }) {
    return (
        <th className="px-3 py-2.5 text-xs font-semibold uppercase tracking-wide text-gray-500">
            {children}
        </th>
    )
}

function Td({ children, className }: { children: React.ReactNode; className?: string }) {
    return <td className={`px-3 py-2 ${className || ''}`}>{children}</td>
}

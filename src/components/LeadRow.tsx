import { type Lead, type LeadRowProps } from '@types'

export default function LeadRow({ lead, onSelect }: LeadRowProps) {
    return (
        <tr
            className="hover:bg-gray-50 cursor-pointer"
            onClick={() => onSelect(lead)}
        >
            <td className="px-3 py-2 font-medium">{lead.name}</td>
            <td className="px-3 py-2">{lead.company}</td>
            <td className="px-3 py-2 text-gray-600">{lead.email}</td>
            <td className="px-3 py-2">{lead.source}</td>
            <td className="px-3 py-2 tabular-nums">{lead.score}</td>
            <td className="px-3 py-2">
                <Badge status={lead.status} />
            </td>
        </tr>
    )
}

function Badge({ status }: { status: Lead['status'] }) {
    const map = {
        new: 'bg-blue-100 text-blue-800',
        contacted: 'bg-amber-100 text-amber-800',
        qualified: 'bg-emerald-100 text-emerald-800',
        unqualified: 'bg-rose-100 text-rose-800'
    } as const
    return (
        <span className={`px-2 py-0.5 rounded text-xs ${map[status]}`}>
            {status}
        </span>
    )
}

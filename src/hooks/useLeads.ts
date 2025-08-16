import { useEffect, useMemo, useState } from 'react'
import type { Lead, Opportunity, Sort, Filters } from '@types'
import { useLocalStore } from '@hooks/useLocalStore'
import { wait } from '@utils'
import data from '@data/leads.json'

export function useLeads() {
    const [allLeads, setAllLeads] = useState<Lead[]>([])
    const [isLoading, setIsLoading] = useState(true)
    const [errorMessage, setErrorMessage] = useState<string | null>(null)

    const [filters, setFilters] = useLocalStore<Filters>('leads:filters', {
        query: '',
        status: 'all',
    })
    const [sort, setSort] = useLocalStore<Sort>('leads:sort', {
        by: 'score',
        dir: 'desc',
    })
    const [selectedLead, setSelectedLead] = useState<Lead | null>(null)

    const [opportunities, setOpportunities] = useLocalStore<Opportunity[]>('opportunities', [])

    useEffect(() => {
        let isActive = true
            ; (async () => {
                try {
                    await wait(350)
                    if (isActive) setAllLeads(data as Lead[])
                } catch {
                    if (isActive) setErrorMessage('Failed to load leads')
                } finally {
                    if (isActive) setIsLoading(false)
                }
            })()
        return () => { isActive = false }
    }, [])

    const filteredLeads = useMemo(() => {
        const q = filters.query?.trim().toLowerCase()
        const filtered = allLeads.filter((lead) => {
            const matchesQuery =
                q === '' ||
                lead.name.toLowerCase().includes(q) ||
                lead.company.toLowerCase().includes(q)
            const matchesStatus = filters.status === 'all' || lead.status === filters.status
            return matchesQuery && matchesStatus
        })
        const sorted = [...filtered].sort((a, b) => {
            if (sort.by === 'score') return sort.dir === 'desc' ? b.score - a.score : a.score - b.score
            return 0
        })
        return sorted
    }, [allLeads, filters, sort])

    async function updateLead(patch: Partial<Lead> & { id: string }) {
        const index = allLeads.findIndex((l) => l.id === patch.id)
        if (index < 0) return
        const previous = allLeads[index]
        const next = { ...previous, ...patch }

        const optimistic = [...allLeads]
        optimistic[index] = next
        setAllLeads(optimistic)

        try {
            await wait(400 + Math.random() * 400)
            if (Math.random() < 0.1) throw new Error('Simulated failure')
        } catch (err) {
            const rollback = [...allLeads]
            rollback[index] = previous
            setAllLeads(rollback)
            throw err
        }
    }

    function convertToOpportunity(lead: Lead, amount?: number) {
        const opportunity: Opportunity = {
            id: crypto.randomUUID(),
            name: lead.name,
            stage: 'new',
            amount,
            accountName: lead.company,
        }
        setOpportunities([opportunity, ...opportunities])
    }

    return {
        isLoading,
        errorMessage,
        filteredLeads,
        selectedLead,
        opportunities,
        setSelectedLead,
        setFilters,
        setSort,
        filters,
        sort,
        updateLead,
        convertToOpportunity,
    }
}

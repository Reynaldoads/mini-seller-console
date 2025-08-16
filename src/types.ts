export type LeadStatus = 'new' | 'contacted' | 'qualified' | 'unqualified'

export type Lead = {
    id: string; name: string; company: string; email: string;
    source: string; score: number; status: LeadStatus;
}

export type Opportunity = {
    id: string; name: string; stage: 'new' | 'negotiation' | 'won' | 'lost';
    amount?: number; accountName: string;
}

export type Sort = { by: 'score'; dir: 'desc' }

export type Filters = { query: string; status: 'all' | Lead['status'] }

export type LeadDetailProps = {
    open: boolean
    lead: Lead | null
    onClose(): void
    onSave(patch: Partial<Lead> & { id: string }): Promise<void> | void
    onConvert(lead: Lead, amount?: number): void
}

export type LeadRowProps = {
    lead: Lead
    onSelect(lead: Lead): void
}

export type LeadTableProps = {
    isLoading: boolean
    errorMessage: string | null
    leads: Lead[]
    onSelectLead(lead: Lead): void
}

export type OpportunitiesTableProps = {
    opportunities: Opportunity[]
}

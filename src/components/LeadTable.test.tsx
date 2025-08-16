import { render, screen } from '@testing-library/react'
import { LeadTable } from '@components'
import type { Lead } from '@types'
import { it, expect } from 'vitest'
import '@testing-library/jest-dom'

const sample: Lead[] = [{
    id: '1', name: 'John', company: 'Acme', email: 'j@a.com', source: 'Web', score: 10, status: 'new'
}]

it('shows loading', () => {
    render(<LeadTable isLoading errorMessage={null} leads={[]} onSelectLead={() => { }} />)
    expect(screen.getByText(/Loading/i)).toBeInTheDocument()
})

it('renders rows', () => {
    render(<LeadTable isLoading={false} errorMessage={null} leads={sample} onSelectLead={() => { }} />)
    expect(screen.getByText('John')).toBeInTheDocument()
})
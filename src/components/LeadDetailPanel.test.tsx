import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { LeadDetailPanel } from '@components'
import type { Lead } from '@types'
import { it, expect, vi } from 'vitest'


const lead: Lead = {
    id: '1', name: 'John', company: 'Acme', email: 'john@acme.com', source: 'Web', score: 10, status: 'new'
}

it('validates email and calls onSave', async () => {
    const onSave = vi.fn().mockResolvedValue(undefined)
    const onClose = vi.fn()
    const user = userEvent.setup()

    render(<LeadDetailPanel open lead={lead} onClose={onClose} onSave={onSave} onConvert={() => { }} />)

    await user.clear(screen.getByLabelText(/Email/i))
    await user.type(screen.getByLabelText(/Email/i), 'invalid')

    await user.click(screen.getByRole('button', { name: /save/i }))
    expect(screen.getByText(/Invalid email/i)).toBeInTheDocument()

    await user.clear(screen.getByLabelText(/Email/i))
    await user.type(screen.getByLabelText(/Email/i), 'ok@mail.com')
    await user.click(screen.getByRole('button', { name: /save/i }))

    expect(onSave).toHaveBeenCalledWith({ id: '1', email: 'ok@mail.com', status: 'new' })
})
import { useEffect, useId, useState } from 'react'
import type { Lead, LeadDetailProps } from '@types'
import { isValidEmail } from '@utils'

export default function LeadDetailPanel({ open, lead, onClose, onSave, onConvert }: LeadDetailProps) {
    const [email, setEmail] = useState('')
    const [status, setStatus] = useState<Lead['status']>('new')
    const [saving, setSaving] = useState(false)
    const [errorMessage, setErrorMessage] = useState<string | null>(null)
    const [amount, setAmount] = useState<string>('')

    const baseId = useId()
    const emailId = `${baseId}-email`
    const statusId = `${baseId}-status`
    const amountId = `${baseId}-amount`
    const errorId = `${baseId}-error`

    useEffect(() => {
        if (!lead) return
        setEmail(lead.email)
        setStatus(lead.status)
        setErrorMessage(null)
        setAmount('')
    }, [lead])

    async function handleSave() {
        if (!lead) return
        setErrorMessage(null)
        if (!isValidEmail(email)) { setErrorMessage('Invalid email'); return }
        setSaving(true)
        try {
            await onSave({ id: lead.id, email, status })
            onClose()
        } catch (e: any) {
            setErrorMessage(e.message || 'Error when trying to save lead')
        } finally {
            setSaving(false)
        }
    }

    function handleConvert() {
        if (!lead) return
        const amt = amount.trim() ? Number(amount) : undefined
        onConvert(lead, amt)
    }

    if (!open || !lead) return null

    return (
        <div className="fixed inset-0 z-50">
            <div className="absolute inset-0 bg-black/30" onClick={onClose} />
            <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-xl">
                <div className="flex items-center justify-between border-b px-4 py-3">
                    <h2 className="font-semibold">{lead.name} — {lead.company}</h2>
                    <button className="btn" onClick={onClose}>Close</button>
                </div>

                <div className="space-y-4 p-4">
                    <div>
                        <label htmlFor={emailId} className="block text-xs font-medium text-gray-600">Email</label>
                        <input
                            id={emailId}
                            name="email"
                            className="input w-full"
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                            aria-invalid={errorMessage ? 'true' : 'false'}
                            aria-describedby={errorMessage ? errorId : undefined}
                        />
                    </div>

                    <div>
                        <label htmlFor={statusId} className="block text-xs font-medium text-gray-600">Status</label>
                        <select
                            id={statusId}
                            name="status"
                            className="input w-full"
                            value={status}
                            onChange={e => setStatus(e.target.value as Lead['status'])}
                        >
                            <option value="new">new</option>
                            <option value="contacted">contacted</option>
                            <option value="qualified">qualified</option>
                            <option value="unqualified">unqualified</option>
                        </select>
                    </div>

                    {errorMessage && <p id={errorId} className="text-sm text-rose-600">{errorMessage}</p>}

                    <div className="flex items-center gap-2">
                        <button disabled={saving} onClick={handleSave} className="btn-primary">{saving ? 'Saving…' : 'Save'}</button>
                        <button disabled={saving} onClick={onClose} className="btn">Cancel</button>
                    </div>

                    <div className="mt-8 border-t pt-4">
                        <h3 className="text-sm font-semibold mb-2">Convert to Opportunity</h3>
                        <div className="flex items-center gap-2">
                            <label htmlFor={amountId} className="sr-only">Amount</label>
                            <input
                                id={amountId}
                                name="amount"
                                className="input w-40"
                                placeholder="Amount (optional)"
                                inputMode="numeric"
                                value={amount}
                                onChange={e => setAmount(e.target.value)}
                            />
                            <button onClick={handleConvert} className="btn">Convert</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

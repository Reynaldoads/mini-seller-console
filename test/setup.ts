import '@testing-library/jest-dom'

if (!globalThis.crypto) {
    // @ts-expect-error
    globalThis.crypto = {}
}
if (!('randomUUID' in globalThis.crypto)) {
    // @ts-expect-error
    globalThis.crypto.randomUUID = () => '00000000-0000-4000-8000-000000000000'
}

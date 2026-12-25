import { TextInput } from '@mantine/core'
import { useDebouncedValue } from '@mantine/hooks'
import { IconSearch } from '@tabler/icons-react'
import { useNavigate, useSearch } from '@tanstack/react-router'
import { useEffect, useState } from 'react'

function ItemSearchInput() {
    const navigate = useNavigate()
    const urlQuery = useSearch({ strict: false, select: (s) => (s as { query?: string }).query ?? '' })
    const [value, setValue] = useState(urlQuery)
    const [debounced] = useDebouncedValue(value, 300)

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setValue(urlQuery)
    }, [urlQuery])

    useEffect(() => {
        const trimmed = debounced.trim()
        if (trimmed === urlQuery) return
        void navigate({ to: '/search', search: (prev) => ({ filter: '', sort: 'newest', category: '', brand: '', material: '', size: '', state: '', color: '', minPrice: 0, maxPrice: 0, ...prev, query: trimmed }), replace: true })
    }, [debounced, navigate, urlQuery])

    return (
        <TextInput
            flex={1}
            maw={420}
            value={value}
            onChange={(e) => setValue(e.currentTarget.value)}
            leftSection={<IconSearch size={16} />}
            placeholder="Rechercher"
        />
    )
}

export default ItemSearchInput
import { useQuery } from '@tanstack/react-query'

function fetchCharacters() {
  return fetch('https://rickandmortyapi.com/api/character')
    .then(res => {
      if (!res.ok) {
        throw new Error('Network response was not ok')
      }
      return res.json()
    })
}

function CharacterList() {
  const { data, isLoading, error } = useQuery({
    queryKey: ['characters'],
    queryFn: fetchCharacters,
  })

  // Loading state
  if (isLoading) return <p>Loading characters...</p>

  // Error state
  if (error) return <p>Error: {error.message}</p>

  // Empty state
  if (!data || data.results.length === 0) {
    return <p>No characters found.</p>
  }

  // Success state
  return (
    <ul style={{ listStyle: 'none', padding: 0 }}>
      {data.results.map(character => (
        <li
          key={character.id}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            marginBottom: '10px',
            borderBottom: '1px solid #ccc',
            paddingBottom: '10px'
          }}
        >
          <img
            src={character.image}
            alt={character.name}
            width={50}
          />
          <div>
            <strong>{character.name}</strong>
            <p>Status: {character.status}</p>
          </div>
        </li>
      ))}
    </ul>
  )
}

export default CharacterList
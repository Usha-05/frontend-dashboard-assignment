import React from 'react'

export default function SearchBar({ query, setQuery }) {
  return (
    <div className="search">
      <span>🔎</span>
      <input
        value={query}
        onChange={e=>setQuery(e.target.value)}
        placeholder="Search widgets..."
        aria-label="Search widgets"
      />
      {query && <button className="btn" onClick={()=>setQuery('')}>Clear</button>}
    </div>
  )
}

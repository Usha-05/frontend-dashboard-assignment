import React, { useState } from 'react'
import { useSelector } from 'react-redux'
import Category from './components/Category'
import AddWidgetModal from './components/AddWidgetModal'
import SearchBar from './components/SearchBar'
import WidgetLibraryPanel from './components/WidgetLibraryPanel'

export default function App() {
  const categories = useSelector(s => s.dashboard.categories.allIds.map(id => s.dashboard.categories.byId[id]))
  const [modalOpen, setModalOpen] = useState(false)
  const [activeCategoryId, setActiveCategoryId] = useState(null)
  const [query, setQuery] = useState('')
  const [libraryOpen, setLibraryOpen] = useState(false)

  return (
    <div className="container">
      <header className="header">
        <h1>Executive Dashboard</h1>
        <div className="header-actions">
          <SearchBar query={query} setQuery={setQuery} />
          <button className="btn secondary" onClick={() => setLibraryOpen(v => !v)}>
            {libraryOpen ? 'Close Library' : 'Widget Library'}
          </button>
        </div>
      </header>

      <div className="grid">
        {categories.map(cat => (
          <Category
            key={cat.id}
            category={cat}
            query={query}
            onAddClick={() => { setActiveCategoryId(cat.id); setModalOpen(true); }}
          />
        ))}
      </div>

      {modalOpen && (
        <AddWidgetModal
          categoryId={activeCategoryId}
          onClose={() => setModalOpen(false)}
        />
      )}

      {libraryOpen && <WidgetLibraryPanel onClose={() => setLibraryOpen(false)} />}

      <footer className="footer">
        <p>Built with React + Redux Toolkit • Add, Remove & Search Widgets • JSON-driven</p>
      </footer>
    </div>
  )
}

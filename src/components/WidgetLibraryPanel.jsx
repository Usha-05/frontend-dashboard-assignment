import React, { useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { selectWidgetsMatching, toggleWidgetInCategory } from '../store/dashboardSlice'

export default function WidgetLibraryPanel({ onClose }) {
  const dispatch = useDispatch()
  const categories = useSelector(s => s.dashboard.categories.allIds.map(id => s.dashboard.categories.byId[id]))
  const widgets = useSelector(s => s.dashboard.widgets.allIds.map(id => s.dashboard.widgets.byId[id]))
  const categoriesById = useSelector(s => s.dashboard.categories.byId)
  const [q, setQ] = useState('')

  const filtered = useMemo(() =>
    q ? widgets.filter(w => selectWidgetsMatching(w, q)) : widgets
  , [q, widgets])

  const isInCategory = (widgetId, categoryId) => {
    return categoriesById[categoryId].widgetIds.includes(widgetId)
  }

  return (
    <aside className="panel">
      <div className="library-header">
        <h3>Widget Library</h3>
        <div style={{display:'flex', gap:8}}>
          <input className="input" placeholder="Search in library..." value={q} onChange={e=>setQ(e.target.value)} />
          <button className="btn" onClick={onClose}>Close</button>
        </div>
      </div>
      <div style={{overflowX:'auto'}}>
        <table className="table">
          <thead>
            <tr>
              <th style={{minWidth:180}}>Widget</th>
              <th style={{minWidth:240}}>Text</th>
              {categories.map(c => <th key={c.id}>{c.name}</th>)}
            </tr>
          </thead>
          <tbody>
            {filtered.map(w => (
              <tr key={w.id}>
                <td>{w.name}</td>
                <td>{w.text}</td>
                {categories.map(c => (
                  <td key={c.id}>
                    <input
                      type="checkbox"
                      checked={isInCategory(w.id, c.id)}
                      onChange={e => dispatch(toggleWidgetInCategory({
                        widgetId: w.id,
                        categoryId: c.id,
                        checked: e.target.checked
                      }))}
                    />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </aside>
  )
}

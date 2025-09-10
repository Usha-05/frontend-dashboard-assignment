import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addWidget } from '../store/dashboardSlice'

export default function AddWidgetModal({ categoryId, onClose }) {
  const dispatch = useDispatch()
  const categories = useSelector(s => s.dashboard.categories.allIds.map(id => s.dashboard.categories.byId[id]))
  const [name, setName] = useState('')
  const [text, setText] = useState('')
  const [selected, setSelected] = useState(new Set([categoryId]))

  const toggle = (id) => {
    const next = new Set(selected)
    next.has(id) ? next.delete(id) : next.add(id)
    setSelected(next)
  }

  const onSubmit = (e) => {
    e.preventDefault()
    const targetCategories = Array.from(selected)
    if (!name.trim() || !text.trim() || targetCategories.length === 0) return
    dispatch(addWidget({ name: name.trim(), text: text.trim(), categoryIds: targetCategories }))
    onClose()
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e)=>e.stopPropagation()}>
        <h3>Add Widget</h3>
        <form onSubmit={onSubmit}>
          <div className="form-row">
            <div>
              <label>Widget Name</label>
              <input className="input" value={name} onChange={e=>setName(e.target.value)} placeholder="e.g., Compliance Score" />
            </div>
            <div>
              <label>Widget Text</label>
              <input className="input" value={text} onChange={e=>setText(e.target.value)} placeholder="Short description..." />
            </div>
          </div>
          <div style={{marginBottom:12}}>
            <label>Add to Categories</label>
            <div className="checkbox-grid">
              {categories.map(c => (
                <label key={c.id}>
                  <input type="checkbox" checked={selected.has(c.id)} onChange={() => toggle(c.id)} /> {c.name}
                </label>
              ))}
            </div>
          </div>
          <div style={{display:'flex',gap:8,justifyContent:'flex-end'}}>
            <button type="button" className="btn" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn primary">Add</button>
          </div>
        </form>
      </div>
    </div>
  )
}

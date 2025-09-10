import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import WidgetCard from './WidgetCard'
import { selectWidgetsByCategory, selectWidgetsMatching } from '../store/dashboardSlice'

export default function Category({ category, query, onAddClick }) {
  const dispatch = useDispatch()
  const widgets = useSelector(state => {
    const ids = selectWidgetsByCategory(state, category.id)
    const list = ids.map(id => state.dashboard.widgets.byId[id])
    return query ? list.filter(w => selectWidgetsMatching(w, query)) : list
  })

  return (
    <section className="category">
      <div className="category-header">
        <div className="category-title">{category.name}</div>
        <button className="btn primary" onClick={onAddClick}>+ Add Widget</button>
      </div>
      <div className="widgets">
        {widgets.length === 0 ? <div className="badge">No widgets here yet</div> :
          widgets.map(w => (
            <WidgetCard key={w.id} widget={w} categoryId={category.id} />
          ))
        }
      </div>
    </section>
  )
}

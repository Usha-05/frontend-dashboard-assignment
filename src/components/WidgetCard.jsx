import React from 'react'
import { useDispatch } from 'react-redux'
import { removeWidgetFromCategory } from '../store/dashboardSlice'

export default function WidgetCard({ widget, categoryId }) {
  const dispatch = useDispatch()

  return (
    <div className="widget">
      <button className="remove" title="Remove from this category"
        onClick={() => dispatch(removeWidgetFromCategory({ widgetId: widget.id, categoryId }))}>✕</button>
      <h4>{widget.name}</h4>
      <p>{widget.text}</p>
    </div>
  )
}

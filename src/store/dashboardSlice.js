import { createSlice, nanoid } from '@reduxjs/toolkit'
import initial from '../data/initialData.json'

const normalize = (arr, key='id') => ({
  byId: Object.fromEntries(arr.map(x => [x[key], x])),
  allIds: arr.map(x => x[key])
})

const initialWidgets = normalize(initial.widgets)
const initialCategories = normalize(initial.categories.map(c => ({
  ...c, widgetIds: c.widgetIds || []
})))

const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState: {
    widgets: initialWidgets,
    categories: initialCategories
  },
  reducers: {
    addWidget: {
      prepare: ({ name, text, categoryIds }) => ({
        payload: { id: nanoid(), name, text, categoryIds }
      }),
      reducer: (state, action) => {
        const { id, name, text, categoryIds } = action.payload
        state.widgets.byId[id] = { id, name, text }
        state.widgets.allIds.push(id)
        categoryIds.forEach(cid => {
          const cat = state.categories.byId[cid]
          if (cat && !cat.widgetIds.includes(id)) cat.widgetIds.push(id)
        })
      }
    },
    removeWidgetFromCategory: (state, action) => {
      const { widgetId, categoryId } = action.payload
      const cat = state.categories.byId[categoryId]
      if (!cat) return
      cat.widgetIds = cat.widgetIds.filter(id => id !== widgetId)
    },
    toggleWidgetInCategory: (state, action) => {
      const { widgetId, categoryId, checked } = action.payload
      const cat = state.categories.byId[categoryId]
      if (!cat) return
      const has = cat.widgetIds.includes(widgetId)
      if (checked && !has) cat.widgetIds.push(widgetId)
      if (!checked && has) cat.widgetIds = cat.widgetIds.filter(id => id !== widgetId)
    }
  }
})

export const { addWidget, removeWidgetFromCategory, toggleWidgetInCategory } = dashboardSlice.actions

// selectors
export const selectWidgetsByCategory = (state, categoryId) =>
  state.dashboard.categories.byId[categoryId]?.widgetIds || []

export const selectWidgetsMatching = (widget, query) => {
  const q = query.trim().toLowerCase()
  return widget.name.toLowerCase().includes(q) || widget.text.toLowerCase().includes(q)
}

export default dashboardSlice.reducer

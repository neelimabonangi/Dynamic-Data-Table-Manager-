import { configureStore } from '@reduxjs/toolkit'
import { combineReducers } from 'redux'
import tableReducer from './tableSlice'

const rootReducer = combineReducers({ table: tableReducer })

const loadState = () => {
  try {
    const s = localStorage.getItem('table_state_v1')
    if(!s) return undefined
    return JSON.parse(s)
  } catch (e) {
    return undefined
  }
}
const preloaded = loadState()

const store = configureStore({
  reducer: rootReducer,
  preloadedState: preloaded ? { table: preloaded } : undefined,
})

store.subscribe(() => {
  const state = store.getState()
  localStorage.setItem('table_state_v1', JSON.stringify(state.table))
})

export default store

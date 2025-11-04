import { createSlice } from '@reduxjs/toolkit'
import { v4 as uuidv4 } from 'uuid'

const defaultColumns = [
  { key: 'name', label: 'Name', visible: true },
  { key: 'email', label: 'Email', visible: true },
  { key: 'age', label: 'Age', visible: true },
  { key: 'role', label: 'Role', visible: true },
]

const initialState = {
  columns: defaultColumns,
  rows: [
    { id: uuidv4(), name: 'Alice', email: 'alice@example.com', age: 28, role: 'Engineer' },
    { id: uuidv4(), name: 'Bob', email: 'bob@example.com', age: 34, role: 'Manager' },
    { id: uuidv4(), name: 'Carol', email: 'carol@example.com', age: 22, role: 'Designer' },
  ],
  sort: { key: null, dir: null }, // dir: 'asc' | 'desc'
  search: '',
  page: 0,
  pageSize: 10,
}

const tableSlice = createSlice({
  name: 'table',
  initialState,
  reducers: {
    addColumn(state, action) {
      const { key, label } = action.payload
      if (state.columns.find(c => c.key === key)) return
      state.columns.push({ key, label, visible: true })
    },
    toggleColumn(state, action) {
      const key = action.payload
      const col = state.columns.find(c => c.key === key)
      if (col) col.visible = !col.visible
    },
    setColumns(state, action) {
      state.columns = action.payload
    },
    addRows(state, action) {
      const incoming = action.payload.map(r => ({ id: uuidv4(), ...r }))
      state.rows = [...incoming, ...state.rows]
    },
    setRows(state, action) {
      state.rows = action.payload
    },
    deleteRow(state, action) {
      state.rows = state.rows.filter(r => r.id !== action.payload)
    },
    updateRow(state, action) {
      const { id, changes } = action.payload
      const idx = state.rows.findIndex(r => r.id === id)
      if (idx !== -1) state.rows[idx] = { ...state.rows[idx], ...changes }
    },
    setSort(state, action) {
      state.sort = action.payload
    },
    setSearch(state, action) {
      state.search = action.payload
      state.page = 0
    },
    setPage(state, action) {
      state.page = action.payload
    },
    setPageSize(state, action) {
      state.pageSize = action.payload
    },
  }
})

export const {
  addColumn, toggleColumn, setColumns, addRows, setRows,
  deleteRow, updateRow, setSort, setSearch, setPage, setPageSize
} = tableSlice.actions

export default tableSlice.reducer

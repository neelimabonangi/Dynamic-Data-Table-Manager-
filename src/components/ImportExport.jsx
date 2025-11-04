import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import Button from '@mui/material/Button'
import Papa from 'papaparse'
import { addRows } from '../store/tableSlice'

export default function ImportExport() {
  const dispatch = useDispatch()
  const columns = useSelector(s => s.table.columns)
  const visibleKeys = columns.map(c=>c.key)

  const fileRef = React.useRef()

  const handleImport = (e) => {
    const file = e.target.files[0]
    if (!file) return
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        if (results.errors && results.errors.length) {
          alert('CSV parse errors: ' + JSON.stringify(results.errors))
          return
        }
        // Map rows to only include known keys
        const parsed = results.data.map(r => {
          const out = {}
          visibleKeys.forEach(k => { if (r[k] !== undefined) out[k] = r[k] })
          return out
        })
        dispatch(addRows(parsed))
        fileRef.current.value = null
      }
    })
  }

  const handleExport = () => {
    // Export current visible columns and rows from redux (snapshot)
    const state = window.__REDUX_DEVTOOLS_EXTENSION__ ? undefined : undefined
    // We'll read from localStorage copy
    const s = localStorage.getItem('table_state_v1')
    const obj = s ? JSON.parse(s) : null
    const rows = obj ? obj.rows : []
    const cols = obj ? obj.columns.filter(c=>c.visible) : columns.filter(c=>c.visible)
    const keys = cols.map(c=>c.key)

    const csv = Papa.unparse(rows.map(r => {
      const o = {}
      keys.forEach(k => o[k] = r[k] ?? '')
      return o
    }))

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'export.csv'
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <>
      <input ref={fileRef} style={{display:'none'}} accept=".csv,text/csv" type="file" onChange={handleImport} />
      <Button onClick={()=>fileRef.current && fileRef.current.click()} sx={{ mr: 1 }}>Import CSV</Button>
      <Button onClick={handleExport}>Export CSV</Button>
    </>
  )
}

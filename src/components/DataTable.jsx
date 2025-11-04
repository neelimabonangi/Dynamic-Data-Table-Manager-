import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import {
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper,
  TablePagination, TableSortLabel, TextField, IconButton, Box, Tooltip
} from '@mui/material'
import ManageColumnsModal from './ManageColumnsModal'
import { setSort, setSearch, setPage, deleteRow } from '../store/tableSlice'
import DeleteIcon from '@mui/icons-material/Delete'

export default function DataTable() {
  const dispatch = useDispatch()
  const { columns, rows, sort, search, page, pageSize } = useSelector(s => s.table)
  const [modalOpen, setModalOpen] = React.useState(false)

  const visibleCols = columns.filter(c => c.visible)

  // Searching
  const lowerSearch = (search || '').toLowerCase()
  const filtered = rows.filter(r =>
    visibleCols.some(c => ('' + (r[c.key] ?? '')).toLowerCase().includes(lowerSearch))
    || (''+r.id).includes(lowerSearch)
  )

  // Sorting
  const sorted = React.useMemo(() => {
    if (!sort.key) return filtered
    const dir = sort.dir === 'asc' ? 1 : -1
    return [...filtered].sort((a,b) => {
      const av = a[sort.key] ?? ''
      const bv = b[sort.key] ?? ''
      if (typeof av === 'number' && typeof bv === 'number') return (av - bv)*dir
      return (''+av).localeCompare(''+bv) * dir
    })
  }, [filtered, sort])

  // Pagination
  const start = page * pageSize
  const pageRows = sorted.slice(start, start + pageSize)

  const handleSort = (key) => {
    let dir = 'asc'
    if (sort.key === key) dir = sort.dir === 'asc' ? 'desc' : 'asc'
    dispatch(setSort({ key, dir }))
  }

  return (
    <Paper>
      <Box p={2} display="flex" gap={2} alignItems="center">
        <TextField size="small" placeholder="Global search..." value={search}
          onChange={(e)=>dispatch(setSearch(e.target.value))} />
        <Tooltip title="Manage columns">
          <IconButton onClick={()=>setModalOpen(true)}>⚙️</IconButton>
        </Tooltip>
      </Box>

      <TableContainer>
        <Table size="small">
          <TableHead>
            <TableRow>
              {visibleCols.map(col => (
                <TableCell key={col.key}>
                  <TableSortLabel
                    active={sort.key === col.key}
                    direction={sort.dir || 'asc'}
                    onClick={()=>handleSort(col.key)}
                  >
                    {col.label}
                  </TableSortLabel>
                </TableCell>
              ))}
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {pageRows.map(row => (
              <TableRow key={row.id}>
                {visibleCols.map(c => <TableCell key={c.key}>{row[c.key] ?? ''}</TableCell>)}
                <TableCell>
                  <IconButton onClick={()=>dispatch(deleteRow(row.id))}><DeleteIcon/></IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <TablePagination
        component="div"
        count={sorted.length}
        page={page}
        onPageChange={(e, p)=>dispatch(setPage(p))}
        rowsPerPage={pageSize}
        rowsPerPageOptions={[10]}
      />

      <ManageColumnsModal open={modalOpen} onClose={()=>setModalOpen(false)} />
    </Paper>
  )
}

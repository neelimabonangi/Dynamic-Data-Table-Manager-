import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { Dialog, DialogTitle, DialogContent, DialogActions, Button, FormGroup, FormControlLabel, Checkbox, TextField } from '@mui/material'
import { toggleColumn, addColumn } from '../store/tableSlice'

export default function ManageColumnsModal({ open, onClose }) {
  const dispatch = useDispatch()
  const columns = useSelector(s => s.table.columns)
  const [newKey, setNewKey] = React.useState('')
  const [newLabel, setNewLabel] = React.useState('')

  const handleAdd = () => {
    if (!newKey.trim()) return
    dispatch(addColumn({ key: newKey.trim(), label: newLabel.trim() || newKey.trim() }))
    setNewKey(''); setNewLabel('')
  }

  return (
    <Dialog open={open} onClose={onClose} fullWidth>
      <DialogTitle>Manage Columns</DialogTitle>
      <DialogContent>
        <FormGroup>
          {columns.map(c => (
            <FormControlLabel
              key={c.key}
              control={<Checkbox checked={!!c.visible} onChange={()=>dispatch(toggleColumn(c.key))} />}
              label={`${c.label} (${c.key})`}
            />
          ))}
        </FormGroup>
        <hr />
        <TextField label="Field key (e.g. department)" fullWidth value={newKey} onChange={e=>setNewKey(e.target.value)} sx={{mb:1}}/>
        <TextField label="Label (optional)" fullWidth value={newLabel} onChange={e=>setNewLabel(e.target.value)} />
      </DialogContent>
      <DialogActions>
        <Button onClick={handleAdd}>Add Column</Button>
        <Button onClick={onClose}>Close</Button>
      </DialogActions>
    </Dialog>
  )
}

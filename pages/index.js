import React from 'react'
import Container from '@mui/material/Container'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import DataTable from '../src/components/DataTable'
import ImportExport from '../src/components/ImportExport'
import Button from '@mui/material/Button'

export default function Home({ setMode, mode }) {
  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h5">Dynamic Data Table Manager</Typography>
        <Box>
          <Button onClick={() => setMode(mode === 'light' ? 'dark' : 'light')} sx={{ mr: 2 }}>
            Toggle Theme
          </Button>
          <ImportExport />
        </Box>
      </Box>

      <DataTable />
    </Container>
  )
}

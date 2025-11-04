import * as React from 'react'
import { Provider } from 'react-redux'
import { CssBaseline, ThemeProvider, createTheme } from '@mui/material'
import store from '../src/store'
import '../styles/globals.css'

export default function App({ Component, pageProps }) {
  const [mode, setMode] = React.useState('light')
  const theme = React.useMemo(() => createTheme({ palette: { mode } }), [mode])
  return (
    <Provider store={store}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Component {...pageProps} setMode={setMode} mode={mode} />
      </ThemeProvider>
    </Provider>
  )
}

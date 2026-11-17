
import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { ThemeProvider, createTheme } from '@mui/material/styles'
import App from './App.jsx'
import './index.css'


const theme = createTheme({
palette: {
primary: {
main: '#A77B55', // Caramel
contrastText: '#ffffff',
},
secondary: {
main: '#D8B8A5', // Dusty Rose
},
background: {
default: '#F5EBDD', // Warm Cream
paper: '#ffffff',
},
text: {
primary: '#634735', // Espresso
secondary: '#634735',
},
},
typography: {
fontFamily: "'Montserrat', sans-serif",
h1: { fontFamily: "'Cormorant Garamond', serif" },
h2: { fontFamily: "'Cormorant Garamond', serif" },
h3: { fontFamily: "'Cormorant Garamond', serif" },
h4: { fontFamily: "'Cormorant Garamond', serif" },
},
shape: {
borderRadius: 16, 
},
})

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <ThemeProvider theme={theme}>
        <App />
      </ThemeProvider>
    </BrowserRouter>
  </React.StrictMode>,
)

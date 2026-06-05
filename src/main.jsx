
import React from 'react';
import ReactDOM from 'react-dom/client';
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material';
import App from './App';

const theme = createTheme({
  palette:{mode:'dark',primary:{main:'#6366f1'}},
  shape:{borderRadius:16}
});

ReactDOM.createRoot(document.getElementById('root')).render(
<ThemeProvider theme={theme}>
<CssBaseline/>
<App/>
</ThemeProvider>
);

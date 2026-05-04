import ToDoList from "./components/ToDoList.jsx";
import './App.css'
import { WidthFull } from "@mui/icons-material";
import {createTheme , ThemeProvider} from "@mui/material/styles";


  const theme = createTheme({
    typography : {
      fontFamily : ["Alexandria"],
    },
    
  });

function App() {
  

  return (
    <ThemeProvider theme={theme}>
    <div className="App">
      <ToDoList/>
      </div>
      </ThemeProvider>
  )
}

export default App

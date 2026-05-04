import * as React from 'react';
import { useState , useEffect , useMemo } from 'react';
import Container from '@mui/material/Container';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import { Divider } from '@mui/material';

import Grid from '@mui/material/Grid'; 
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Todo from './todo';
import { v4 as uuidv4 } from 'uuid';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';

export default function ToDoList() {
  
  const [todos, setTodos] = useState([]);
  const [titleInput, setTitleInput] = useState("");
  
  const completedTodos = useMemo(() => {
   return todos.filter((t) => {
    
    return t.isCompleted
  })
  },[todos]) 
   const notCompletedTodos =  useMemo(() => {
   return todos.filter((t) => {
    return !t.isCompleted
  })
  },[todos]) 
  let todosToBeRunder = todos;






    const [displayTodos, setdisplayTodos] = useState("all");
    function changedisplay(e){
        setdisplayTodos(e.target.value)
    }
    if(displayTodos == "completed"){
      todosToBeRunder = completedTodos;
    }else if(displayTodos == "non-completed"){
      todosToBeRunder = notCompletedTodos;
    }else{
      todosToBeRunder = todos;
    }
  
  useEffect(() => {
    const storageData = localStorage.getItem("todos");
    if (storageData) {
     ** setTodos(JSON.parse(storageData));
    }
  }, []);

  
  function saveToStorage(newTodos) {
    setTodos(newTodos);
    localStorage.setItem("todos", JSON.stringify(newTodos));
  }

  function handleCheckClick(todoId) {
    const updatedTodos = todos.map((t) => 
      t.id === todoId ? { ...t, isCompleted: !t.isCompleted } : t
    );
    saveToStorage(updatedTodos);
  }

  function handleDeleteConfirm(todoId) {
    const updatedTodos = todos.filter((t) => t.id !== todoId);
    saveToStorage(updatedTodos);
  }

  function handleUpdateClick(todoId, updatedData) {
    const updatedTodos = todos.map((t) => 
      t.id === todoId ? { ...t, title: updatedData.title, details: updatedData.details } : t
    );
    saveToStorage(updatedTodos);
  }

  function handleAddClick() {
    if (titleInput.trim() === "") return; 
    const newToDo = {
      id: uuidv4(),
      title: titleInput,
      details: "",
      isCompleted: false
    };
    saveToStorage([...todos, newToDo]);
    setTitleInput("");
  }

  return (
    <Container maxWidth="sm">
      <Card sx={{ minWidth: 275, marginTop: 5 }} style={{
        maxHeight:"80vh",
        overflow:"scroll"
      }}>
        <CardContent>
          <Typography variant='h2' gutterBottom sx={{ textAlign: "center", fontWeight: "900" }}>
            مهامي
          </Typography>
          <Divider />
          <ToggleButtonGroup
        style={{marginTop:"30px" , direction:"ltr"}}
        exclusive
        aria-label="text alignment"
        value={displayTodos}
        onChange={changedisplay}
        >
        <ToggleButton value="non-completed">
            غير المنجر
        </ToggleButton>
        <ToggleButton value="completed">
            المنجر
        </ToggleButton>
        <ToggleButton value="all">
            الكل
        </ToggleButton>
        </ToggleButtonGroup>
          
          {todosToBeRunder.map((t) => (
            <Todo 
              key={t.id} 
              todo={t} 
              handleCheckClick={handleCheckClick} 
              handleDeleteConfirm={handleDeleteConfirm}
              handleUpdateClick={handleUpdateClick} 
            />
            
          ))}
        

          
          <Grid container style={{ marginTop: "20px" }} spacing={2}>
            <Grid size={8}>
              <TextField
                value={titleInput}
                onChange={(e) => setTitleInput(e.target.value)}
                style={{ width: "100%" }}
                label="عنوان المهمة"
                variant="outlined"
              />
            </Grid>
            <Grid size={4}>
              <Button 
                onClick={handleAddClick} 
                style={{ width: "100%", height: "100%" }} 
                variant="contained"
              >
                اضافة
              </Button>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </Container>
  );
}
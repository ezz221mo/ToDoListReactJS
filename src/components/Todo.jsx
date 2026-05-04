import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import CheckIcon from '@mui/icons-material/Check';
import IconButton from '@mui/material/IconButton';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import DeleteOutlineOutlinedIcon from '@mui/icons-material/DeleteOutlineOutlined';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import TextField from '@mui/material/TextField'; 
import { useState } from 'react';
import '../App.css'

export default function Todo({ todo, handleCheckClick, handleDeleteConfirm, handleUpdateClick }) {
    const [showDeleteDialog, setShowDeleteDialog] = useState(false);
    const [showupdataDialog, setShowupdataDialog] = useState(false);
    const [updatedTodo, setUpdatedTodo] = useState({ title: todo.title, details: todo.details });

    function handleOpenDelete() { setShowDeleteDialog(true); }
    function handleCloseDelete() { setShowDeleteDialog(false); }
    function confirmDelete() {
        handleDeleteConfirm(todo.id);
        handleCloseDelete();
    }

    
    function handleOpenUpdate() { setShowupdataDialog(true); }
    function handleCloseUpdate() { setShowupdataDialog(false); }
    function confirmUpdate() {
        handleUpdateClick(todo.id, updatedTodo); 
        handleCloseUpdate();
    }

    return (
        <>
            
            <Dialog
                style={{ direction: "rtl" }}
                onClose={handleCloseDelete}
                open={showDeleteDialog}
            >
                <DialogTitle>هل انت متاكد من رغبتك في حذف المهمة</DialogTitle>
                <DialogContent>
                    <DialogContentText>اذا حذفتها لا يوجد سبيل لاعادتها</DialogContentText>
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleCloseDelete}>اغلاق</Button>
                    <Button onClick={confirmDelete} autoFocus>نعم, انا متاكد</Button>
                </DialogActions>
            </Dialog>

        
            <Dialog
                style={{ direction: "rtl" }}
                onClose={handleCloseUpdate}
                open={showupdataDialog}
            >
                <DialogTitle>تعديل المهمة</DialogTitle>
                <DialogContent>
                    <TextField
                        autoFocus
                        margin="dense"
                        label="عنوان المهمة"
                        fullWidth
                        variant="standard"
                        value={updatedTodo.title}
                        onChange={(e) => setUpdatedTodo({...updatedTodo, title: e.target.value})}
                    />
                    <TextField
                        margin="dense"
                        label="التفاصيل"
                        fullWidth
                        variant="standard"
                        value={updatedTodo.details}
                        onChange={(e) => setUpdatedTodo({...updatedTodo, details: e.target.value})}
                    />
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleCloseUpdate}>اغلاق</Button>
                    <Button onClick={confirmUpdate}>تاكيد</Button>
                </DialogActions>
            </Dialog>

            {/* الكارت (ستايلك الأصلي بالظبط) */}
            <Card className='todoCard' sx={{ background: "#283593", marginTop: 5, color: "#fff", maxWidth: "100%" }}>
                <CardContent>
                    <Grid container spacing={2}>
                        <Grid size={8}>
                            <Typography variant='h5' gutterBottom sx={{ textAlign: "right" }}>
                                {todo.title}
                            </Typography>
                            <Typography variant='h6' gutterBottom sx={{ textAlign: "right" }}>
                                {todo.details}
                            </Typography>
                        </Grid>
                        <Grid size={4} sx={{ display: "flex", justifyContent: "space-around", alignItems: "center" }}>
                            <IconButton 
                                onClick={() => { handleCheckClick(todo.id) }} 
                                className='iconBtn' 
                                style={{ 
                                    color: todo.isCompleted ? "white" : "#8bc34a", 
                                    background: todo.isCompleted ? "#8bc34a" : "white", 
                                    border: "solid #8bc34a 3px" 
                                }}
                            >
                                <CheckIcon />
                            </IconButton>
                            
                            {/* تم تعديل الـ onClick هنا لفتح الديالوج */}
                            <IconButton onClick={handleOpenUpdate} className='iconBtn' style={{ color: "blue", background: "white", border: "solid blue 3px" }}>
                                <EditOutlinedIcon />
                            </IconButton>
                            
                            <IconButton 
                                onClick={handleOpenDelete} 
                                className='iconBtn' 
                                style={{ color: "#b23c17", background: "white", border: "solid #b23c17 3px" }}
                            >
                                <DeleteOutlineOutlinedIcon />
                            </IconButton>
                        </Grid>
                    </Grid>
                </CardContent>
            </Card>
        </>
    );
}
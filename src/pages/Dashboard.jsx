import { Box, Button, Typography } from '@mui/material'
import React from 'react'
import { useNavigate } from 'react-router-dom'

const Dashboard = () => {
    const navigate=useNavigate()
  return (
    <Box>
        <Typography sx={{textAlign:'center',fontSize:'18px',fontWeight:'bold'}}>Employee Management System</Typography>
        <Button onClick={()=>navigate("/add")}>Add employee</Button>
       
        <Button onClick={()=>navigate("/view")}>View Employee</Button>
    </Box>
    
  )
}

export default Dashboard

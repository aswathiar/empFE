import { Box, Button, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";
import TextField from "@mui/material/TextField";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";


const Edit = () => {
  const [employeeData, setEmployeeData] = useState({
    name: "",
    email: "",
    phone: "",
    department: "",
    salary: "",
  });

  const { id } = useParams();
  const getEmpData= async () => {
    try {
      const result = await axios.get(`https://empbe.onrender.com/employee/${id}`);
    console.log(result.data);
    setEmployeeData(result.data);
    

      
    } catch (error) {
      console.log(error);
      toast.error('failed error')
      
    }
    
  };
const updateData = async ()=>{
  try {
 const result = await axios.put(`https://empbe.onrender.com/employee/${id}`,employeeData)
  console.log(result.data);
  if (result.status==200||result.status==201) {
    toast.success('Succesfully updated')
    navigate("/view")
  }else{
    toast.error('updated fail')
  }
    
  } catch (error) {
    console.log(error);
    toast.error('failed')
    
    
  }
 
}

  useEffect(() => {
    getEmpData();
  }, []);
const navigate = useNavigate()
  return (
    <Box>
      <Typography>Edit Application Details</Typography>
      <Box
             component="form"
             sx={{ "& > :not(style)": { m: 1, width: "25ch" } }}
             noValidate
             autoComplete="off"
           >
             <TextField
               id="outlined-basic"
               label="Name"
               variant="outlined"
               value={employeeData.name}
               onChange={(e) =>
                 setEmployeeData({ ...employeeData, name: e.target.value })
               }
             />
             <TextField
               id="outlined-basic"
               label="Email"
               variant="outlined"
               value={employeeData.email}
               onChange={(e) =>
                 setEmployeeData({ ...employeeData, email: e.target.value })
               }
             />
             <TextField
               id="outlined-basic"
               label="Department"
               variant="outlined"
               value={employeeData.department}
               onChange={(e) =>
                 setEmployeeData({ ...employeeData, department: e.target.value })
               }
             />
             <TextField
               id="outlined-basic"
               label="Salary"
               variant="outlined"
               value={employeeData.salary}
               onChange={(e) =>
                 setEmployeeData({ ...employeeData, salary: e.target.value })
               }
             />
             <TextField
               label="Phone"
               variant="outlined"
               value={employeeData.phone}
               onChange={(e) =>
                 setEmployeeData({ ...employeeData, phone: e.target.value })
               }
             />
             <Button type="button" onClick={updateData}>update</Button>
           </Box>
    </Box>
  );
};

export default Edit;

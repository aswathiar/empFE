import { Box, Typography, Button } from "@mui/material";
import React, { useState } from "react";
import TextField from "@mui/material/TextField";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";


const Add = () => {
  const [employeeData, setEmployeeData] = useState({
    name: "",
    email: "",
    phone: "",
    department: "",
    salary: "",
  });

  const addemp = async () => {
    try {
      const result = await axios.post(
        `https://empbe.onrender.com/employee`,
        employeeData,
      );
      console.log(result.data);
      if (result.status === 200 || result.status === 201) {
        toast.success("successfully added");
        navigate("/view")
      } else {
        toast.error("api calling failed");
      }
    } catch (error) {
      console.log(error);
      toast.error('failed');
    }
  };
  const navigate=useNavigate()

  return (
    <Box>
      <Typography sx={{ textAlign: "center" }}>Add Employee Details</Typography>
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
        <Button type="button" onClick={addemp}>ADD</Button>
      </Box>
    </Box>
  );
};

export default Add;

import { Box, Button, Typography } from "@mui/material";
import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const View = () => {
  const [employeeData, setEmployeeData] = useState([]);
  const getdata = async () => {
    const result = await axios.get(`https://empbe.onrender.com/employee`);
    setEmployeeData(result.data);
  };

  const deleteData = async (id) => {
    try {
      const result = await axios.delete(`https://empbe.onrender.com/employee/${id}`);
      console.log(result.data);
      getdata();
      if (result.status === 200 || result.status === 201) {
        toast.success("successfully deleted");
      } else {
        toast.error("not deleted");
      }
    } catch (error) {
      console.log(error);
      toast.error("failed");
    }
  };

  useEffect(() => {
    getdata();
  }, []);
  const navigate = useNavigate();

  return (
    <Box>
      <Typography>View the Employee Details</Typography>

      {employeeData.map((item) => (
        <Box key={item.id}>
          <Typography>{item.name}</Typography>
          <Typography>{item.email}</Typography>
          <Typography>{item.phone}</Typography>
          <Typography>{item.department}</Typography>
          <Typography>{item.salary}</Typography>

          <Button onClick={() => deleteData(item.id)}>Delete</Button>
          <Button onClick={() => navigate(`/edit/${item.id}`)}>Edit</Button>
        </Box>
      ))}
    </Box>
  );
};

export default View;

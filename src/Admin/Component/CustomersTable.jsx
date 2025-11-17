import React, { useEffect, useState } from "react";
import { api } from "../../config/apiConfig";
import {Table, TableContainer, TableBody, TableCell, TableHead, TableRow, Typography, Paper, Box, Card } from "@mui/material";

const UserManagement = () => {
  const [users, setUsers] = useState([]);

  const fetchUsers = async () => {
  const { data } = await api.get("/api/admin/users");
  setUsers(data);
};

const handleChangeRole = async (userId, role) => {
  await api.put(`/api/admin/users/${userId}/role`, { role });
  fetchUsers();
};


  useEffect(() => {
    fetchUsers();
  }, []);

  return (
  <div className="p-5 bg-[#f9f9f9]">
    <Card
        sx={{
          backgroundColor: "#fff",
          borderRadius: "12px",
          boxShadow: "0 3px 10px rgba(0,0,0,0.1)",
          overflow: "hidden",
        }}
      >
        <Box
        sx={{
          px: 4,
          py: 3,
          borderBottom: "1px solid #eee",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
      <Typography variant="h6" sx={{ mb: 2 }}>
        👥 Quản lý người dùng
      </Typography>
      </Box>
    <TableContainer component={Paper} elevation={0}>
      <Table sx={{ minWidth: 650 }} aria-label="bảng Người dùng">
        <TableHead>
          <TableRow sx={{ backgroundColor: "#f5f5f5" }}>
            <TableCell sx={{ fontWeight: 600 }}>Họ tên</TableCell>
            <TableCell sx={{ fontWeight: 600 }}>Email</TableCell>
            <TableCell sx={{ fontWeight: 600 }}>Vai trò</TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {users.map((user) => (
            <TableRow 
              key={user.id}
               hover
                  sx={{
                    "&:hover": { backgroundColor: "#fafafa" },
                    transition: "0.2s",
                  }}
                >
              <TableCell>{user.firstName} {user.lastName}</TableCell>
              <TableCell>{user.email}</TableCell>
              <TableCell>{user.role}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
    </Card>
  </div>
  );
};

export default UserManagement;

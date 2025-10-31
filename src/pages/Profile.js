import React from 'react';
import { Box, Typography, Card, CardContent, Button } from '@mui/material';

// User Profile page with basic profile info and actions
export default function Profile() {
  const user = { name: 'Prabhjot', phone: '555-0123', bloodType: 'O+' };

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" gutterBottom>User Profile</Typography>
      <Card sx={{ maxWidth: 480 }}>
        <CardContent>
          <Typography variant="h6">{user.name}</Typography>
          <Typography>Phone: {user.phone}</Typography>
          <Typography>Blood type: {user.bloodType}</Typography>
          <Button sx={{ mt: 2 }} variant="contained">Edit Profile</Button>
        </CardContent>
      </Card>
    </Box>
  );
}

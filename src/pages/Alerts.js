import React from 'react';
import { Box, Typography, List, ListItem, ListItemText, Chip } from '@mui/material';

// Emergency Alerts / Notifications page — shows urgent requests and nearby donors
export default function Alerts() {
  const alerts = [
    { id: 1, title: 'Urgent: O- needed', location: 'City Hospital', time: '5m ago' },
    { id: 2, title: 'A+ shortage', location: 'Community Clinic', time: '30m ago' }
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" gutterBottom>Emergency Alerts</Typography>
      <List>
        {alerts.map(a => (
          <ListItem key={a.id} secondaryAction={<Chip label="High" color="error" />}>
            <ListItemText primary={a.title} secondary={`${a.location} — ${a.time}`} />
          </ListItem>
        ))}
      </List>
    </Box>
  );
}

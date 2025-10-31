import React from 'react';
import { Box, Typography, Card, CardContent, Grid } from '@mui/material';

// History / Stats page — shows past requests and simple stats (placeholder data)
export default function History() {
  const stats = { totalRequests: 124, successfulMatches: 110, donorsRegistered: 89 };
  const history = [
    { id: 1, patient: 'Aman', blood: 'B+', date: '2025-10-01', status: 'Matched' },
    { id: 2, patient: 'Saira', blood: 'O-', date: '2025-09-28', status: 'Matched' }
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" gutterBottom>History & Stats</Typography>

      <Grid container spacing={2} sx={{ mb: 2 }}>
        <Grid item xs={12} sm={4}>
          <Card>
            <CardContent>
              <Typography variant="h6">Total Requests</Typography>
              <Typography variant="h4">{stats.totalRequests}</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={4}>
          <Card>
            <CardContent>
              <Typography variant="h6">Successful Matches</Typography>
              <Typography variant="h4">{stats.successfulMatches}</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={4}>
          <Card>
            <CardContent>
              <Typography variant="h6">Donors</Typography>
              <Typography variant="h4">{stats.donorsRegistered}</Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Typography variant="h6">Recent Requests</Typography>
      {history.map(h => (
        <Card key={h.id} sx={{ mb: 1 }}>
          <CardContent>
            <Typography>{h.patient} — {h.blood} — {h.date} — {h.status}</Typography>
          </CardContent>
        </Card>
      ))}
    </Box>
  );
}

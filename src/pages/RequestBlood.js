import React from 'react';
import { Box, Typography, TextField, Button, MenuItem } from '@mui/material';
import axios from 'axios';

// Request Blood page with a form connected to backend API
export default function RequestBlood() {
  const [form, setForm] = React.useState({ name: '', hospital: '', bloodType: '', units: 1, notes: '' });

  const bloodTypes = ['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'];

  function handleChange(e) {
    const { name, value } = e.target;
    // parse numeric input for units to keep type consistent
    const newValue = name === 'units' ? (value === '' ? '' : Number(value)) : value;
    setForm(prev => ({ ...prev, [name]: newValue }));
    console.debug('Field change', name, newValue);
  }

  async function handleSubmit(e) {
    // Prevent full page reload and log event for debugging
    if (e && typeof e.preventDefault === 'function') e.preventDefault();
    console.debug('handleSubmit called, form=', form, 'event:', e?.type);

    // Basic client-side validation
    if (!form.name || !form.hospital || !form.bloodType) {
      console.warn('Validation failed: name/hospital/bloodType required', form);
      alert('Please fill name, hospital and blood type before submitting.');
      return;
    }

    // Send to backend API
    try {
  const API = process.env.REACT_APP_API_URL || `http://${window.location.hostname}:5000`;
  const response = await axios.post(`${API}/api/requests`, form);
      console.log('Request submitted:', response.data);
      alert('Blood request submitted successfully!');
      // Reset form
      setForm({ name: '', hospital: '', bloodType: '', units: 1, notes: '' });
    } catch (error) {
      console.error('Error submitting request:', error);
      alert('Failed to submit request. Please try again.');
    }
  }

  return (
    // use noValidate and handle submit via button onClick to avoid unexpected native reloads
    <Box component="form" noValidate onSubmit={handleSubmit} sx={{ p: 3, maxWidth: 600 }}>
      <Typography variant="h5" gutterBottom>Request Blood</Typography>

      <TextField fullWidth label="Requester Name" name="name" value={form.name} onChange={handleChange} sx={{ mb: 2 }} required />
      <TextField fullWidth label="Hospital / Location" name="hospital" value={form.hospital} onChange={handleChange} sx={{ mb: 2 }} required />

      <TextField select label="Blood Type" name="bloodType" value={form.bloodType} onChange={handleChange} sx={{ mb: 2 }} required>
        {bloodTypes.map(bt => (
          <MenuItem key={bt} value={bt}>{bt}</MenuItem>
        ))}
      </TextField>

      <TextField type="number" label="Units (bags)" name="units" value={form.units} onChange={handleChange} sx={{ mb: 2 }} inputProps={{ min: 1 }} required />
      <TextField fullWidth label="Notes" name="notes" value={form.notes} onChange={handleChange} multiline rows={3} sx={{ mb: 2 }} />

      {/* Use a button with explicit onClick to prevent native form submit from reloading the page in some browsers/configs */}
      <Button type="button" variant="contained" onClick={handleSubmit}>Submit Request</Button>
    </Box>
  );
}

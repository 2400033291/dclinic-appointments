import React, { useState } from "react";
import { Container, Divider, Grid, Typography } from "@mui/material";
import AppointmentForm from "./components/AppointmentForm";
import AppointmentCard from "./components/AppointmentCard";

function App() {
  const [appointments, setAppointments] = useState([]);

  const addAppointment = (appointment) => {
    setAppointments([...appointments, appointment]);
  };

  const removeAppointment = (id) => {
    setAppointments(appointments.filter((appt) => appt.id !== id));
  };

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        Book Appointment
      </Typography>
      <AppointmentForm addAppointment={addAppointment} />
      <Divider sx={{ my: 4 }} />
      <Grid container spacing={2}>
        {appointments.map((appt) => (
          <Grid item xs={12} sm={6} md={4} key={appt.id}>
            <AppointmentCard appointment={appt} removeAppointment={removeAppointment} />
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}

export default App;

import React, { useState } from "react";
import {
  Card,
  CardHeader,
  CardContent,
  CardActions,
  Typography,
  Button,
  Chip,
  Dialog,
  DialogTitle,
  DialogActions,
  Avatar,
} from "@mui/material";

const AppointmentCard = ({ appointment, removeAppointment }) => {
  const [openDialog, setOpenDialog] = useState(false);

  const handleCancel = () => setOpenDialog(true);
  const confirmCancel = () => {
    removeAppointment(appointment.id);
    setOpenDialog(false);
  };

  const doctorInitials = appointment.doctor
    ? appointment.doctor
        .split(" ")
        .map((n) => n[0])
        .join("")
    : "";

  return (
    <>
      <Card>
        <CardHeader
          avatar={<Avatar>{doctorInitials}</Avatar>}
          title={appointment.doctor}
          subheader={appointment.department}
        />
        <CardContent>
          <Typography variant="body2">
            {appointment.patientName} | {appointment.phone}
          </Typography>
          <Typography variant="body2">
            {appointment.date ? appointment.date.format("DD/MM/YYYY") : ""} at{" "}
            {appointment.time ? appointment.time.format("HH:mm") : ""}
          </Typography>
          <Chip
            label={appointment.visitType}
            color="primary"
            size="small"
            sx={{ mt: 1, mr: 1 }}
          />
          <Chip label="Booked" size="small" sx={{ mt: 1 }} />
        </CardContent>
        <CardActions>
          <Button size="small" color="error" onClick={handleCancel}>
            Cancel
          </Button>
        </CardActions>
      </Card>

      <Dialog open={openDialog} onClose={() => setOpenDialog(false)}>
        <DialogTitle>Are you sure you want to cancel this appointment?</DialogTitle>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>No</Button>
          <Button onClick={confirmCancel} color="error">
            Yes, Cancel
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default AppointmentCard;

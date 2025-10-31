// AppointmentForm.jsx
import React, { useState } from "react";
import {
  TextField,
  Grid,
  MenuItem,
  Select,
  InputLabel,
  FormControl,
  RadioGroup,
  FormControlLabel,
  Radio,
  Checkbox,
  Button,
  FormHelperText,
  Snackbar,
  Alert,
  Stack,
} from "@mui/material";
import { DatePicker, TimePicker } from "@mui/x-date-pickers";
import dayjs from "dayjs";

// Sample doctors and departments
const doctors = [
  "Dr. Rao – Cardiology",
  "Dr. Meera – Dermatology",
  "Dr. Arjun – Pediatrics",
];

const departments = ["Cardiology", "Dermatology", "Pediatrics", "General Medicine"];

const AppointmentForm = ({ addAppointment }) => {
  const [form, setForm] = useState({
    patientName: "",
    phone: "",
    email: "",
    doctor: "",
    department: "",
    date: null,
    time: null,
    visitType: "New",
    notes: "",
    consent: false,
  });

  const [errors, setErrors] = useState({});
  const [snackbarOpen, setSnackbarOpen] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!form.patientName.trim()) newErrors.patientName = "Required";
    if (!form.phone.match(/^\d{10}$/)) newErrors.phone = "Enter 10-digit phone";
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) newErrors.email = "Invalid email";
    if (!form.doctor) newErrors.doctor = "Select a doctor";
    if (!form.department) newErrors.department = "Select a department";
    if (!form.date || dayjs(form.date).isBefore(dayjs(), "day"))
      newErrors.date = "Select a future date";
    if (!form.time) newErrors.time = "Select time";
    if (!form.consent) newErrors.consent = "Consent required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (field) => (e) => {
    const value = field === "consent" ? e.target.checked : e.target.value;
    setForm({ ...form, [field]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    addAppointment({ ...form, id: Date.now() });
    setForm({
      patientName: "",
      phone: "",
      email: "",
      doctor: "",
      department: "",
      date: null,
      time: null,
      visitType: "New",
      notes: "",
      consent: false,
    });
    setErrors({});
    setSnackbarOpen(true);
  };

  const handleReset = () => {
    setForm({
      patientName: "",
      phone: "",
      email: "",
      doctor: "",
      department: "",
      date: null,
      time: null,
      visitType: "New",
      notes: "",
      consent: false,
    });
    setErrors({});
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <TextField
              label="Patient Name"
              fullWidth
              required
              value={form.patientName}
              onChange={handleChange("patientName")}
              error={!!errors.patientName}
              helperText={errors.patientName}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              label="Phone Number"
              fullWidth
              required
              value={form.phone}
              onChange={handleChange("phone")}
              error={!!errors.phone}
              helperText={errors.phone}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              label="Email"
              fullWidth
              value={form.email}
              onChange={handleChange("email")}
              error={!!errors.email}
              helperText={errors.email}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <FormControl fullWidth error={!!errors.doctor}>
              <InputLabel>Doctor</InputLabel>
              <Select value={form.doctor} onChange={handleChange("doctor")} label="Doctor">
                {doctors.map((doc) => (
                  <MenuItem key={doc} value={doc}>
                    {doc}
                  </MenuItem>
                ))}
              </Select>
              <FormHelperText>{errors.doctor}</FormHelperText>
            </FormControl>
          </Grid>
          <Grid item xs={12} sm={6}>
            <FormControl fullWidth error={!!errors.department}>
              <InputLabel>Department</InputLabel>
              <Select
                value={form.department}
                onChange={handleChange("department")}
                label="Department"
              >
                {departments.map((dep) => (
                  <MenuItem key={dep} value={dep}>
                    {dep}
                  </MenuItem>
                ))}
              </Select>
              <FormHelperText>{errors.department}</FormHelperText>
            </FormControl>
          </Grid>
          <Grid item xs={6} sm={3}>
            <DatePicker
              label="Appointment Date"
              value={form.date}
              onChange={(newValue) => setForm({ ...form, date: newValue })}
              slotProps={{
                textField: { fullWidth: true, error: !!errors.date, helperText: errors.date },
              }}
            />
          </Grid>
          <Grid item xs={6} sm={3}>
            <TimePicker
              label="Appointment Time"
              value={form.time}
              onChange={(newValue) => setForm({ ...form, time: newValue })}
              slotProps={{
                textField: { fullWidth: true, error: !!errors.time, helperText: errors.time },
              }}
            />
          </Grid>
          <Grid item xs={12}>
            <FormControl component="fieldset">
              <RadioGroup row value={form.visitType} onChange={handleChange("visitType")}>
                <FormControlLabel value="New" control={<Radio />} label="New" />
                <FormControlLabel value="Follow-up" control={<Radio />} label="Follow-up" />
              </RadioGroup>
            </FormControl>
          </Grid>
          <Grid item xs={12}>
            <TextField
              label="Symptoms / Notes"
              fullWidth
              multiline
              maxRows={4}
              value={form.notes}
              onChange={handleChange("notes")}
              inputProps={{ maxLength: 200 }}
              helperText={`${form.notes.length}/200`}
            />
          </Grid>
          <Grid item xs={12}>
            <FormControl error={!!errors.consent}>
              <FormControlLabel
                control={<Checkbox checked={form.consent} onChange={handleChange("consent")} />}
                label="I agree to clinic policies"
              />
              <FormHelperText>{errors.consent}</FormHelperText>
            </FormControl>
          </Grid>
          <Grid item xs={12}>
            <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
              <Button variant="contained" type="submit">
                Submit
              </Button>
              <Button variant="outlined" onClick={handleReset}>
                Reset
              </Button>
            </Stack>
          </Grid>
        </Grid>
      </form>

      <Snackbar
        open={snackbarOpen}
        autoHideDuration={3000}
        onClose={() => setSnackbarOpen(false)}
      >
        <Alert severity="success" sx={{ width: "100%" }}>
          Appointment booked!
        </Alert>
      </Snackbar>
    </>
  );
};

export default AppointmentForm;

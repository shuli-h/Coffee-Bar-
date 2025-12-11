import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Box, Grid, TextField, Typography, Button, Paper } from "@mui/material";
import dayjs from "dayjs";
import { LocalizationProvider, TimePicker } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";

export default function SignupForm({ onSubmit }) {
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    time: "",
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const resp = await fetch("http://localhost:4000/api/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!resp.ok) {
        const err = await resp.json().catch(() => ({}));
        throw new Error(err.error || `Request failed: ${resp.status}`);
      }

      const data = await resp.json();
      console.log("✅ success:", data);

      onSubmit?.(form);

      // איפוס הטופס וניווט לעמוד ההצלחה
      setForm({ fullName: "", phone: "", time: "" });
      navigate("/success");
    } catch (err) {
      console.error("❌ error:", err);
      alert("קרתה שגיאה בשליחה. נסי שוב.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Paper elevation={3} sx={{ mt: 3, p: { xs: 2, md: 3 }, maxWidth: 520 }}>
      <Typography
        variant="h6"
        sx={{
          fontFamily: "'Archivo', Arial, sans-serif",
          mb: 2,
          color: "#5B2C0B",
          fontWeight: 700,
        }}
      >
        Reserve a spot
      </Typography>

      <Box component="form" onSubmit={handleSubmit}>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <TextField
              fullWidth
              label="Full name"
              name="fullName"
              value={form.fullName}
              onChange={handleChange}
              required
            />
          </Grid>

          <Grid item xs={12}>
            <TextField
              fullWidth
              label="Phone"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="+972 50-123-4567"
              required
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <TimePicker
                label="Time"
                value={form.time ? dayjs(form.time, "HH:mm") : null}
                onChange={(val) =>
                  setForm((f) => ({
                    ...f,
                    time: val ? val.format("HH:mm") : "",
                  }))
                }
                minTime={dayjs().hour(6).minute(0)}
                maxTime={dayjs().hour(17).minute(0)}
                slotProps={{ textField: { fullWidth: true, required: true } }}
              />
            </LocalizationProvider>
          </Grid>

          <Grid
            item
            xs={12}
            md={6}
            sx={{ display: "flex", alignItems: "stretch" }}
          >
            <Button
              type="submit"
              variant="contained"
              fullWidth
              disabled={loading}
              sx={{
                bgcolor: "#5B2C0B",
                "&:hover": { bgcolor: "#4b2509" },
                fontFamily: "'Bebas Neue', Arial, sans-serif",
                letterSpacing: "2px",
              }}
            >
              {loading ? "Sending..." : "Send"}
            </Button>
          </Grid>
        </Grid>
      </Box>
    </Paper>
  );
}

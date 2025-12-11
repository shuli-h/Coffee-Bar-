import { Box, Paper, Typography, Button } from "@mui/material";
import { Link } from "react-router-dom";

export default function SuccessPage() {
  return (
    <Box
      sx={{
        width: "100vw",
        minHeight: "100vh",
        bgcolor: "#f3e2cf",
        display: "grid",
        placeItems: "center",
        p: { xs: 2, md: 6 },
        overflow: "hidden",
      }}
    >
      <Paper
        elevation={6}
        sx={{
          width: "min(92vw, 900px)",
          p: { xs: 3, md: 6 },
          textAlign: "center",
          borderRadius: 3,
          background: "#fff7ef",
          boxShadow: "0 12px 30px rgba(0,0,0,.12)",
        }}
      >
        <Typography
          variant="h2"
          sx={{
            fontFamily: "'Allura', cursive",
            color: "#5B2C0B",
            fontWeight: 600,
            letterSpacing: 2,
            mb: 1,
          }}
        >
          THANK YOU!
        </Typography>

        <Typography
          sx={{
            color: "#5B2C0B",
            fontSize: { xs: "1.1rem", md: "1.3rem" },
            mb: 3,
          }}
        >
          Your application has been received, we are waiting to meet you for
          coffee :)
        </Typography>

        <Button
          component={Link}
          to="/"
          variant="contained"
          sx={{
            bgcolor: "#5B2C0B",
            "&:hover": { bgcolor: "#4b2509" },
            px: 4,
            py: 1.25,
            fontFamily: "'Bebas Neue', Arial, sans-serif",
            letterSpacing: "2px",
          }}
        >
          BACK HOME
        </Button>
      </Paper>
    </Box>
  );
}

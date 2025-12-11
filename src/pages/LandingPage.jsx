import {
  Box,
  Stack,
  Typography,
  Button,
  Dialog,
  IconButton,
} from "@mui/material";
import { useState } from "react";
import CloseIcon from "@mui/icons-material/Close";
import coffeeImage from "../assets/coffeecup.png";
import coffees from "../assets/coffee-s.png";
import coffeec from "../assets/coffee-c.png";
import SignupForm from "../components/SignupForm.jsx";
import coffeemini from "../assets/coffee-a.png";

export default function LandingPage() {
  const [showForm, setShowForm] = useState(false);

  return (
    <Box
      sx={{
        minHeight: "100vh",
        width: "100vw",
        position: "relative",
        overflow: "hidden",
        backgroundColor: "#f3e2cf",
      }}
    >
      {/* --- כתמי רקע בצד שמאל --- */}
      <Box
        component="img"
        src={coffees}
        alt=""
        aria-hidden
        sx={{
          position: "absolute",
          top: { xs: -19, md: -28 },
          left: { xs: -60, md: -50 },
          width: { xs: 180, md: 240 },
          transform: { xs: "scale(3.5)", md: "scale(4)" },
          opacity: { xs: 0.7, md: 1 },
          pointerEvents: "none",
          userSelect: "none",
          zIndex: 0,
        }}
      />

      <Box
        component="img"
        src={coffeec}
        alt=""
        aria-hidden
        sx={{
          position: "absolute",
          bottom: { xs: -10, md: -60 },
          left: { xs: -90, md: -120 },
          width: { xs: 260, md: 400 },
          transform: "scale(2.5)",
          opacity: 0.95,
          pointerEvents: "none",
          userSelect: "none",
          zIndex: 1,
        }}
      />

      {/* --- האשכול הימני העליון: טבעת + תמונה --- */}
      <Box
        sx={{
          position: "absolute",
          top: { xs: -50, md: -20 },
          right: { xs: -60, md: -100 },
          width: { xs: 200, md: 460 },
          height: { xs: 220, md: 460 },
          pointerEvents: "none",
          zIndex: 1,
        }}
      >
        <Box
          component="img"
          src={coffeec}
          alt=""
          aria-hidden
          sx={{
            position: "absolute",
            top: { xs: -150, md: -115 },
            right: { xs: -110, md: -55 },
            width: { xs: "240%", md: "140%" },
            height: { xs: "240%", md: "140%" },
            objectFit: "contain",
            zIndex: 1,
            transformOrigin: "center",
            transform: { xs: "scale(1.8)", md: "scale(3)" },
          }}
        />

        <Box
          component="img"
          src={coffeeImage}
          alt="Coffee"
          sx={{
            position: "absolute",
            top: { xs: 11, md: -35 },
            right: { xs: 27, md: 20 },
            width: { xs: 200, md: 460 },
            height: { xs: 200, md: 460 },
            borderRadius: "50%",
            objectFit: "cover",
            boxShadow: 6,
            zIndex: 2,
          }}
        />
      </Box>

      {/* --- התוכן (שמאל) --- */}
      <Box
        sx={{
          maxWidth: 1200,
          mx: "auto",
          px: { xs: 3, md: 6 },
          py: { xs: 30, md: 12 },
          pr: { xs: 0, md: "32%" },
          ml: { xs: "5%", md: "15%" },
          position: "relative",
          zIndex: 2,
        }}
      >
        <Stack spacing={1} maxWidth={520}>
          <Typography
            variant="h3"
            sx={{
              fontFamily: "'Archivo', Arial, sans-serif",
              fontWeight: 600,
              textTransform: "uppercase",
              letterSpacing: "0.5px",
              color: "#5B2C0B",
              fontSize: { xs: "2rem", sm: "2.3rem", md: "3rem" },
              lineHeight: { xs: 1.3, md: 1.08 },
            }}
          >
            Start your day
            <br />
            with a good
          </Typography>

          <Typography
            variant="h3"
            sx={{
              fontFamily: "'Allura', cursive",
              fontSize: { xs: "4rem", md: "6rem" },
              lineHeight: 1,
              color: "#8B4513",
              mt: 0.5,
              WebkitTextStroke: "0.6px #8B4513",
              textShadow: "0 0 0.6px #8B4513, 0 0 0.6px #8B4513",
            }}
          >
            coffee
          </Typography>

          <Typography
            variant="body1"
            sx={{
              fontFamily:
                "'Roboto', system-ui, -apple-system, Segoe UI, Arial, sans-serif",
              color: "#5B2C0B",
              mt: 0.5,
              fontSize: { xs: "1.5rem", md: "1.1rem" },
            }}
          >
            We&apos;re open daily from{" "}
            <Box
              component="span"
              sx={{ display: { xs: "block", md: "inline" } }}
            >
              6am to 5pm
            </Box>
          </Typography>

          {/* --- כתם קטן מתחת לכוס --- */}
          <Box
            component="img"
            src={coffeemini}
            alt=""
            aria-hidden
            sx={{
              position: "absolute",
              bottom: { xs: 50, md: -110 },
              right: { xs: -170, md: -15 },
              width: { xs: 520, md: 1100 },
              transform: "rotate(-8deg)",
              opacity: 0.9,
              mixBlendMode: "multiply",
              pointerEvents: "none",
              userSelect: "none",
              zIndex: 1,
            }}
          />

          {/* פתיחה/סגירה של הטופס */}
          <Button
            variant="contained"
            onClick={() => setShowForm((s) => !s)}
            sx={{
              alignSelf: "flex-start",
              mt: 2,
              px: 4,
              py: 1,
              bgcolor: "#5B2C0B",
              "&:hover": { bgcolor: "#4b2509" },
              border: "2px solid #3a1f08",
              boxShadow: "2px 2px 0px #00000040",
              fontFamily: "'Bebas Neue', Arial, sans-serif",
              letterSpacing: "2px",
              fontSize: "1.5rem",
            }}
          >
            ORDER NOW
          </Button>
        </Stack>
      </Box>

      {/* --- פופ-אפ טופס הרשמה --- */}
      <Dialog
        open={showForm}
        onClose={() => setShowForm(false)}
        maxWidth="sm"
        fullWidth
        keepMounted
        PaperProps={{
          sx: {
            borderRadius: 3,
            p: { xs: 1.5, md: 2 },
            bgcolor: "#fffdf8",
          },
        }}
      >
        {/* כפתור סגירה בפינה */}
        <IconButton
          aria-label="close"
          onClick={() => setShowForm(false)}
          sx={{ position: "absolute", right: 8, top: 8 }}
        >
          <CloseIcon />
        </IconButton>

        {/* הטופס עצמו */}
        <SignupForm
          onSubmit={(form) => {
            console.log("Reservation form:", form);
            alert(`נרשמת בהצלחה, ${form.fullName}!`);
            setShowForm(false);
          }}
        />
      </Dialog>
    </Box>
  );
}

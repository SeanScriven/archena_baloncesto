import React, { useState } from "react";
import {
  Box,  
  Paper,
  TextField,
  Button,
  Typography,
  Divider,
  FormControlLabel,
  Checkbox,
  Link
} from "@mui/material";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import InfoIcon from "@mui/icons-material/Info";
import esLocale from "date-fns/locale/es";
import { useTranslation } from "react-i18next";

function Inscripciones() {
  const { t } = useTranslation();

  const [dob, setDob] = useState(null);
  const [showRecoveryForm, setShowRecoveryForm] = useState(false);

  return (
    <LocalizationProvider dateAdapter={AdapterDateFns} adapterLocale={esLocale}>
      <Box sx={{ py: 5, px: { xs: 2, md: 5 } }}>
        {/* Page Title aligned left */}
        <Typography variant="h4" gutterBottom align="left" sx={{ mb: 4 }}>
          {t('inscripciones.title')}
        </Typography>

        <Paper
          elevation={3}
          sx={{
            p: 2,
            mb: 4,
            border: "1px solid #ddd",
            backgroundColor: "#fff",
            display: "flex",
            flexDirection: { xs: "column", md: "row" }, // responsive
            alignItems: { xs: "center", md: "center" },
            gap: 2,
            textAlign: { xs: "center", md: "left" }
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0
            }}
          >
            <InfoIcon sx={{ color: "secondary.main", fontSize: '1.5rem' }} />
          </Box>
          <Typography variant="body1" color="primary.main" fontWeight={700}>
            {t('inscripciones.note')}
          </Typography>
        </Paper>

        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            gap: { xs: 4, md: 2 },
            alignItems: "stretch",
          }}
        >
          {/* Login Form */}
          <Box sx={{ p: 3, flex: 1 }}>
            <Typography variant="h5" gutterBottom color={'primary.main'}>
              {t('inscripciones.login.title')}
            </Typography>
            <Typography
              variant="body2"
              color="text.disabled"
              sx={{ mb: 2 }}
            >
              {t('inscripciones.login.subtitle')}
            </Typography>
            {showRecoveryForm ?
              <>
                <Typography variant="body2" color="text.disabled" gutterBottom>
                  {t('inscripciones.login.forgottenPassword.subtitle')}
                </Typography>
                <TextField
                  fullWidth
                  label={t('inscripciones.login.forgottenPassword.placeholders.email')}
                  margin="normal"
                />
                <Link
                  href="#"
                  variant="body2"
                  onClick={(e) => {
                    e.preventDefault();
                    setShowRecoveryForm(false);
                  }}
                  sx={{ mt: 2 }}
                >
                  {t('inscripciones.login.forgottenPassword.returnLink')}
                </Link>
                <Button
                  fullWidth
                  variant="contained"
                  color="secondary"
                  sx={{ mt: 2 }}
                >
                  {t('inscripciones.login.forgottenPassword.button')}
                </Button>
              </>
              : <>
              <TextField fullWidth label={t('inscripciones.login.placeholders.email')} margin="normal" />
              <TextField
                fullWidth
                label={t('inscripciones.login.placeholders.password')}
                type="password"
                margin="normal"
              />
              <Link
                href="#"
                variant="body2"
                onClick={(e) => {
                  e.preventDefault();
                  setShowRecoveryForm(true);
                }}
              >
                {t('inscripciones.login.forgottenPassword.link')}
              </Link>
              <Button
                fullWidth
                variant="contained"
                color="secondary"
                sx={{ mt: 2 }}
              >
                {t('inscripciones.login.button')}
              </Button>
            </>
            }
          </Box>

          <Divider
            orientation="vertical"
            flexItem
            sx={{
              display: { xs: "none", md: "flex" },
              mx: 3,
              bgcolor: "grey.300",
            }}
          />

          {/* Register Form */}
          <Paper elevation={0} sx={{ p: 3, flex: 1 }}>
            <Typography variant="h5" gutterBottom color={'primary.main'}>
              {t('inscripciones.register.title')}
            </Typography>
            <Typography
              variant="body2"
              color="text.disabled"
              sx={{ mb: 2 }}
            >
              {t('inscripciones.register.subtitle')}
            </Typography>
            <TextField fullWidth label={t('inscripciones.register.placeholders.name')} margin="normal" />
            <TextField fullWidth label={t('inscripciones.register.placeholders.surname1')} margin="normal" />
            <TextField fullWidth label={t('inscripciones.register.placeholders.surname2')} margin="normal" />
            <DatePicker
              value={dob}
              onChange={(newValue) => setDob(newValue)}
              label={t('inscripciones.register.placeholders.dob')}
              slotProps={{
                textField: {
                  sx: {
                    width: '100%',
                    marginTop: 2,
                    marginBottom: 1,
                    "& .MuiPickersOutlinedInput-root .MuiPickersOutlinedInput-notchedOutline": {
                      border: "1px solid #bdbdbd",
                      borderRadius: "4px"
                    },
                    "& .MuiPickersOutlinedInput-root:hover .MuiPickersOutlinedInput-notchedOutline": {
                      border: "1px solid #bdbdbd",
                      borderRadius: "4px"
                    },
                    "& .MuiPickersOutlinedInput-root.Mui-focused .MuiPickersOutlinedInput-notchedOutline": {
                      border: "2px solid #bdbdbd !important",
                      borderRadius: "4px"
                    },
                    "& .MuiPickersOutlinedInput-root": {
                      color: "#031838"
                    }
                  }
                },
                popper: {
                  sx: {
                    "& .MuiPickersDay-root": {
                      color: "#031838"
                    },
                    "& .MuiPickersDay-root.Mui-selected": {
                      backgroundColor: "#007788 !important",
                      color: "white"
                    },
                    "& .MuiPickersDay-root:hover": {
                      backgroundColor: "#bdbdbd"
                    },
                    "& .MuiPickersDay-root.MuiPickersDay-outsideMonth": {
                      color: "#bdbdbd"
                    },
                    "& .MuiPickersCalendarHeader-label": {
                      color: "#031838"
                    },
                    "& .MuiYearCalendar-button": {
                      color: "#031838"
                    },
                    "& .MuiYearCalendar-button.Mui-selected": {
                      color: "#fff",
                      backgroundColor: "#007788"
                    },
                    "& .MuiYearCalendar-button:hover": {
                      backgroundColor: "#bdbdbd"
                    }
                  }
                }
              }} 
            />
            <TextField fullWidth label={t('inscripciones.register.placeholders.email')} type="email" margin="normal" />
            <FormControlLabel
              control={<Checkbox color="secondary" />}
              label={t('inscripciones.register.accept')}             
            />
            <Button
              fullWidth
              variant="contained"
              color="secondary"
              sx={{ mt: 2 }}
            >
              {t('inscripciones.register.button')}
            </Button>
          </Paper>
        </Box>
      </Box>
    </LocalizationProvider>
  );
}

export default Inscripciones;
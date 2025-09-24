import React from "react";
import { Box, Container, Grid, Typography, IconButton } from "@mui/material";
import { Link } from "react-router-dom";
import InstagramIcon from "@mui/icons-material/Instagram";
import FacebookIcon from "@mui/icons-material/Facebook";
import TwitterIcon from "@mui/icons-material/Twitter";
import { useTheme } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useTranslation } from "react-i18next";

function Footer() {
  const theme = useTheme();
  const { t } = useTranslation();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: "primary.main",
        color: "white",
        py: 3,
        mt: "auto",
      }}
    >
      <Container maxWidth="xl">
        {isMobile ? (
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "left",
              gap: 2,
            }}
          >
            <Link to="/">
              <img
                src="/img/unionArchena.jpg"
                alt="Unión Baloncesto Archena Logo"
                style={{ height: 120 }}
              />
            </Link>

            <Box sx={{ textAlign: "center" }}>
              <Typography variant="h6" gutterBottom>
                {t('title')}
              </Typography>
              <Typography variant="body2">
                {t('footer.address1')}<br />
                {t('footer.address2')}
              </Typography>
            </Box>

            <Box sx={{ display: "flex", justifyContent: "center", gap: 1 }}>
              <IconButton
                color="inherit"
                component="a"
                href="https://instagram.com/YOUR_ACCOUNT"
                target="_blank"
              >
                <InstagramIcon />
              </IconButton>
              <IconButton
                color="inherit"
                component="a"
                href="https://facebook.com/YOUR_ACCOUNT"
                target="_blank"
              >
                <FacebookIcon />
              </IconButton>
              <IconButton
                color="inherit"
                component="a"
                href="https://twitter.com/YOUR_ACCOUNT"
                target="_blank"
              >
                <TwitterIcon />
              </IconButton>
            </Box>
          </Box>
        ) : (
          <Grid container alignItems="center" justifyContent="space-between">
            <Grid>
              <Typography variant="h6" gutterBottom>
                {t('title')}
              </Typography>
              <Typography variant="body2">
                {t('footer.address1')}<br />
                {t('footer.address2')}
              </Typography>
            </Grid>

            <Grid sx={{ display: "flex", alignItems: "center", gap: 10 }}>
              <Grid
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  textAlign: "center",
                }}
              >
                <Typography variant="body1" sx={{ mb: 1 }}>
                  {t('footer.follow')}
                </Typography>
                <Box sx={{ display: "flex", gap: 1 }}>
                  <IconButton
                    color="inherit"
                    component="a"
                    href="https://www.instagram.com/uba.archena/"
                    target="_blank"
                  >
                    <InstagramIcon />
                  </IconButton>
                  <IconButton
                    color="inherit"
                    component="a"
                    href="https://www.facebook.com/unionbaloncestoarchena"
                    target="_blank"
                  >
                    <FacebookIcon />
                  </IconButton>
                  <IconButton
                    color="inherit"
                    component="a"
                    href="https://x.com/ubarchena"
                    target="_blank"
                  >
                    <TwitterIcon />
                  </IconButton>
                </Box>
              </Grid>

              <Grid
                sx={{
                  display: "flex",
                  justifyContent: "flex-end",
                }}
              >
                <Link to="/">
                  <img
                    src="/img/unionArchena.jpg"
                    alt="Unión Baloncesto Archena Logo"
                    style={{ height: 120 }}
                  />
                </Link>
              </Grid>
            </Grid>
          </Grid>
        )}
      </Container>
    </Box>
  );
}

export default Footer;
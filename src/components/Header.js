import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Button,
  Typography,
  Box,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemText,
  useMediaQuery,
  Divider
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import { Link } from "react-router-dom";
import { useTheme } from "@mui/material/styles";
import { useTranslation } from "react-i18next";

function Header() {
  const theme = useTheme();
  const { t } = useTranslation();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const [drawerOpen, setDrawerOpen] = useState(false);

  const toggleDrawer = (open) => () => {
    setDrawerOpen(open);
  };

  return (
    <>
      <AppBar position="static">
        <Toolbar sx={{ justifyContent: "space-between" }}>
          {isMobile ? (
            <>
              {/* Left: Hamburger menu */}
              <IconButton
                color="inherit"
                edge="start"
                onClick={toggleDrawer(true)}
              >
                <MenuIcon />
              </IconButton>

              {/* Center: Logo + Title */}
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  flexGrow: 1,
                  justifyContent: "center",
                }}
              >
                <Button
                  component={Link}
                  to="/"
                  sx={{
                    textTransform: "none",
                    color: "inherit",
                    display: "flex",
                    alignItems: "center",
                  }}
                >
                  <img
                    src="/img/unionArchena.jpg"
                    alt="Unión Baloncesto Archena Logo"
                    style={{ height: 40, marginRight: 12 }}
                  />
                  <Typography variant="h6" component="div">
                    {t('title')}
                  </Typography>
                </Button>
              </Box>
            </>
          ) : (
            <>
              {/* Left: Logo + Title */}
              <Box sx={{ display: "flex", alignItems: "center", flexGrow: 1 }}>
                <Button
                  component={Link}
                  to="/"
                  sx={{
                    textTransform: "none",
                    color: "inherit",
                    display: "flex",
                    alignItems: "center",
                  }}
                >
                  <img
                    src="/img/unionArchena.jpg"
                    alt="Unión Baloncesto Archena Logo"
                    style={{ height: 70, marginRight: 12 }}
                  />
                  <Typography variant="h6" component="div">
                    {t('title')}
                  </Typography>
                </Button>
              </Box>
              {/* Right: Navigation */}
              <Box sx={{ display: "flex", gap: 2 }}>
                <Button color="inherit" component={Link} to="/inscripciones">
                  {t('header.nav.inscriptions')}
                </Button>
              </Box>
            </>
          )}
        </Toolbar>
      </AppBar>
      {/* Drawer for mobile */}
      <Drawer anchor="left" open={drawerOpen} onClose={toggleDrawer(false)}>
        <Box
          sx={{
            width: 250,
            display: "flex",
            flexDirection: "column",
            height: "100%",
            bgcolor: "secondary.main",
            color: "primary.main"
          }}
          role="presentation"
          onClick={toggleDrawer(false)}
          onKeyDown={toggleDrawer(false)}
        >
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              p: 2,
            }}
          >
            <Typography variant="h6" color="text.primary">{t('header.nav.more')}</Typography>
            <IconButton onClick={toggleDrawer(false)}>
              <CloseIcon sx={{ color: "text.primary" }} />
            </IconButton>
          </Box>
          <Divider sx={{ bgcolor: "background.default" }}/>
          <List>
            <ListItem button component={Link} to="/inscripciones">
              <ListItemText primary={t('header.nav.inscriptions')} sx={{ color: "primary.main" }} />
            </ListItem>
          </List>
        </Box>
      </Drawer>
    </>
  );
}

export default Header;
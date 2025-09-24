import React from "react";
import { Box, Container, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";

function Home() {
  const { t } = useTranslation();

  return (
    <Box
      sx={{
        position: "relative",
        minHeight: "80vh", // keeps the nice size you liked
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "white",
        textAlign: "center",
        backgroundImage: "url('/img/archenaCrowd.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          bgcolor: "rgba(0, 0, 0, 0.4)", // semi-transparent overlay
          zIndex: 1,
        }}
      />
      <Container sx={{ position: "relative", zIndex: 2 }}>
        <Typography variant="h3" gutterBottom color={'text.primary'}>
          {t('home.title')}
        </Typography>
      </Container>
    </Box>
  );
}

export default Home;
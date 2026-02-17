import React from "react";
import { Box, Typography, Paper } from "@mui/material";
import { motion } from "framer-motion";
import sitemap from "../assets/projects/sitemap.jpeg";
import wireframe from "../assets/projects/wireframe.jpeg";
import ui from "../assets/projects/ui.jpeg";
import tracking from "../assets/projects/tracking.jpeg";


const CaseStudy = () => {
  return (
    <Paper
      component={motion.section}
      elevation={0}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      sx={{ p: 4, my: 6, background: "transparent" }}
    >
      <Typography variant="h2" align="center" gutterBottom>
        Laundry Service App – Case Study
      </Typography>

      <Box sx={{ maxWidth: 900, mx: "auto", display: "flex", flexDirection: "column", gap: 4 }}>

        <Typography variant="h5">Overview</Typography>
        <Typography>
          Designed a user-centered mobile application to simplify laundry booking,
          pickup scheduling, and order tracking. The goal was to create a clean
          and intuitive experience for users.
        </Typography>

        <Typography variant="h5">Problem</Typography>
        <Typography>
          Many local laundry services lack a structured digital platform for booking
          and tracking orders. Users often face difficulty scheduling pickups and
          checking order status.
        </Typography>

        <Typography variant="h5">Design Process</Typography>
<Typography>
  • Created sitemap and user flow  
  • Designed paper wireframes  
  • Built high-fidelity UI in Figma  
  • Added chat and tracking features  
</Typography>

<Typography variant="h5" sx={{ mt: 4 }}>Sitemap</Typography>
<Box
  component="img"
  src={sitemap}
  alt="Laundry App Sitemap"
  sx={{
    width: "100%",
    maxWidth: 650,
    height: "auto",
    borderRadius: "12px",
    marginTop: "16px",
    marginBottom: "24px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    mx: "auto",
    display: "block",
  }}
/>
<Typography variant="caption" align="center" sx={{ display: 'block', color: 'text.secondary', mb: 2 }}>
  Information architecture outlining main screens and navigation.
</Typography>

<Typography variant="h5" sx={{ mt: 4 }}>Wireframes</Typography>
<Box
  component="img"
  src={wireframe}
  alt="Laundry Wireframes"
  sx={{
    width: "100%",
    maxWidth: 650,
    height: { xs: "auto", md: 420 },
    objectFit: "contain",
    borderRadius: "12px",
    marginTop: "16px",
    marginBottom: "24px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    mx: "auto",
    display: "block",
  }}
/>
<Typography variant="caption" align="center" sx={{ display: 'block', color: 'text.secondary', mb: 2 }}>
  Low-fidelity paper wireframes used to validate layout and user flow.
</Typography>

<Typography variant="h5" sx={{ mt: 4 }}>UI Design</Typography>
<Box
  component="img"
  src={ui}
  alt="Laundry UI Design"
  sx={{
    width: "100%",
    maxWidth: 650,
    height: { xs: "auto", md: 420 },
    objectFit: "contain",
    borderRadius: "12px",
    marginTop: "16px",
    marginBottom: "24px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    mx: "auto",
    display: "block",
  }}
/>
<Typography variant="caption" align="center" sx={{ display: 'block', color: 'text.secondary', mb: 2 }}>
  High-fidelity UI screens designed in Figma showcasing core flows.
</Typography>

<Typography variant="h5" sx={{ mt: 4 }}>Tracking</Typography>
<Box
  component="img"
  src={tracking}
  alt="Laundry Order Tracking"
  sx={{
    width: "100%",
    maxWidth: 650,
    height: { xs: "auto", md: 420 },
    objectFit: "contain",
    borderRadius: "12px",
    marginTop: "16px",
    marginBottom: "24px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    mx: "auto",
    display: "block",
  }}
/> 
<Typography variant="caption" align="center" sx={{ display: 'block', color: 'text.secondary', mb: 2 }}>
  Order tracking interface with real-time status and chat support.
</Typography>


        <Typography variant="h5">Outcome</Typography>
        <Typography>
          Delivered a structured booking flow, clear navigation, and improved
          usability through tracking and chat support features.
        </Typography>

      </Box>
    </Paper>
  );
};

export default CaseStudy;

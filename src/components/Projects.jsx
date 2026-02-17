import React, { useState } from "react";
import {
  Typography,
  Paper,
  Box,
  useTheme,
  useMediaQuery,
  Collapse,
  Button,
  Card,
  CardMedia,
  CardContent,
  CardActions,
} from "@mui/material";
import Carousel from "./Carousel";
import staysync from "../assets/projects/Stay_Sync.jpg";
import onlineshoping from "../assets/projects/online_shopping_app.png";
import laundryServices from "../assets/projects/Laundry Services.jpeg";
import intruderDetection from "../assets/projects/intruderDetection.jpg";
// import heartDiseaseImg from "../assets/projects/Heart_Disease_Prediction2.png";
import { FaGithub } from "react-icons/fa";
import { motion } from "framer-motion";

const projectsData = [
  {
    id: 1,
    title: "Laundry Service Mobile App",
   description:
  "Designed a user-centered mobile application concept for a laundry service to streamline booking, pickup scheduling, and order tracking. Created detailed information architecture and user flows, followed by low-fidelity paper wireframes to define layout and navigation. Developed high-fidelity UI screens in Figma, incorporating features such as secure login, service selection, real-time chat support, and order status tracking to enhance usability and improve overall customer experience.",

    image: laundryServices,
    // link: "https://github.com/DurgaManohar-15/StaySync",
  },
{
  id: 2,
  title: "Intruder Detection System – ML & IoT",
  description:
    "Developed an intruder detection system using Machine Learning and IoT to enhance security monitoring. Integrated IoT sensors to detect unauthorized movement and implemented a basic ML model for activity classification. Designed a simple interface to display real-time alerts and system status. The system processes sensor data continuously and sends notifications upon detecting suspicious activity, improving security response efficiency.",
  
  image: intruderDetection,
  // link: "https://github.com/your-github-link",
},

 /*  {
    id: 3,
    title: "Online Shopping App",
    description:
  "Built an IoT-based intruder detection system integrated with a Machine Learning model to enhance real-time security monitoring. Implemented motion detection using sensors and developed a Python-based system to analyze input data and trigger alerts upon detecting unauthorized activity. Designed a basic monitoring interface to display system status and notifications, improving practical understanding of AI-driven security solutions and real-time data processing.",

    link: "https://github.com/DurgaManohar-15/onlineshoping",
  }, */
 
];

const Projects = () => {
  const theme = useTheme();
  const isMdUp = useMediaQuery(theme.breakpoints.up("md"));
  const [expanded, setExpanded] = useState({});

  const handleExpand = (id) => {
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  let carouselHeight;

  if (isMdUp) {
    carouselHeight = 670;
  }

  return (
    <Paper
      elevation={0}
      component={motion.div}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      sx={{
        p: { xs: 2, md: 4 },
        my: 4,
        background: "transparent",
        border: "none",
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.7 }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        <Typography variant="h2" component="h2" gutterBottom align="center">
          My Projects
        </Typography>
      </motion.div>
      {isMdUp ? (
        <Box
          sx={{
            mt: 4,
            maxWidth: { md: 800 },
            mx: "auto",
          }}
        >
          <Carousel items={projectsData} baseHeight={carouselHeight} />
        </Box>
      ) : (
        <Box
          sx={{
            mt: 2,
            display: "flex",
            flexDirection: "column",
            gap: 2,
            maxWidth: 500,
            mx: "auto",
          }}
        >
          {projectsData.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.5 }}
              transition={{ duration: 0.5, delay: idx * 0.1 + 0.2 }}
              style={{ width: "100%" }}
            >
              <motion.div
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
              >
                <Card
                  sx={{
                    borderRadius: 4,
                    boxShadow: 3,
                    background:
                      theme.palette.mode === "dark" ? "#232b3b" : "#f8fafc",
                    border: (theme) =>
                      `1.5px solid ${
                        theme.palette.mode === "dark"
                          ? theme.palette.primary.main
                          : "#e0e7ef"
                      }`,
                    overflow: "hidden",
                  }}
                >
                  <CardMedia
                    component="img"
                    image={project.image}
                    alt={project.title}
                    sx={{
                      width: "100%",
                      height: 140,
                      objectFit: "contain",
                      background: "#fff",
                      cursor: "pointer",
                    }}
                    onClick={() => handleExpand(project.id)}
                  />
                  <CardContent
                    sx={{
                      pb: 1,
                      pt: 2,
                      textAlign: "center",
                      cursor: "pointer",
                    }}
                    onClick={() => handleExpand(project.id)}
                  >
                    <Typography variant="h6" fontWeight={600} gutterBottom>
                      {project.title}
                    </Typography>
                  </CardContent>
                  <Collapse
                    in={!!expanded[project.id]}
                    timeout="auto"
                    unmountOnExit
                  >
                    <CardContent sx={{ pt: 0, textAlign: "center" }}>
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{ mb: 2 }}
                      >
                        {project.description}
                      </Typography>
                      <CardActions sx={{ justifyContent: "center", pb: 2 }}>
                        <Button
                          size="small"
                          href={project.link}
                          target="_blank"
                          startIcon={<FaGithub />}
                          variant="outlined"
                          color="primary"
                        >
                          View Project
                        </Button>
                      </CardActions>
                    </CardContent>
                  </Collapse>
                </Card>
              </motion.div>
            </motion.div>
          ))}
        </Box>
      )}
    </Paper>
  );
};

export default Projects;

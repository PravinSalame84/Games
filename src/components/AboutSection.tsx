import { motion } from 'framer-motion';

import {
  Box,
  Button,
  Chip,
  Container,
  Grid,
  Paper,
  Stack,
  Typography,
} from '@mui/material';

import PsychologyRoundedIcon from '@mui/icons-material/PsychologyRounded';
import AutoAwesomeRoundedIcon from '@mui/icons-material/AutoAwesomeRounded';
import SchoolRoundedIcon from '@mui/icons-material/SchoolRounded';
import WorkspacePremiumRoundedIcon from '@mui/icons-material/WorkspacePremiumRounded';
import GroupsRoundedIcon from '@mui/icons-material/GroupsRounded';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';

const highlights = [
  {
    icon: PsychologyRoundedIcon,
    title: 'Brain Development',
    desc: 'Improve concentration, visualization, memory retention, and mental agility.',
  },
  {
    icon: AutoAwesomeRoundedIcon,
    title: 'Creative Learning',
    desc: 'Interactive and engaging activities that make learning exciting for children.',
  },
  {
    icon: SchoolRoundedIcon,
    title: 'Expert Mentorship',
    desc: 'Experienced instructors guiding every student personally.',
  },
  {
    icon: WorkspacePremiumRoundedIcon,
    title: 'Olympiad Training',
    desc: 'Advanced Vedic Maths and analytical thinking programs.',
  },
  {
    icon: GroupsRoundedIcon,
    title: 'Supportive Environment',
    desc: 'A positive atmosphere that builds confidence and self-expression.',
  },
];

export default function AboutSection() {
  return (
    <Box
      sx={{
        position: 'relative',
        overflow: 'hidden',
        py: {
          xs: 10,
          md: 16,
        },
        background:
          'linear-gradient(180deg,#020617 0%,#0f172a 45%,#020617 100%)',
      }}
    >
      {/* PREMIUM GLOW */}
      <Box
        sx={{
          position: 'absolute',
          top: -150,
          left: -100,
          width: 500,
          height: 500,
          borderRadius: '50%',
          background: 'rgba(250,204,21,0.10)',
          filter: 'blur(120px)',
        }}
      />

      <Box
        sx={{
          position: 'absolute',
          bottom: -200,
          right: -120,
          width: 600,
          height: 600,
          borderRadius: '50%',
          background: 'rgba(37,99,235,0.12)',
          filter: 'blur(140px)',
        }}
      />

      {/* GRID OVERLAY */}
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
          maskImage:
            'radial-gradient(circle at center, black, transparent 90%)',
        }}
      />

      <Container
        maxWidth="xl"
        sx={{
          position: 'relative',
          zIndex: 2,
        }}
      >
        <Grid
          container
          spacing={{
            xs: 8,
            lg: 10,
          }}
          alignItems="center"
        >
          {/* LEFT SIDE */}
          <Grid item xs={12} lg={6}>
            <motion.div
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <Chip
                label="About Our Academy"
                sx={{
                  height: 48,
                  px: 2,
                  borderRadius: '999px',
                  fontWeight: 700,
                  color: '#fde68a',
                  fontSize: '0.95rem',
                  background: 'rgba(255,255,255,0.06)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  backdropFilter: 'blur(14px)',

                  '& .MuiChip-label': {
                    px: 1,
                  },
                }}
              />

              <Typography
                variant="h2"
                sx={{
                  mt: 5,
                  fontWeight: 900,
                  lineHeight: 1,
                  letterSpacing: '-0.05em',
                  fontSize: {
                    xs: '3rem',
                    sm: '4rem',
                    md: '5.5rem',
                  },
                  color: '#fff',
                }}
              >
                New Era
                <Box
                  component="span"
                  sx={{
                    display: 'block',
                    mt: 1,
                    background:
                      'linear-gradient(90deg,#fde68a 0%,#facc15 50%,#f59e0b 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  The Kids Abacus
                </Box>
              </Typography>

              <Typography
                sx={{
                  mt: 5,
                  color: 'rgba(255,255,255,0.72)',
                  fontSize: {
                    xs: '1rem',
                    md: '1.1rem',
                  },
                  lineHeight: 2,
                  maxWidth: 720,
                }}
              >
                New Era The Kids Abacus is one of Nagpur’s leading brain
                development academies focused on Abacus, Vedic Maths, memory
                enhancement, and mental arithmetic training for children.
              </Typography>

              <Typography
                sx={{
                  mt: 4,
                  color: 'rgba(255,255,255,0.68)',
                  fontSize: {
                    xs: '0.98rem',
                    md: '1.05rem',
                  },
                  lineHeight: 2,
                  maxWidth: 720,
                }}
              >
                Our scientifically designed programs help students improve
                concentration, confidence, visualization, creativity, and
                analytical thinking through engaging and interactive learning
                methods.
              </Typography>

              {/* CTA BUTTONS */}
              <Stack
                direction={{
                  xs: 'column',
                  sm: 'row',
                }}
                spacing={3}
                sx={{
                  mt: 6,
                }}
              >
                <Button
                  variant="contained"
                  endIcon={<ArrowForwardRoundedIcon />}
                  sx={{
                    height: 62,
                    px: 5,
                    borderRadius: '999px',
                    textTransform: 'none',
                    fontWeight: 700,
                    fontSize: '1rem',
                    color: '#000',
                    background:
                      'linear-gradient(135deg,#facc15 0%,#f59e0b 100%)',
                    boxShadow: '0 20px 60px rgba(250,204,21,0.25)',

                    '&:hover': {
                      transform: 'translateY(-3px)',
                      boxShadow: '0 30px 80px rgba(250,204,21,0.35)',
                    },
                  }}
                >
                  Explore Courses
                </Button>

                <Button
                  variant="outlined"
                  sx={{
                    height: 62,
                    px: 5,
                    borderRadius: '999px',
                    textTransform: 'none',
                    fontWeight: 700,
                    fontSize: '1rem',
                    color: '#fff',
                    border: '1px solid rgba(255,255,255,0.12)',
                    background: 'rgba(255,255,255,0.04)',
                    backdropFilter: 'blur(12px)',

                    '&:hover': {
                      border: '1px solid rgba(255,255,255,0.2)',
                      background: 'rgba(255,255,255,0.08)',
                    },
                  }}
                >
                  Contact Us
                </Button>
              </Stack>
            </motion.div>
          </Grid>

          {/* RIGHT SIDE */}
          <Grid item xs={12} lg={6}>
            <Grid container spacing={3}>
              {highlights.map((item, index) => {
                const Icon = item.icon;

                return (
                  <Grid item xs={12} sm={6} key={item.title}>
                    <motion.div
                      initial={{ opacity: 0, y: 40 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.5,
                        delay: index * 0.08,
                      }}
                      whileHover={{
                        y: -8,
                      }}
                    >
                      <Paper
                        elevation={0}
                        sx={{
                          position: 'relative',
                          overflow: 'hidden',
                          height: '100%',
                          minHeight: 260,
                          p: 4,
                          borderRadius: '32px',
                          background: 'rgba(255,255,255,0.05)',
                          border: '1px solid rgba(255,255,255,0.08)',
                          backdropFilter: 'blur(18px)',
                          transition: 'all 0.4s ease',

                          '&:hover': {
                            background: 'rgba(255,255,255,0.08)',
                            border: '1px solid rgba(250,204,21,0.18)',
                            boxShadow: '0 30px 80px rgba(250,204,21,0.12)',
                          },
                        }}
                      >
                        {/* GLOW */}
                        <Box
                          sx={{
                            position: 'absolute',
                            top: -80,
                            right: -80,
                            width: 220,
                            height: 220,
                            borderRadius: '50%',
                            background: 'rgba(250,204,21,0.08)',
                            filter: 'blur(80px)',
                          }}
                        />

                        {/* ICON */}
                        <Box
                          sx={{
                            width: 76,
                            height: 76,
                            borderRadius: '26px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            background:
                              'linear-gradient(135deg,#facc15 0%,#f59e0b 100%)',
                            color: '#000',
                            boxShadow: '0 20px 40px rgba(250,204,21,0.25)',
                          }}
                        >
                          <Icon
                            sx={{
                              fontSize: 36,
                            }}
                          />
                        </Box>

                        <Typography
                          sx={{
                            mt: 4,
                            color: '#fff',
                            fontWeight: 800,
                            fontSize: {
                              xs: '1.4rem',
                              md: '1.6rem',
                            },
                          }}
                        >
                          {item.title}
                        </Typography>

                        <Typography
                          sx={{
                            mt: 2,
                            color: 'rgba(255,255,255,0.68)',
                            lineHeight: 1.9,
                            fontSize: '1rem',
                          }}
                        >
                          {item.desc}
                        </Typography>

                        <Box
                          sx={{
                            mt: 4,
                            width: 80,
                            height: 4,
                            borderRadius: '999px',
                            background:
                              'linear-gradient(90deg,#facc15,#f59e0b)',
                          }}
                        />
                      </Paper>
                    </motion.div>
                  </Grid>
                );
              })}
            </Grid>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}

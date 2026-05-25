import { motion } from 'framer-motion';

import {
  Box,
  Button,
  Chip,
  Container,
  Grid,
  Stack,
  Typography,
  Avatar,
  Paper,
} from '@mui/material';

import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import PhoneRoundedIcon from '@mui/icons-material/PhoneRounded';
import AccessTimeRoundedIcon from '@mui/icons-material/AccessTimeRounded';
import EmojiEventsRoundedIcon from '@mui/icons-material/EmojiEventsRounded';

const stats = [
  { value: '500+', label: 'Students Trained' },
  { value: '10+', label: 'Years Experience' },
  { value: '98%', label: 'Success Rate' },
  { value: '4.9★', label: 'Google Rating' },
];

const features = [
  'Brain Development',
  'Mental Maths',
  'Memory Boosting',
  'Confidence Building',
];

export default function Hero() {
  return (
    <Box
      sx={{
        position: 'relative',
        overflow: 'hidden',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        background:
          'radial-gradient(circle at top left, rgba(250,204,21,0.12), transparent 30%), radial-gradient(circle at bottom right, rgba(59,130,246,0.18), transparent 35%), linear-gradient(135deg, #020617 0%, #0f172a 45%, #111827 100%)',
      }}
    >
      {/* PREMIUM GRID */}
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

      {/* GLOW EFFECTS */}
      <Box
        sx={{
          position: 'absolute',
          top: -200,
          left: -100,
          width: 500,
          height: 500,
          borderRadius: '50%',
          background: 'rgba(250,204,21,0.14)',
          filter: 'blur(120px)',
        }}
      />

      <Box
        sx={{
          position: 'absolute',
          bottom: -250,
          right: -120,
          width: 600,
          height: 600,
          borderRadius: '50%',
          background: 'rgba(37,99,235,0.16)',
          filter: 'blur(140px)',
        }}
      />

      <Container
        maxWidth="xl"
        sx={{
          position: 'relative',
          zIndex: 2,
          py: {
            xs: 12,
            md: 16,
          },
        }}
      >
        <Grid
          container
          spacing={{
            xs: 10,
            md: 6,
            lg: 10,
          }}
          alignItems="center"
        >
          {/* LEFT SIDE */}
          <Grid item xs={12} lg={6}>
            <motion.div
              initial={{ opacity: 0, y: 70 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              {/* BADGE */}
              <Chip
                label="India’s Trusted Abacus & Vedic Maths Academy"
                sx={{
                  height: 46,
                  borderRadius: '999px',
                  px: 2,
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
                variant="h1"
                sx={{
                  mt: 5,
                  fontWeight: 900,
                  lineHeight: 1,
                  letterSpacing: '-0.05em',
                  fontSize: {
                    xs: '3.5rem',
                    sm: '4.8rem',
                    md: '6rem',
                    lg: '7rem',
                  },
                  color: '#fff',
                }}
              >
                NEW ERA
                <Box
                  component="span"
                  sx={{
                    display: 'block',
                    background:
                      'linear-gradient(90deg,#fde68a 0%,#facc15 50%,#f59e0b 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  THE KIDS ABACUS
                </Box>
              </Typography>

              {/* HEADING */}
              <Typography
                variant="h1"
                sx={{
                  mt: 5,
                  fontWeight: 900,
                  lineHeight: 1,
                  fontSize: {
                    xs: '1rem',
                    sm: '2rem',
                    md: '5rem',
                    lg: '6rem',
                  },
                  color: '#fff',
                }}
              >
                {/* <Box
                  component="span"
                  sx={{
                    display: 'block',
                    background: 'white',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                > */}
                Empowering Young Minds
                {/* </Box> */}
              </Typography>

              {/* DESCRIPTION */}
              <Typography
                sx={{
                  mt: 5,
                  maxWidth: 700,
                  color: 'rgba(255,255,255,0.72)',
                  fontSize: {
                    xs: '1rem',
                    md: '1.15rem',
                  },
                  lineHeight: 2,
                }}
              >
                Help your child develop faster calculation skills, sharper
                concentration, stronger memory, and greater confidence through
                our advanced Abacus and Vedic Maths programs.
              </Typography>

              {/* FEATURES */}
              <Stack
                direction="row"
                flexWrap="wrap"
                gap={2}
                sx={{
                  mt: 5,
                }}
              >
                {features.map((feature) => (
                  <Paper
                    key={feature}
                    elevation={0}
                    sx={{
                      px: 3,
                      py: 1.5,
                      borderRadius: '18px',
                      color: '#fff',
                      fontWeight: 600,
                      background: 'rgba(255,255,255,0.06)',
                      border: '1px solid rgba(255,255,255,0.08)',
                      backdropFilter: 'blur(12px)',
                      transition: 'all 0.3s ease',

                      '&:hover': {
                        transform: 'translateY(-3px)',
                        background: 'rgba(255,255,255,0.1)',
                      },
                    }}
                  >
                    {feature}
                  </Paper>
                ))}
              </Stack>

              {/* BUTTONS */}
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
                    fontWeight: 700,
                    fontSize: '1rem',
                    textTransform: 'none',
                    background:
                      'linear-gradient(135deg,#facc15 0%,#f59e0b 100%)',
                    color: '#000',
                    boxShadow: '0 20px 60px rgba(250,204,21,0.25)',

                    '&:hover': {
                      transform: 'translateY(-3px)',
                      boxShadow: '0 30px 80px rgba(250,204,21,0.35)',
                    },
                  }}
                >
                  Book Free Demo
                </Button>

                <Button
                  variant="outlined"
                  startIcon={<PhoneRoundedIcon />}
                  sx={{
                    height: 62,
                    px: 5,
                    borderRadius: '999px',
                    fontWeight: 700,
                    fontSize: '1rem',
                    textTransform: 'none',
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

              {/* STATS */}
              <Grid
                container
                spacing={3}
                sx={{
                  mt: 6,
                }}
              >
                {stats.map((stat) => (
                  <Grid item xs={6} md={3} key={stat.label}>
                    <Paper
                      elevation={0}
                      sx={{
                        p: 3,
                        height: '100%',
                        borderRadius: '28px',
                        background: 'rgba(255,255,255,0.05)',
                        border: '1px solid rgba(255,255,255,0.08)',
                        backdropFilter: 'blur(16px)',
                        transition: 'all 0.35s ease',

                        '&:hover': {
                          transform: 'translateY(-6px)',
                          background: 'rgba(255,255,255,0.08)',
                        },
                      }}
                    >
                      <Typography
                        sx={{
                          fontWeight: 900,
                          fontSize: {
                            xs: '2rem',
                            md: '2.5rem',
                          },
                          color: '#fde68a',
                        }}
                      >
                        {stat.value}
                      </Typography>

                      <Typography
                        sx={{
                          mt: 1,
                          color: 'rgba(255,255,255,0.65)',
                          fontSize: '0.95rem',
                        }}
                      >
                        {stat.label}
                      </Typography>
                    </Paper>
                  </Grid>
                ))}
              </Grid>

              {/* TIMING */}
              <Paper
                elevation={0}
                sx={{
                  mt: 6,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 2,
                  px: 3,
                  py: 2,
                  borderRadius: '24px',
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  backdropFilter: 'blur(18px)',
                }}
              >
                <Avatar
                  sx={{
                    bgcolor: 'rgba(250,204,21,0.18)',
                    color: '#fde68a',
                  }}
                >
                  <AccessTimeRoundedIcon />
                </Avatar>

                <Box>
                  <Typography
                    sx={{
                      color: '#fff',
                      fontWeight: 700,
                    }}
                  >
                    Monday - Saturday
                  </Typography>

                  <Typography
                    sx={{
                      color: 'rgba(255,255,255,0.6)',
                      fontSize: '0.95rem',
                    }}
                  >
                    Morning Batch • 8 AM – 10 AM
                  </Typography>
                </Box>
              </Paper>
            </motion.div>
          </Grid>

          {/* RIGHT SIDE */}
          <Grid item xs={12} lg={6}>
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
            >
              <Box
                sx={{
                  position: 'relative',
                  maxWidth: 720,
                  mx: 'auto',
                }}
              >
                {/* IMAGE CARD */}
                <Box
                  sx={{
                    position: 'relative',
                    borderRadius: '40px',
                    overflow: 'hidden',
                    border: '1px solid rgba(255,255,255,0.08)',
                    background: 'rgba(255,255,255,0.05)',
                    backdropFilter: 'blur(20px)',
                    p: 2,
                    boxShadow: '0 40px 120px rgba(0,0,0,0.45)',
                  }}
                >
                  <motion.img
                    animate={{
                      y: [0, -10, 0],
                    }}
                    transition={{
                      duration: 5,
                      repeat: Infinity,
                    }}
                    src="https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1400&auto=format&fit=crop"
                    alt="Students Learning Abacus"
                    style={{
                      width: '100%',
                      height: '720px',
                      objectFit: 'cover',
                      borderRadius: '30px',
                    }}
                  />
                </Box>

                {/* FLOATING CARD */}
                <motion.div
                  animate={{
                    y: [0, -12, 0],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                  }}
                  style={{
                    position: 'absolute',
                    bottom: -20,
                    left: -20,
                  }}
                >
                  <Paper
                    elevation={0}
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 2,
                      p: 3,
                      borderRadius: '28px',
                      background: '#fff',
                      boxShadow: '0 30px 80px rgba(0,0,0,0.25)',
                    }}
                  >
                    <Avatar
                      sx={{
                        width: 58,
                        height: 58,
                        bgcolor: '#facc15',
                        color: '#000',
                      }}
                    >
                      <EmojiEventsRoundedIcon />
                    </Avatar>

                    <Box>
                      <Typography
                        sx={{
                          fontWeight: 900,
                          fontSize: '1.3rem',
                          color: '#0f172a',
                        }}
                      >
                        98% Satisfaction
                      </Typography>

                      <Typography
                        sx={{
                          color: '#64748b',
                        }}
                      >
                        Trusted by Parents
                      </Typography>
                    </Box>
                  </Paper>
                </motion.div>
              </Box>
            </motion.div>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}

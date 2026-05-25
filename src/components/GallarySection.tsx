import { motion } from 'framer-motion';

import {
  Box,
  Chip,
  Container,
  Grid,
  IconButton,
  Paper,
  Stack,
  Typography,
} from '@mui/material';

import CameraAltRoundedIcon from '@mui/icons-material/CameraAltRounded';
import AutoAwesomeRoundedIcon from '@mui/icons-material/AutoAwesomeRounded';
import ArrowOutwardRoundedIcon from '@mui/icons-material/ArrowOutwardRounded';

const images = [
  {
    src: 'https://images.unsplash.com/photo-1596495577886-d920f1fb7238?q=80&w=1400&auto=format&fit=crop',
    title: 'Abacus Training',
    subtitle: 'Interactive Mental Maths Sessions',
  },
  {
    src: 'https://images.unsplash.com/photo-1588072432836-e10032774350?q=80&w=1400&auto=format&fit=crop',
    title: 'Kids Learning',
    subtitle: 'Fun & Engaging Classroom Activities',
  },
  {
    src: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=1400&auto=format&fit=crop',
    title: 'Interactive Sessions',
    subtitle: 'Creative Learning Environment',
  },
  {
    src: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=1400&auto=format&fit=crop',
    title: 'Class Activities',
    subtitle: 'Confidence & Skill Development',
  },
  {
    src: 'https://images.unsplash.com/photo-1513258496099-48168024aec0?q=80&w=1400&auto=format&fit=crop',
    title: 'Mental Maths',
    subtitle: 'Faster Calculation Techniques',
  },
  {
    src: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1400&auto=format&fit=crop',
    title: 'Award Winners',
    subtitle: 'Celebrating Student Achievements',
  },
];

export default function GallerySection() {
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
          'linear-gradient(180deg,#ffffff 0%,#f8fafc 50%,#eef2ff 100%)',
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
          background: 'rgba(59,130,246,0.10)',
          filter: 'blur(120px)',
        }}
      />

      <Box
        sx={{
          position: 'absolute',
          bottom: -180,
          right: -120,
          width: 600,
          height: 600,
          borderRadius: '50%',
          background: 'rgba(250,204,21,0.12)',
          filter: 'blur(140px)',
        }}
      />

      <Container
        maxWidth="xl"
        sx={{
          position: 'relative',
          zIndex: 2,
        }}
      >
        {/* HEADER */}
        <Stack
          spacing={4}
          alignItems="center"
          textAlign="center"
          sx={{
            maxWidth: 900,
            mx: 'auto',
          }}
        >
          <Chip
            icon={<CameraAltRoundedIcon />}
            label="Our Gallery"
            sx={{
              height: 48,
              px: 2,
              borderRadius: '999px',
              fontWeight: 700,
              color: '#1d4ed8',
              background:
                'linear-gradient(135deg,rgba(255,255,255,0.95) 0%,rgba(239,246,255,1) 100%)',
              border: '1px solid rgba(59,130,246,0.12)',
              backdropFilter: 'blur(14px)',
              boxShadow: '0 10px 30px rgba(59,130,246,0.08)',
            }}
          />

          <Typography
            variant="h2"
            sx={{
              fontWeight: 900,
              lineHeight: 1,
              letterSpacing: '-0.05em',
              fontSize: {
                xs: '3rem',
                sm: '4rem',
                md: '5.5rem',
              },
              color: '#020617',
            }}
          >
            Students &
            <Box
              component="span"
              sx={{
                display: 'block',
                mt: 1,
                background:
                  'linear-gradient(90deg,#2563eb 0%,#4f46e5 50%,#7c3aed 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Activities
            </Box>
          </Typography>

          <Typography
            sx={{
              maxWidth: 760,
              color: '#475569',
              fontSize: {
                xs: '1rem',
                md: '1.1rem',
              },
              lineHeight: 2,
            }}
          >
            Explore our classroom moments, competitions, achievements, workshops
            and engaging activities that help children improve confidence,
            concentration and mathematical skills.
          </Typography>
        </Stack>

        {/* STATS */}
        <Grid
          container
          spacing={3}
          sx={{
            mt: {
              xs: 8,
              md: 10,
            },
            mb: {
              xs: 8,
              md: 10,
            },
          }}
        >
          {[
            {
              value: '500+',
              label: 'Students Trained',
            },
            {
              value: '50+',
              label: 'Competitions & Events',
            },
            {
              value: '4.9★',
              label: 'Parent Rating',
            },
          ].map((item) => (
            <Grid item xs={12} md={4} key={item.label}>
              <Paper
                elevation={0}
                sx={{
                  p: 4,
                  borderRadius: '32px',
                  textAlign: 'center',
                  background: 'rgba(255,255,255,0.75)',
                  backdropFilter: 'blur(20px)',
                  border: '1px solid rgba(255,255,255,0.8)',
                  boxShadow: '0 20px 60px rgba(15,23,42,0.06)',
                }}
              >
                <Typography
                  sx={{
                    fontWeight: 900,
                    lineHeight: 1,
                    fontSize: {
                      xs: '3rem',
                      md: '4rem',
                    },
                    background:
                      'linear-gradient(135deg,#2563eb 0%,#7c3aed 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  {item.value}
                </Typography>

                <Typography
                  sx={{
                    mt: 1,
                    color: '#475569',
                    fontWeight: 600,
                  }}
                >
                  {item.label}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>

        {/* GALLERY GRID */}
        <Grid container spacing={4}>
          {images.map((image, index) => (
            <Grid item xs={12} sm={6} lg={4} key={image.title}>
              <motion.div
                initial={{
                  opacity: 0,
                  y: 40,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.08,
                }}
                whileHover={{
                  y: -10,
                }}
                style={{
                  height: '100%',
                }}
              >
                <Paper
                  elevation={0}
                  sx={{
                    position: 'relative',
                    overflow: 'hidden',
                    height: {
                      xs: 360,
                      md: 430,
                    },
                    borderRadius: '36px',
                    background: '#fff',
                    border: '1px solid rgba(255,255,255,0.8)',
                    boxShadow: '0 30px 80px rgba(15,23,42,0.08)',
                    transition: 'all 0.5s ease',

                    '&:hover .gallery-image': {
                      transform: 'scale(1.1)',
                    },

                    '&:hover .gallery-overlay': {
                      opacity: 1,
                    },

                    '&:hover .gallery-button': {
                      transform: 'translateY(0px)',
                      opacity: 1,
                    },
                  }}
                >
                  {/* IMAGE */}
                  <Box
                    component="img"
                    src={image.src}
                    alt={image.title}
                    className="gallery-image"
                    sx={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      transition: 'transform 0.8s ease',
                    }}
                  />

                  {/* OVERLAY */}
                  <Box
                    className="gallery-overlay"
                    sx={{
                      position: 'absolute',
                      inset: 0,
                      opacity: 0.95,
                      transition: 'all 0.5s ease',
                      background:
                        'linear-gradient(180deg,rgba(2,6,23,0.05) 0%,rgba(2,6,23,0.82) 100%)',
                    }}
                  />

                  {/* CONTENT */}
                  <Box
                    sx={{
                      position: 'absolute',
                      inset: 0,
                      p: 4,
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                    }}
                  >
                    {/* TOP BADGE */}
                    <Box
                      sx={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'flex-start',
                      }}
                    >
                      <Chip
                        icon={<AutoAwesomeRoundedIcon />}
                        label="New Era Activities"
                        sx={{
                          height: 40,
                          borderRadius: '999px',
                          fontWeight: 700,
                          color: '#fff',
                          background: 'rgba(255,255,255,0.12)',
                          backdropFilter: 'blur(14px)',
                          border: '1px solid rgba(255,255,255,0.12)',
                        }}
                      />

                      <IconButton
                        className="gallery-button"
                        sx={{
                          width: 52,
                          height: 52,
                          transform: 'translateY(-10px)',
                          opacity: 0,
                          transition: 'all 0.4s ease',
                          background: 'rgba(255,255,255,0.16)',
                          backdropFilter: 'blur(14px)',
                          border: '1px solid rgba(255,255,255,0.12)',

                          '&:hover': {
                            background: 'rgba(255,255,255,0.24)',
                          },
                        }}
                      >
                        <ArrowOutwardRoundedIcon
                          sx={{
                            color: '#fff',
                          }}
                        />
                      </IconButton>
                    </Box>

                    {/* BOTTOM TEXT */}
                    <Box>
                      <Typography
                        sx={{
                          color: '#fff',
                          fontWeight: 900,
                          lineHeight: 1.1,
                          fontSize: {
                            xs: '2rem',
                            md: '2.4rem',
                          },
                        }}
                      >
                        {image.title}
                      </Typography>

                      <Typography
                        sx={{
                          mt: 2,
                          color: 'rgba(255,255,255,0.78)',
                          lineHeight: 1.8,
                        }}
                      >
                        {image.subtitle}
                      </Typography>
                    </Box>
                  </Box>
                </Paper>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}

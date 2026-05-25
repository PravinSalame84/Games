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

import EmojiEventsRoundedIcon from '@mui/icons-material/EmojiEventsRounded';
import WorkspacePremiumRoundedIcon from '@mui/icons-material/WorkspacePremiumRounded';
import MilitaryTechRoundedIcon from '@mui/icons-material/MilitaryTechRounded';
import VerifiedRoundedIcon from '@mui/icons-material/VerifiedRounded';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';

const certificates = [
  {
    icon: <WorkspacePremiumRoundedIcon sx={{ fontSize: 34 }} />,
    title: 'Certified Abacus Program',
    desc: 'Professional certification awarded after successful completion of training and evaluations.',
  },
  {
    icon: <EmojiEventsRoundedIcon sx={{ fontSize: 34 }} />,
    title: 'Competition Recognition',
    desc: 'Students participate in district, state and national level competitions with awards.',
  },
  {
    icon: <MilitaryTechRoundedIcon sx={{ fontSize: 34 }} />,
    title: 'Skill Achievement Awards',
    desc: 'Recognition certificates for speed, concentration, performance and mental maths excellence.',
  },
];

const achievements = [
  'Performance Based Evaluation',
  'Olympiad & Competition Preparation',
  'National Level Recognition',
  'Confidence & Skill Development',
];

export default function CertificateSection() {
  return (
    <Box
      sx={{
        position: 'relative',
        overflow: 'hidden',
        background:
          'linear-gradient(180deg,#020617 0%,#0f172a 50%,#020617 100%)',
      }}
    >
      {/* PREMIUM GLOW */}
      <Box
        sx={{
          position: 'absolute',
          top: -200,
          left: -150,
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
          right: -100,
          width: 600,
          height: 600,
          borderRadius: '50%',
          background: 'rgba(37,99,235,0.10)',
          filter: 'blur(140px)',
        }}
      />

      {/* GRID PATTERN */}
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

      {/* TOP SECTION */}
      <Box
        sx={{
          py: {
            xs: 10,
            md: 16,
          },
          position: 'relative',
          zIndex: 2,
        }}
      >
        <Container maxWidth="xl">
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
              label="Certification & Achievement Program"
              sx={{
                height: 48,
                px: 2,
                borderRadius: '999px',
                fontWeight: 700,
                color: '#fde68a',
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(255,255,255,0.08)',
                backdropFilter: 'blur(14px)',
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
                color: '#fff',
              }}
            >
              Student Certificates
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
                & Achievements
              </Box>
            </Typography>

            <Typography
              sx={{
                maxWidth: 760,
                color: 'rgba(255,255,255,0.72)',
                fontSize: {
                  xs: '1rem',
                  md: '1.1rem',
                },
                lineHeight: 2,
              }}
            >
              We recognize every child’s growth and success with professional
              certificates, awards, competition participation and achievement
              programs that inspire continuous learning and confidence.
            </Typography>
          </Stack>

          {/* CERTIFICATE CARDS */}
          <Grid
            container
            spacing={4}
            sx={{
              mt: {
                xs: 8,
                md: 10,
              },
            }}
          >
            {certificates.map((item, index) => (
              <Grid item xs={12} md={4} key={item.title}>
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.08,
                  }}
                  whileHover={{
                    y: -10,
                  }}
                  style={{ height: '100%' }}
                >
                  <Paper
                    elevation={0}
                    sx={{
                      position: 'relative',
                      overflow: 'hidden',
                      height: '100%',
                      minHeight: 340,
                      p: {
                        xs: 4,
                        md: 5,
                      },
                      borderRadius: '36px',
                      background: 'rgba(255,255,255,0.05)',
                      border: '1px solid rgba(255,255,255,0.08)',
                      backdropFilter: 'blur(20px)',
                      transition: 'all 0.4s ease',

                      '&:hover': {
                        border: '1px solid rgba(250,204,21,0.18)',
                        background: 'rgba(255,255,255,0.08)',
                        boxShadow: '0 30px 80px rgba(250,204,21,0.12)',
                      },
                    }}
                  >
                    {/* CARD GLOW */}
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

                    <Box
                      sx={{
                        width: 90,
                        height: 90,
                        borderRadius: '28px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        background:
                          'linear-gradient(135deg,#fde68a 0%,#facc15 50%,#f59e0b 100%)',
                        color: '#000',
                        boxShadow: '0 20px 50px rgba(250,204,21,0.28)',
                      }}
                    >
                      {item.icon}
                    </Box>

                    <Typography
                      sx={{
                        mt: 5,
                        fontWeight: 900,
                        lineHeight: 1.2,
                        color: '#fff',
                        fontSize: {
                          xs: '1.8rem',
                          md: '2rem',
                        },
                      }}
                    >
                      {item.title}
                    </Typography>

                    <Typography
                      sx={{
                        mt: 3,
                        color: 'rgba(255,255,255,0.68)',
                        lineHeight: 2,
                        fontSize: '1rem',
                      }}
                    >
                      {item.desc}
                    </Typography>
                  </Paper>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* SECOND SECTION */}
      <Box
        sx={{
          pb: {
            xs: 10,
            md: 16,
          },
          position: 'relative',
          zIndex: 2,
        }}
      >
        <Container maxWidth="xl">
          <Paper
            elevation={0}
            sx={{
              position: 'relative',
              overflow: 'hidden',
              p: {
                xs: 4,
                md: 8,
              },
              borderRadius: '42px',
              background: 'linear-gradient(135deg,#1d4ed8 0%,#312e81 100%)',
              boxShadow: '0 40px 120px rgba(37,99,235,0.35)',
            }}
          >
            {/* INNER GLOW */}
            <Box
              sx={{
                position: 'absolute',
                top: -100,
                right: -100,
                width: 300,
                height: 300,
                borderRadius: '50%',
                background: 'rgba(255,255,255,0.08)',
                filter: 'blur(80px)',
              }}
            />

            <Grid
              container
              spacing={{
                xs: 8,
                lg: 10,
              }}
              alignItems="center"
            >
              {/* LEFT */}
              <Grid item xs={12} lg={6}>
                <motion.div
                  initial={{ opacity: 0, x: -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7 }}
                >
                  <Chip
                    label="Certified Training Program"
                    sx={{
                      height: 46,
                      px: 2,
                      borderRadius: '999px',
                      fontWeight: 700,
                      color: '#fff',
                      background: 'rgba(255,255,255,0.12)',
                      backdropFilter: 'blur(14px)',
                    }}
                  />

                  <Typography
                    sx={{
                      mt: 5,
                      fontWeight: 900,
                      lineHeight: 1,
                      color: '#fff',
                      fontSize: {
                        xs: '3rem',
                        md: '5rem',
                      },
                    }}
                  >
                    Get Recognized
                    <Box
                      component="span"
                      sx={{
                        display: 'block',
                        mt: 1,
                        color: '#fde68a',
                      }}
                    >
                      With Official Certificates
                    </Box>
                  </Typography>

                  <Typography
                    sx={{
                      mt: 5,
                      color: 'rgba(255,255,255,0.80)',
                      lineHeight: 2,
                      fontSize: '1.05rem',
                      maxWidth: 700,
                    }}
                  >
                    Students receive professional achievement certificates after
                    successful completion of training and examinations. These
                    certifications motivate children and boost confidence,
                    academic performance and communication skills.
                  </Typography>

                  {/* LIST */}
                  <Stack
                    spacing={3}
                    sx={{
                      mt: 6,
                    }}
                  >
                    {achievements.map((item) => (
                      <Stack
                        key={item}
                        direction="row"
                        spacing={2}
                        alignItems="center"
                      >
                        <Box
                          sx={{
                            width: 44,
                            height: 44,
                            borderRadius: '14px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            background: 'rgba(255,255,255,0.14)',
                            color: '#fde68a',
                          }}
                        >
                          <VerifiedRoundedIcon />
                        </Box>

                        <Typography
                          sx={{
                            color: '#fff',
                            fontWeight: 600,
                            fontSize: '1rem',
                          }}
                        >
                          {item}
                        </Typography>
                      </Stack>
                    ))}
                  </Stack>

                  {/* BUTTON */}
                  <Button
                    variant="contained"
                    endIcon={<ArrowForwardRoundedIcon />}
                    sx={{
                      mt: 6,
                      height: 60,
                      px: 5,
                      borderRadius: '999px',
                      textTransform: 'none',
                      fontWeight: 800,
                      fontSize: '1rem',
                      color: '#000',
                      background:
                        'linear-gradient(135deg,#fde68a 0%,#facc15 50%,#f59e0b 100%)',
                      boxShadow: '0 20px 60px rgba(250,204,21,0.28)',

                      '&:hover': {
                        transform: 'translateY(-3px)',
                        boxShadow: '0 30px 80px rgba(250,204,21,0.35)',
                        background:
                          'linear-gradient(135deg,#fde68a 0%,#facc15 50%,#f59e0b 100%)',
                      },
                    }}
                  >
                    Explore Programs
                  </Button>
                </motion.div>
              </Grid>

              {/* RIGHT IMAGE */}
              <Grid item xs={12} lg={6}>
                <motion.div
                  initial={{ opacity: 0, x: 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7 }}
                >
                  <Box
                    sx={{
                      position: 'relative',
                    }}
                  >
                    {/* FLOATING CARD */}
                    <Paper
                      elevation={0}
                      sx={{
                        position: 'absolute',
                        top: -30,
                        right: -20,
                        zIndex: 3,
                        px: 3,
                        py: 2,
                        borderRadius: '22px',
                        background: 'rgba(255,255,255,0.14)',
                        border: '1px solid rgba(255,255,255,0.14)',
                        backdropFilter: 'blur(14px)',
                      }}
                    >
                      <Stack direction="row" spacing={1.5} alignItems="center">
                        <EmojiEventsRoundedIcon
                          sx={{
                            color: '#fde68a',
                          }}
                        />

                        <Typography
                          sx={{
                            color: '#fff',
                            fontWeight: 700,
                          }}
                        >
                          Certified Excellence
                        </Typography>
                      </Stack>
                    </Paper>

                    {/* IMAGE CARD */}
                    <Paper
                      elevation={0}
                      sx={{
                        position: 'relative',
                        overflow: 'hidden',
                        borderRadius: '42px',
                        p: 2,
                        background: 'rgba(255,255,255,0.10)',
                        border: '1px solid rgba(255,255,255,0.12)',
                        backdropFilter: 'blur(18px)',
                        transform: {
                          xs: 'rotate(0deg)',
                          md: 'rotate(2deg)',
                        },
                        transition: 'all 0.5s ease',

                        '&:hover': {
                          transform: {
                            xs: 'rotate(0deg)',
                            md: 'rotate(0deg) scale(1.02)',
                          },
                        },
                      }}
                    >
                      <Box
                        component="img"
                        src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1400&auto=format&fit=crop"
                        alt="Student Certificate"
                        sx={{
                          width: '100%',
                          height: {
                            xs: 320,
                            md: 520,
                          },
                          objectFit: 'cover',
                          borderRadius: '32px',
                        }}
                      />
                    </Paper>
                  </Box>
                </motion.div>
              </Grid>
            </Grid>
          </Paper>
        </Container>
      </Box>
    </Box>
  );
}

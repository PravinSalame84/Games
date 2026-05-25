import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';

import {
  Box,
  Button,
  Chip,
  Container,
  Grid,
  LinearProgress,
  Paper,
  Stack,
  Typography,
} from '@mui/material';

import CalculateRoundedIcon from '@mui/icons-material/CalculateRounded';
import AutoAwesomeRoundedIcon from '@mui/icons-material/AutoAwesomeRounded';
import PsychologyRoundedIcon from '@mui/icons-material/PsychologyRounded';
import RefreshRoundedIcon from '@mui/icons-material/RefreshRounded';
import AddRoundedIcon from '@mui/icons-material/AddRounded';
import RemoveRoundedIcon from '@mui/icons-material/RemoveRounded';
import BoltRoundedIcon from '@mui/icons-material/BoltRounded';

export default function AbacusDemo() {
  const [value, setValue] = useState(0);

  const maxValue = 100;

  const percentage = useMemo(() => {
    return (value / maxValue) * 100;
  }, [value]);

  const beads = Array.from({ length: 10 });

  const addValue = () => {
    if (value < maxValue) {
      setValue((prev) => prev + 1);
    }
  };

  const removeValue = () => {
    if (value > 0) {
      setValue((prev) => prev - 1);
    }
  };

  const resetValue = () => {
    setValue(0);
  };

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
          'linear-gradient(180deg,#020617 0%,#0f172a 50%,#020617 100%)',
      }}
    >
      {/* PREMIUM GLOW */}
      <Box
        sx={{
          position: 'absolute',
          top: -150,
          left: -120,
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
          bottom: -180,
          right: -100,
          width: 550,
          height: 550,
          borderRadius: '50%',
          background: 'rgba(37,99,235,0.10)',
          filter: 'blur(140px)',
        }}
      />

      {/* GRID */}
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
            lg: 12,
          }}
          alignItems="center"
        >
          {/* LEFT CONTENT */}
          <Grid item xs={12} lg={5}>
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <Chip
                label="Interactive Learning Experience"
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
                  mt: 5,
                  fontWeight: 900,
                  lineHeight: 1,
                  letterSpacing: '-0.05em',
                  fontSize: {
                    xs: '3rem',
                    sm: '4rem',
                    md: '5rem',
                  },
                  color: '#fff',
                }}
              >
                Interactive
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
                  Abacus Demo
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
                }}
              >
                Experience how Abacus training improves concentration,
                visualization, mental calculation speed and memory power through
                interactive learning.
              </Typography>

              {/* FEATURES */}
              <Stack
                spacing={3}
                sx={{
                  mt: 6,
                }}
              >
                {[
                  {
                    icon: <PsychologyRoundedIcon />,
                    title: 'Boost Brain Power',
                  },
                  {
                    icon: <CalculateRoundedIcon />,
                    title: 'Improve Mental Maths',
                  },
                  {
                    icon: <BoltRoundedIcon />,
                    title: 'Increase Calculation Speed',
                  },
                ].map((item) => (
                  <Stack
                    key={item.title}
                    direction="row"
                    spacing={2}
                    alignItems="center"
                  >
                    <Box
                      sx={{
                        width: 52,
                        height: 52,
                        borderRadius: '18px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        background:
                          'linear-gradient(135deg,#facc15 0%,#f59e0b 100%)',
                        color: '#000',
                        boxShadow: '0 15px 40px rgba(250,204,21,0.28)',
                      }}
                    >
                      {item.icon}
                    </Box>

                    <Typography
                      sx={{
                        color: '#fff',
                        fontWeight: 700,
                        fontSize: '1.05rem',
                      }}
                    >
                      {item.title}
                    </Typography>
                  </Stack>
                ))}
              </Stack>
            </motion.div>
          </Grid>

          {/* RIGHT DEMO */}
          <Grid item xs={12} lg={7}>
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <Paper
                elevation={0}
                sx={{
                  position: 'relative',
                  overflow: 'hidden',
                  p: {
                    xs: 4,
                    md: 6,
                  },
                  borderRadius: '40px',
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  backdropFilter: 'blur(20px)',
                  boxShadow: '0 40px 120px rgba(0,0,0,0.35)',
                }}
              >
                {/* INNER GLOW */}
                <Box
                  sx={{
                    position: 'absolute',
                    top: -100,
                    right: -100,
                    width: 260,
                    height: 260,
                    borderRadius: '50%',
                    background: 'rgba(250,204,21,0.08)',
                    filter: 'blur(90px)',
                  }}
                />

                {/* HEADER */}
                <Stack
                  direction="row"
                  spacing={2}
                  alignItems="center"
                  justifyContent="space-between"
                  flexWrap="wrap"
                  gap={2}
                >
                  <Stack direction="row" spacing={2} alignItems="center">
                    <Box
                      sx={{
                        width: 72,
                        height: 72,
                        borderRadius: '24px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        background:
                          'linear-gradient(135deg,#facc15 0%,#f59e0b 100%)',
                        color: '#000',
                        boxShadow: '0 20px 40px rgba(250,204,21,0.25)',
                      }}
                    >
                      <CalculateRoundedIcon
                        sx={{
                          fontSize: 38,
                        }}
                      />
                    </Box>

                    <Box>
                      <Typography
                        sx={{
                          fontWeight: 900,
                          color: '#fff',
                          fontSize: {
                            xs: '2rem',
                            md: '2.6rem',
                          },
                        }}
                      >
                        Abacus Simulator
                      </Typography>

                      <Typography
                        sx={{
                          color: 'rgba(255,255,255,0.65)',
                        }}
                      >
                        Practice counting visually and mentally
                      </Typography>
                    </Box>
                  </Stack>

                  <Chip
                    icon={<AutoAwesomeRoundedIcon />}
                    label="Brain Training"
                    sx={{
                      color: '#fff',
                      background: 'rgba(255,255,255,0.06)',
                      border: '1px solid rgba(255,255,255,0.08)',
                    }}
                  />
                </Stack>

                {/* VALUE DISPLAY */}
                <Box
                  sx={{
                    mt: 8,
                    textAlign: 'center',
                  }}
                >
                  <motion.div
                    key={value}
                    initial={{
                      scale: 0.8,
                      opacity: 0.6,
                    }}
                    animate={{
                      scale: 1,
                      opacity: 1,
                    }}
                    transition={{
                      duration: 0.3,
                    }}
                  >
                    <Typography
                      sx={{
                        fontWeight: 900,
                        lineHeight: 1,
                        fontSize: {
                          xs: '5rem',
                          md: '8rem',
                        },
                        background:
                          'linear-gradient(135deg,#fde68a 0%,#facc15 50%,#f59e0b 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        textShadow: '0 20px 60px rgba(250,204,21,0.25)',
                      }}
                    >
                      {value}
                    </Typography>
                  </motion.div>

                  <Typography
                    sx={{
                      mt: 2,
                      color: 'rgba(255,255,255,0.6)',
                    }}
                  >
                    Mental Maths Progress
                  </Typography>

                  {/* PROGRESS */}
                  <Box
                    sx={{
                      mt: 4,
                      maxWidth: 500,
                      mx: 'auto',
                    }}
                  >
                    <LinearProgress
                      variant="determinate"
                      value={percentage}
                      sx={{
                        height: 14,
                        borderRadius: '999px',
                        background: 'rgba(255,255,255,0.08)',

                        '& .MuiLinearProgress-bar': {
                          borderRadius: '999px',
                          background:
                            'linear-gradient(90deg,#fde68a 0%,#facc15 50%,#f59e0b 100%)',
                        },
                      }}
                    />
                  </Box>
                </Box>

                {/* ABACUS BEADS */}
                <Box
                  sx={{
                    mt: 8,
                    px: {
                      xs: 1,
                      md: 4,
                    },
                  }}
                >
                  <Stack spacing={4}>
                    {beads.map((_, rowIndex) => (
                      <Stack
                        key={rowIndex}
                        direction="row"
                        spacing={{
                          xs: 1,
                          md: 2,
                        }}
                        justifyContent="center"
                        alignItems="center"
                      >
                        {Array.from({ length: 10 }).map((_, beadIndex) => {
                          const active = beadIndex < value % 10;

                          return (
                            <motion.div
                              key={beadIndex}
                              animate={{
                                y: active ? -6 : 0,
                                scale: active ? 1.05 : 1,
                              }}
                              transition={{
                                type: 'spring',
                                stiffness: 200,
                                damping: 12,
                              }}
                            >
                              <Box
                                sx={{
                                  width: {
                                    xs: 18,
                                    md: 24,
                                  },
                                  height: {
                                    xs: 18,
                                    md: 24,
                                  },
                                  borderRadius: '50%',
                                  background: active
                                    ? 'linear-gradient(135deg,#fde68a 0%,#facc15 50%,#f59e0b 100%)'
                                    : 'rgba(255,255,255,0.12)',

                                  boxShadow: active
                                    ? '0 10px 30px rgba(250,204,21,0.35)'
                                    : 'none',
                                }}
                              />
                            </motion.div>
                          );
                        })}
                      </Stack>
                    ))}
                  </Stack>
                </Box>

                {/* CONTROLS */}
                <Stack
                  direction={{
                    xs: 'column',
                    sm: 'row',
                  }}
                  spacing={3}
                  justifyContent="center"
                  sx={{
                    mt: 8,
                  }}
                >
                  <Button
                    onClick={addValue}
                    startIcon={<AddRoundedIcon />}
                    variant="contained"
                    sx={{
                      height: 60,
                      px: 5,
                      borderRadius: '999px',
                      textTransform: 'none',
                      fontWeight: 800,
                      fontSize: '1rem',
                      color: '#000',
                      background:
                        'linear-gradient(135deg,#facc15 0%,#f59e0b 100%)',
                      boxShadow: '0 20px 60px rgba(250,204,21,0.28)',

                      '&:hover': {
                        transform: 'translateY(-3px)',
                        boxShadow: '0 30px 80px rgba(250,204,21,0.35)',
                      },
                    }}
                  >
                    Add Bead
                  </Button>

                  <Button
                    onClick={removeValue}
                    startIcon={<RemoveRoundedIcon />}
                    variant="outlined"
                    sx={{
                      height: 60,
                      px: 5,
                      borderRadius: '999px',
                      textTransform: 'none',
                      fontWeight: 700,
                      fontSize: '1rem',
                      color: '#fff',
                      border: '1px solid rgba(255,255,255,0.12)',
                      background: 'rgba(255,255,255,0.04)',

                      '&:hover': {
                        background: 'rgba(255,255,255,0.08)',
                        border: '1px solid rgba(255,255,255,0.2)',
                      },
                    }}
                  >
                    Remove
                  </Button>

                  <Button
                    onClick={resetValue}
                    startIcon={<RefreshRoundedIcon />}
                    variant="outlined"
                    sx={{
                      height: 60,
                      px: 5,
                      borderRadius: '999px',
                      textTransform: 'none',
                      fontWeight: 700,
                      fontSize: '1rem',
                      color: '#fff',
                      border: '1px solid rgba(255,255,255,0.12)',
                      background: 'rgba(255,255,255,0.04)',

                      '&:hover': {
                        background: 'rgba(255,255,255,0.08)',
                        border: '1px solid rgba(255,255,255,0.2)',
                      },
                    }}
                  >
                    Reset
                  </Button>
                </Stack>
              </Paper>
            </motion.div>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}

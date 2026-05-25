import { motion } from 'framer-motion';

import {
  Avatar,
  Box,
  Chip,
  Container,
  Grid,
  Paper,
  Rating,
  Stack,
  Typography,
} from '@mui/material';

import StarRoundedIcon from '@mui/icons-material/StarRounded';
import FormatQuoteRoundedIcon from '@mui/icons-material/FormatQuoteRounded';
import EmojiEventsRoundedIcon from '@mui/icons-material/EmojiEventsRounded';
import GroupsRoundedIcon from '@mui/icons-material/GroupsRounded';
import WorkspacePremiumRoundedIcon from '@mui/icons-material/WorkspacePremiumRounded';

const reviews = [
  {
    name: 'Priya Sharma',
    role: 'Parent of Aarav',
    image:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400&auto=format&fit=crop',
    review:
      'My son’s concentration and maths speed improved dramatically within just 3 months. The teachers are extremely supportive and professional.',
  },
  {
    name: 'Rahul Verma',
    role: 'Parent of Kiara',
    image:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop',
    review:
      'The confidence boost in my daughter is unbelievable. She now solves calculations mentally faster than adults.',
  },
  {
    name: 'Sneha Patil',
    role: 'Parent of Vivaan',
    image:
      'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=400&auto=format&fit=crop',
    review:
      'Excellent learning environment with practical activities. Highly recommended for brain development and mental maths.',
  },
];

const achievements = [
  {
    icon: EmojiEventsRoundedIcon,
    number: '500+',
    title: 'Students Trained',
  },
  {
    icon: WorkspacePremiumRoundedIcon,
    number: '98%',
    title: 'Parent Satisfaction',
  },
  {
    icon: GroupsRoundedIcon,
    number: '4.9★',
    title: 'Google Rating',
  },
];

export default function TestimonialSection() {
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
          top: -200,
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
          bottom: -220,
          right: -100,
          width: 600,
          height: 600,
          borderRadius: '50%',
          background: 'rgba(37,99,235,0.12)',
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
            label="Trusted by Parents & Students"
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
            Real Results.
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
              Real Confidence.
            </Box>
          </Typography>

          <Typography
            sx={{
              maxWidth: 760,
              color: 'rgba(255,255,255,0.72)',
              fontSize: {
                xs: '1rem',
                md: '1.15rem',
              },
              lineHeight: 2,
            }}
          >
            Hundreds of students have improved concentration, memory power,
            confidence, and mental maths speed through our advanced Abacus and
            Vedic Maths programs.
          </Typography>
        </Stack>

        {/* ACHIEVEMENTS */}
        <Grid
          container
          spacing={4}
          sx={{
            mt: {
              xs: 8,
              md: 12,
            },
          }}
        >
          {achievements.map((item, index) => {
            const Icon = item.icon;

            return (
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
                >
                  <Paper
                    elevation={0}
                    sx={{
                      position: 'relative',
                      overflow: 'hidden',
                      p: {
                        xs: 5,
                        md: 6,
                      },
                      borderRadius: '36px',
                      textAlign: 'center',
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

                    <Box
                      sx={{
                        width: 92,
                        height: 92,
                        mx: 'auto',
                        borderRadius: '30px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        background:
                          'linear-gradient(135deg,#facc15 0%,#f59e0b 100%)',
                        color: '#000',
                        boxShadow: '0 20px 40px rgba(250,204,21,0.28)',
                      }}
                    >
                      <Icon
                        sx={{
                          fontSize: 42,
                        }}
                      />
                    </Box>

                    <Typography
                      sx={{
                        mt: 5,
                        fontWeight: 900,
                        color: '#fff',
                        lineHeight: 1,
                        fontSize: {
                          xs: '3rem',
                          md: '4rem',
                        },
                      }}
                    >
                      {item.number}
                    </Typography>

                    <Typography
                      sx={{
                        mt: 2,
                        color: 'rgba(255,255,255,0.68)',
                        fontSize: '1.05rem',
                      }}
                    >
                      {item.title}
                    </Typography>
                  </Paper>
                </motion.div>
              </Grid>
            );
          })}
        </Grid>

        {/* REVIEWS */}
        <Grid
          container
          spacing={4}
          sx={{
            mt: {
              xs: 6,
              md: 10,
            },
          }}
        >
          {reviews.map((review, index) => (
            <Grid item xs={12} lg={4} key={review.name}>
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
                    minHeight: 420,
                    p: {
                      xs: 4,
                      md: 5,
                    },
                    borderRadius: '36px',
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
                  {/* QUOTE ICON */}
                  <FormatQuoteRoundedIcon
                    sx={{
                      position: 'absolute',
                      top: 28,
                      right: 28,
                      fontSize: 90,
                      color: 'rgba(255,255,255,0.06)',
                    }}
                  />

                  {/* STARS */}
                  <Rating
                    value={5}
                    readOnly
                    precision={0.5}
                    icon={
                      <StarRoundedIcon
                        fontSize="inherit"
                        sx={{
                          color: '#facc15',
                        }}
                      />
                    }
                    emptyIcon={
                      <StarRoundedIcon
                        fontSize="inherit"
                        sx={{
                          color: 'rgba(255,255,255,0.2)',
                        }}
                      />
                    }
                  />

                  {/* REVIEW */}
                  <Typography
                    sx={{
                      mt: 4,
                      color: 'rgba(255,255,255,0.72)',
                      lineHeight: 2,
                      fontSize: '1rem',
                      position: 'relative',
                      zIndex: 2,
                    }}
                  >
                    “{review.review}”
                  </Typography>

                  {/* USER */}
                  <Stack
                    direction="row"
                    spacing={3}
                    alignItems="center"
                    sx={{
                      mt: 5,
                    }}
                  >
                    <Avatar
                      src={review.image}
                      alt={review.name}
                      sx={{
                        width: 72,
                        height: 72,
                        borderRadius: '24px',
                        border: '2px solid rgba(255,255,255,0.12)',
                      }}
                    />

                    <Box>
                      <Typography
                        sx={{
                          fontWeight: 800,
                          color: '#fff',
                          fontSize: '1.15rem',
                        }}
                      >
                        {review.name}
                      </Typography>

                      <Typography
                        sx={{
                          mt: 0.5,
                          color: 'rgba(255,255,255,0.55)',
                          fontSize: '0.95rem',
                        }}
                      >
                        {review.role}
                      </Typography>
                    </Box>
                  </Stack>
                </Paper>
              </motion.div>
            </Grid>
          ))}
        </Grid>

        {/* GOOGLE REVIEW SECTION */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <Paper
            elevation={0}
            sx={{
              position: 'relative',
              overflow: 'hidden',
              mt: {
                xs: 10,
                md: 16,
              },
              p: {
                xs: 5,
                md: 8,
              },
              borderRadius: '42px',
              background: 'linear-gradient(135deg,#1d4ed8 0%,#312e81 100%)',
              boxShadow: '0 40px 120px rgba(37,99,235,0.35)',
            }}
          >
            {/* GLOW */}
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

            <Grid container spacing={8} alignItems="center">
              {/* LEFT */}
              <Grid item xs={12} lg={7}>
                <Chip
                  label="Google Reviews"
                  sx={{
                    height: 42,
                    px: 2,
                    borderRadius: '999px',
                    fontWeight: 700,
                    color: '#fff',
                    background: 'rgba(255,255,255,0.12)',
                    backdropFilter: 'blur(12px)',
                  }}
                />

                <Typography
                  sx={{
                    mt: 4,
                    fontWeight: 900,
                    lineHeight: 1,
                    color: '#fff',
                    fontSize: {
                      xs: '3rem',
                      md: '4.5rem',
                    },
                  }}
                >
                  Rated Excellent
                  <Box
                    component="span"
                    sx={{
                      display: 'block',
                      mt: 1,
                      color: '#fde68a',
                    }}
                  >
                    by Parents
                  </Box>
                </Typography>

                <Typography
                  sx={{
                    mt: 4,
                    maxWidth: 700,
                    color: 'rgba(255,255,255,0.78)',
                    lineHeight: 2,
                    fontSize: '1.05rem',
                  }}
                >
                  Our students consistently show improvement in concentration,
                  memory power, confidence, classroom performance, and mental
                  maths speed.
                </Typography>
              </Grid>

              {/* RIGHT */}
              <Grid item xs={12} lg={5}>
                <Paper
                  elevation={0}
                  sx={{
                    p: {
                      xs: 4,
                      md: 5,
                    },
                    borderRadius: '32px',
                    background: '#fff',
                    boxShadow: '0 30px 80px rgba(0,0,0,0.25)',
                  }}
                >
                  <Stack direction="row" spacing={3} alignItems="center">
                    <Box
                      component="img"
                      src="https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg"
                      alt="Google"
                      sx={{
                        height: 42,
                        objectFit: 'contain',
                      }}
                    />

                    <Box>
                      <Typography
                        sx={{
                          fontWeight: 900,
                          color: '#0f172a',
                          lineHeight: 1,
                          fontSize: {
                            xs: '2.5rem',
                            md: '3rem',
                          },
                        }}
                      >
                        4.9/5
                      </Typography>

                      <Rating
                        value={5}
                        readOnly
                        icon={
                          <StarRoundedIcon
                            fontSize="inherit"
                            sx={{
                              color: '#facc15',
                            }}
                          />
                        }
                        emptyIcon={
                          <StarRoundedIcon
                            fontSize="inherit"
                            sx={{
                              color: '#cbd5e1',
                            }}
                          />
                        }
                      />
                    </Box>
                  </Stack>

                  <Typography
                    sx={{
                      mt: 4,
                      color: '#64748b',
                      lineHeight: 2,
                    }}
                  >
                    Based on hundreds of positive reviews from happy parents and
                    successful students.
                  </Typography>
                </Paper>
              </Grid>
            </Grid>
          </Paper>
        </motion.div>
      </Container>
    </Box>
  );
}

import { motion } from 'framer-motion';

import {
  Box,
  Chip,
  Container,
  Grid,
  Paper,
  Stack,
  Typography,
} from '@mui/material';

import PsychologyRoundedIcon from '@mui/icons-material/PsychologyRounded';
import CalculateRoundedIcon from '@mui/icons-material/CalculateRounded';
import EmojiEventsRoundedIcon from '@mui/icons-material/EmojiEventsRounded';
import GroupsRoundedIcon from '@mui/icons-material/GroupsRounded';
import AutoStoriesRoundedIcon from '@mui/icons-material/AutoStoriesRounded';
import AutoAwesomeRoundedIcon from '@mui/icons-material/AutoAwesomeRounded';

const features = [
  {
    icon: PsychologyRoundedIcon,
    title: 'Brain Development',
    desc: 'Enhance concentration, visualization, memory retention, and mental agility through scientifically designed learning techniques.',
  },
  {
    icon: CalculateRoundedIcon,
    title: 'Mental Maths',
    desc: 'Students master lightning-fast calculations without calculators using advanced Abacus techniques.',
  },
  {
    icon: EmojiEventsRoundedIcon,
    title: 'Olympiad Preparation',
    desc: 'Develop analytical thinking and problem-solving skills for competitive exams and Olympiads.',
  },
  {
    icon: GroupsRoundedIcon,
    title: 'Personal Attention',
    desc: 'Small batch sizes ensure every child receives focused mentorship and individual guidance.',
  },
  {
    icon: AutoStoriesRoundedIcon,
    title: 'Interactive Learning',
    desc: 'Fun activities, visualization exercises, and practical sessions keep children engaged and motivated.',
  },
  {
    icon: AutoAwesomeRoundedIcon,
    title: 'Confidence Building',
    desc: 'Improve communication, self-confidence, classroom participation, and presentation abilities.',
  },
];

export default function FeaturesSection() {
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
          'linear-gradient(180deg, #020617 0%, #0f172a 50%, #020617 100%)',
      }}
    >
      {/* PREMIUM BACKGROUND */}
      <Box
        sx={{
          position: 'absolute',
          top: -200,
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
          bottom: -250,
          right: -120,
          width: 600,
          height: 600,
          borderRadius: '50%',
          background: 'rgba(37,99,235,0.14)',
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

      <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 2 }}>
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
            label="Why Parents Choose Us"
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
                sm: '4.2rem',
                md: '5.5rem',
              },
              color: '#fff',
            }}
          >
            Unlock Your Child’s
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
              Full Brain Potential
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
            Scientifically designed Abacus and Vedic Maths programs that improve
            memory, concentration, mental calculation speed, and confidence.
          </Typography>
        </Stack>

        {/* FEATURE CARDS */}
        <Grid
          container
          spacing={{
            xs: 3,
            md: 4,
          }}
          sx={{
            mt: {
              xs: 8,
              md: 12,
            },
          }}
        >
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <Grid item xs={12} sm={6} lg={4} key={feature.title}>
                <motion.div
                  initial={{ opacity: 0, y: 60 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.6,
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
                      minHeight: 360,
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
                    {/* HOVER GLOW */}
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
                        position: 'relative',
                        width: 82,
                        height: 82,
                        borderRadius: '28px',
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
                          fontSize: 38,
                        }}
                      />
                    </Box>

                    {/* CONTENT */}
                    <Typography
                      sx={{
                        mt: 5,
                        color: '#fff',
                        fontWeight: 800,
                        lineHeight: 1.2,
                        fontSize: {
                          xs: '1.6rem',
                          md: '1.9rem',
                        },
                      }}
                    >
                      {feature.title}
                    </Typography>

                    <Typography
                      sx={{
                        mt: 3,
                        color: 'rgba(255,255,255,0.68)',
                        lineHeight: 2,
                        fontSize: {
                          xs: '0.98rem',
                          md: '1.05rem',
                        },
                      }}
                    >
                      {feature.desc}
                    </Typography>

                    {/* PREMIUM LINE */}
                    <Box
                      sx={{
                        mt: 5,
                        width: 90,
                        height: 4,
                        borderRadius: '999px',
                        background: 'linear-gradient(90deg,#facc15,#f59e0b)',
                      }}
                    />
                  </Paper>
                </motion.div>
              </Grid>
            );
          })}
        </Grid>
      </Container>
    </Box>
  );
}

import { useState } from 'react';
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Button,
  Chip,
  Container,
  Stack,
  Typography,
} from '@mui/material';

import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';

import { AnimatePresence, motion } from 'framer-motion';

const faqs = [
  {
    question: 'How does New Era The Kids Abacus teach students?',
    answer:
      'Our programs combine Abacus, Vedic Maths, visualization techniques, and practical brain development activities to improve concentration, memory, confidence, and calculation speed.',
  },
  {
    question: 'Can my child attend a demo class before admission?',
    answer:
      'Yes. We provide free demo classes so parents and students can experience our teaching methodology before enrollment.',
  },
  {
    question: 'What is the minimum age for enrollment?',
    answer:
      'Children above 5 years of age can join our beginner-level Abacus and mental maths programs.',
  },
  {
    question: 'Are exams and certifications provided?',
    answer:
      'Yes. We conduct regular assessments, competitions, and certifications to track student growth and performance.',
  },
  {
    question: 'Do you provide study materials?',
    answer:
      'Yes. Students receive complete study materials, worksheets, practice exercises, and Abacus tools.',
  },
];

export default function FAQSection() {
  const [expanded, setExpanded] = useState<number | false>(0);

  const handleChange =
    (panel: number) => (_: React.SyntheticEvent, isExpanded: boolean) => {
      setExpanded(isExpanded ? panel : false);
    };

  return (
    <Box
      sx={{
        position: 'relative',
        overflow: 'hidden',
        py: { xs: 10, md: 14 },
        background:
          'linear-gradient(180deg, #050816 0%, #0b1120 50%, #050816 100%)',
      }}
    >
      {/* PREMIUM BACKGROUND BLUR */}
      <Box
        sx={{
          position: 'absolute',
          top: -100,
          left: '50%',
          transform: 'translateX(-50%)',
          width: 600,
          height: 600,
          borderRadius: '50%',
          background: 'rgba(250, 204, 21, 0.08)',
          filter: 'blur(120px)',
        }}
      />

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 2 }}>
        {/* HEADER */}
        <Stack spacing={4} alignItems="center" textAlign="center">
          <Chip
            label="Frequently Asked Questions"
            sx={{
              px: 1.5,
              py: 2.5,
              borderRadius: '999px',
              fontWeight: 700,
              color: '#fde68a',
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid rgba(255,255,255,0.08)',
              backdropFilter: 'blur(12px)',
            }}
          />

          <Typography
            variant="h2"
            sx={{
              fontWeight: 900,
              lineHeight: 1.1,
              letterSpacing: '-0.04em',
              fontSize: {
                xs: '2.8rem',
                sm: '4rem',
                md: '5rem',
              },
              color: '#fff',
            }}
          >
            Questions Parents
            <Box
              component="span"
              sx={{
                display: 'block',
                background: 'linear-gradient(90deg,#fde68a 0%,#facc15 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Frequently Ask
            </Box>
          </Typography>

          <Typography
            sx={{
              maxWidth: 760,
              color: 'rgba(255,255,255,0.7)',
              fontSize: {
                xs: '1rem',
                md: '1.1rem',
              },
              lineHeight: 1.9,
            }}
          >
            Everything parents need to know about our Abacus, Vedic Maths,
            memory development, and mental arithmetic programs.
          </Typography>
        </Stack>

        {/* FAQ LIST */}
        <Stack spacing={3} sx={{ mt: { xs: 8, md: 10 } }}>
          {faqs.map((faq, index) => {
            const isExpanded = expanded === index;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45 }}
              >
                <Accordion
                  expanded={isExpanded}
                  onChange={handleChange(index)}
                  disableGutters
                  elevation={0}
                  sx={{
                    borderRadius: '32px !important',
                    overflow: 'hidden',
                    background: isExpanded
                      ? 'rgba(255,255,255,0.08)'
                      : 'rgba(255,255,255,0.04)',
                    border: isExpanded
                      ? '1px solid rgba(250,204,21,0.2)'
                      : '1px solid rgba(255,255,255,0.08)',
                    backdropFilter: 'blur(18px)',
                    transition: 'all 0.4s ease',
                    boxShadow: isExpanded
                      ? '0 20px 80px rgba(250,204,21,0.12)'
                      : 'none',

                    '&:before': {
                      display: 'none',
                    },

                    '&:hover': {
                      background: 'rgba(255,255,255,0.06)',
                    },
                  }}
                >
                  <AccordionSummary
                    expandIcon={
                      <Box
                        sx={{
                          width: 48,
                          height: 48,
                          borderRadius: '18px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          background: isExpanded
                            ? '#facc15'
                            : 'rgba(255,255,255,0.06)',
                          color: isExpanded ? '#000' : '#fff',
                          transition: 'all 0.3s ease',
                        }}
                      >
                        {isExpanded ? <RemoveIcon /> : <AddIcon />}
                      </Box>
                    }
                    sx={{
                      px: { xs: 3, md: 5 },
                      py: { xs: 1.5, md: 2 },
                    }}
                  >
                    <Typography
                      sx={{
                        fontSize: {
                          xs: '1rem',
                          sm: '1.15rem',
                          md: '1.25rem',
                        },
                        fontWeight: 700,
                        color: '#fff',
                        pr: 3,
                        lineHeight: 1.5,
                      }}
                    >
                      {faq.question}
                    </Typography>
                  </AccordionSummary>

                  <AnimatePresence>
                    {isExpanded && (
                      <AccordionDetails
                        sx={{
                          px: { xs: 3, md: 5 },
                          pb: { xs: 4, md: 5 },
                          pt: 0,
                        }}
                      >
                        <motion.div
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          <Box
                            sx={{
                              height: 1,
                              width: '100%',
                              mb: 4,
                              background:
                                'linear-gradient(90deg, rgba(250,204,21,0.45), transparent)',
                            }}
                          />

                          <Typography
                            sx={{
                              color: 'rgba(255,255,255,0.72)',
                              fontSize: {
                                xs: '0.98rem',
                                md: '1.05rem',
                              },
                              lineHeight: 2,
                            }}
                          >
                            {faq.answer}
                          </Typography>
                        </motion.div>
                      </AccordionDetails>
                    )}
                  </AnimatePresence>
                </Accordion>
              </motion.div>
            );
          })}
        </Stack>

        {/* CTA SECTION */}
        <Box
          sx={{
            mt: { xs: 10, md: 14 },
            borderRadius: '40px',
            p: { xs: 4, md: 8 },
            background: 'linear-gradient(135deg, #facc15 0%, #fde68a 100%)',
            position: 'relative',
            overflow: 'hidden',
            boxShadow: '0 30px 100px rgba(250,204,21,0.25)',
          }}
        >
          <Box
            sx={{
              position: 'absolute',
              right: -100,
              top: -100,
              width: 300,
              height: 300,
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.18)',
              filter: 'blur(80px)',
            }}
          />

          <Stack
            direction={{ xs: 'column', lg: 'row' }}
            spacing={5}
            alignItems={{ lg: 'center' }}
            justifyContent="space-between"
            sx={{ position: 'relative', zIndex: 2 }}
          >
            <Box maxWidth={700}>
              <Typography
                sx={{
                  fontWeight: 900,
                  color: '#000',
                  lineHeight: 1.1,
                  fontSize: {
                    xs: '2rem',
                    md: '3rem',
                  },
                }}
              >
                Still Have Questions?
              </Typography>

              <Typography
                sx={{
                  mt: 3,
                  color: 'rgba(0,0,0,0.75)',
                  lineHeight: 1.9,
                  fontSize: {
                    xs: '1rem',
                    md: '1.1rem',
                  },
                }}
              >
                Contact us for admissions, demo classes, fee structure,
                schedules, and complete course information.
              </Typography>
            </Box>

            <Button
              variant="contained"
              size="large"
              sx={{
                minWidth: 220,
                height: 62,
                borderRadius: '999px',
                background: '#000',
                color: '#fff',
                fontWeight: 700,
                fontSize: '1rem',
                textTransform: 'none',
                boxShadow: 'none',

                '&:hover': {
                  background: '#111827',
                  transform: 'translateY(-2px)',
                  boxShadow: '0 12px 30px rgba(0,0,0,0.2)',
                },
              }}
            >
              Contact Us
            </Button>
          </Stack>
        </Box>
      </Container>
    </Box>
  );
}

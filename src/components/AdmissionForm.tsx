import { useState } from 'react';
import { motion } from 'framer-motion';
import jsPDF from 'jspdf';

import {
  Alert,
  Box,
  Button,
  Chip,
  Container,
  Grid,
  MenuItem,
  Paper,
  Snackbar,
  Stack,
  TextField,
  Typography,
} from '@mui/material';

import SchoolRoundedIcon from '@mui/icons-material/SchoolRounded';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import DownloadRoundedIcon from '@mui/icons-material/DownloadRounded';
import AutoAwesomeRoundedIcon from '@mui/icons-material/AutoAwesomeRounded';

export default function AdmissionForm() {
  const [formData, setFormData] = useState({
    studentName: '',
    age: '',
    parentName: '',
    mobile: '',
    email: '',
    school: '',
    grade: '',
    city: '',
    course: '',
    message: '',
  });

  const [open, setOpen] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const generatePDF = () => {
    const doc = new jsPDF();

    // HEADER
    doc.setFillColor(15, 23, 42);
    doc.rect(0, 0, 210, 40, 'F');

    doc.setFontSize(22);
    doc.setTextColor(255, 255, 255);
    doc.text('NEW ERA KIDS ABACUS', 20, 20);

    doc.setFontSize(12);
    doc.text('Admission Enquiry Receipt', 20, 30);

    // BODY
    doc.setTextColor(15, 23, 42);

    doc.setFontSize(14);

    const fields = [
      ['Student Name', formData.studentName],
      ['Age', formData.age],
      ['Parent Name', formData.parentName],
      ['Mobile Number', formData.mobile],
      ['Email', formData.email],
      ['School Name', formData.school],
      ['Grade', formData.grade],
      ['City', formData.city],
      ['Selected Course', formData.course],
      ['Message', formData.message],
    ];

    let y = 60;

    fields.forEach(([label, value]) => {
      doc.setFont('helvetica', 'bold');
      doc.text(`${label}:`, 20, y);

      doc.setFont('helvetica', 'normal');
      doc.text(value || '-', 80, y);

      y += 12;
    });

    // FOOTER
    doc.setFontSize(11);
    doc.setTextColor(100);

    doc.text('Thank you for contacting New Era Kids Abacus.', 20, 260);

    doc.text('Our team will contact you shortly.', 20, 268);

    doc.save('new-era-abacus-enquiry.pdf');

    setOpen(true);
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
      {/* GLOW EFFECTS */}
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
          bottom: -200,
          right: -120,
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
        <Grid
          container
          spacing={{
            xs: 8,
            lg: 10,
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
                label="Admission Open 2026"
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
                Enroll Your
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
                  Child Today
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
                  maxWidth: 650,
                }}
              >
                Give your child the advantage of faster calculations, sharper
                concentration, better memory, and improved confidence through
                our premium Abacus and Vedic Maths programs.
              </Typography>

              {/* FEATURES */}
              <Stack
                spacing={3}
                sx={{
                  mt: 6,
                }}
              >
                {[
                  'Interactive Brain Development Programs',
                  'Expert Trainers & Small Batches',
                  'Free Demo Classes Available',
                  'Certificate & Olympiad Preparation',
                ].map((item) => (
                  <Stack
                    key={item}
                    direction="row"
                    spacing={2}
                    alignItems="center"
                  >
                    <Box
                      sx={{
                        width: 42,
                        height: 42,
                        borderRadius: '14px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        background:
                          'linear-gradient(135deg,#facc15 0%,#f59e0b 100%)',
                        color: '#000',
                      }}
                    >
                      <AutoAwesomeRoundedIcon />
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
            </motion.div>
          </Grid>

          {/* FORM */}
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
                {/* FORM GLOW */}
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

                <Stack
                  direction="row"
                  spacing={2}
                  alignItems="center"
                  sx={{
                    mb: 5,
                  }}
                >
                  <Box
                    sx={{
                      width: 70,
                      height: 70,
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
                    <SchoolRoundedIcon
                      sx={{
                        fontSize: 36,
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
                          md: '2.5rem',
                        },
                      }}
                    >
                      Admission Enquiry
                    </Typography>

                    <Typography
                      sx={{
                        color: 'rgba(255,255,255,0.65)',
                      }}
                    >
                      Fill out the form to book a free demo class.
                    </Typography>
                  </Box>
                </Stack>

                <Grid container spacing={3}>
                  {[
                    {
                      label: 'Student Name',
                      name: 'studentName',
                    },
                    {
                      label: 'Age',
                      name: 'age',
                    },
                    {
                      label: 'Parent Name',
                      name: 'parentName',
                    },
                    {
                      label: 'Mobile Number',
                      name: 'mobile',
                    },
                    {
                      label: 'Email Address',
                      name: 'email',
                    },
                    {
                      label: 'School Name',
                      name: 'school',
                    },
                    {
                      label: 'Grade/Class',
                      name: 'grade',
                    },
                    {
                      label: 'City',
                      name: 'city',
                    },
                  ].map((field) => (
                    <Grid item xs={12} sm={6} key={field.name}>
                      <TextField
                        fullWidth
                        label={field.label}
                        name={field.name}
                        onChange={handleChange}
                        variant="outlined"
                        InputLabelProps={{
                          style: {
                            color: 'rgba(255,255,255,0.6)',
                          },
                        }}
                        sx={{
                          '& .MuiOutlinedInput-root': {
                            borderRadius: '20px',
                            color: '#fff',
                            background: 'rgba(255,255,255,0.04)',

                            '& fieldset': {
                              borderColor: 'rgba(255,255,255,0.08)',
                            },

                            '&:hover fieldset': {
                              borderColor: 'rgba(250,204,21,0.4)',
                            },

                            '&.Mui-focused fieldset': {
                              borderColor: '#facc15',
                            },
                          },
                        }}
                      />
                    </Grid>
                  ))}

                  {/* COURSE */}
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      select
                      label="Select Course"
                      name="course"
                      onChange={handleChange}
                      InputLabelProps={{
                        style: {
                          color: 'rgba(255,255,255,0.6)',
                        },
                      }}
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          borderRadius: '20px',
                          color: '#fff',
                          background: 'rgba(255,255,255,0.04)',

                          '& fieldset': {
                            borderColor: 'rgba(255,255,255,0.08)',
                          },

                          '&:hover fieldset': {
                            borderColor: 'rgba(250,204,21,0.4)',
                          },

                          '&.Mui-focused fieldset': {
                            borderColor: '#facc15',
                          },
                        },
                      }}
                    >
                      <MenuItem value="Abacus">Abacus Program</MenuItem>

                      <MenuItem value="Vedic Maths">Vedic Maths</MenuItem>

                      <MenuItem value="Brain Development">
                        Brain Development
                      </MenuItem>
                    </TextField>
                  </Grid>

                  {/* MESSAGE */}
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      multiline
                      rows={5}
                      label="Additional Message"
                      name="message"
                      onChange={handleChange}
                      InputLabelProps={{
                        style: {
                          color: 'rgba(255,255,255,0.6)',
                        },
                      }}
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          borderRadius: '24px',
                          color: '#fff',
                          background: 'rgba(255,255,255,0.04)',

                          '& fieldset': {
                            borderColor: 'rgba(255,255,255,0.08)',
                          },

                          '&:hover fieldset': {
                            borderColor: 'rgba(250,204,21,0.4)',
                          },

                          '&.Mui-focused fieldset': {
                            borderColor: '#facc15',
                          },
                        },
                      }}
                    />
                  </Grid>

                  {/* BUTTON */}
                  <Grid item xs={12}>
                    <Button
                      fullWidth
                      onClick={generatePDF}
                      variant="contained"
                      endIcon={<DownloadRoundedIcon />}
                      sx={{
                        height: 64,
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
                      Generate Admission PDF
                    </Button>
                  </Grid>

                  {/* SECONDARY BUTTON */}
                  <Grid item xs={12}>
                    <Button
                      fullWidth
                      variant="outlined"
                      endIcon={<ArrowForwardRoundedIcon />}
                      sx={{
                        height: 60,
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
                      Book Free Demo Class
                    </Button>
                  </Grid>
                </Grid>
              </Paper>
            </motion.div>
          </Grid>
        </Grid>
      </Container>

      {/* SUCCESS SNACKBAR */}
      <Snackbar
        open={open}
        autoHideDuration={3000}
        onClose={() => setOpen(false)}
      >
        <Alert
          severity="success"
          sx={{
            width: '100%',
            borderRadius: '16px',
          }}
        >
          Admission PDF generated successfully!
        </Alert>
      </Snackbar>
    </Box>
  );
}

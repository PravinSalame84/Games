import { motion } from 'framer-motion';

import { Fab, Tooltip, Zoom } from '@mui/material';

import WhatsAppIcon from '@mui/icons-material/WhatsApp';

export default function WhatsAppButton() {
  return (
    <Zoom in>
      <motion.div
        initial={{
          opacity: 0,
          scale: 0.7,
          y: 100,
        }}
        animate={{
          opacity: 1,
          scale: 1,
          y: 0,
        }}
        transition={{
          duration: 0.7,
          ease: 'easeOut',
        }}
        style={{
          position: 'fixed',
          bottom: 24,
          right: 24,
          zIndex: 9999,
        }}
      >
        {/* PULSE RING */}
        <motion.div
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.5, 0, 0.5],
          }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: '50%',
            background: 'rgba(37, 211, 102, 0.35)',
            zIndex: -1,
          }}
        />

        {/* FLOATING BUTTON */}
        <Tooltip title="Chat on WhatsApp" placement="left" arrow>
          <Fab
            component="a"
            href="https://wa.me/919834768220"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            sx={{
              width: {
                xs: 68,
                md: 78,
              },
              height: {
                xs: 68,
                md: 78,
              },
              background: 'linear-gradient(135deg,#25D366 0%,#16a34a 100%)',
              color: '#fff',
              boxShadow: '0 20px 60px rgba(37,211,102,0.45)',
              border: '4px solid rgba(255,255,255,0.9)',
              backdropFilter: 'blur(12px)',
              transition: 'all 0.35s ease',

              '&:hover': {
                background: 'linear-gradient(135deg,#25D366 0%,#15803d 100%)',
                transform: 'translateY(-6px) scale(1.08)',
                boxShadow: '0 30px 80px rgba(37,211,102,0.55)',
              },
            }}
          >
            {/* BOUNCE ICON */}
            <motion.div
              animate={{
                y: [0, -5, 0],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              <WhatsAppIcon
                sx={{
                  fontSize: {
                    xs: 34,
                    md: 40,
                  },
                }}
              />
            </motion.div>
          </Fab>
        </Tooltip>

        {/* FLOATING LABEL */}
        <motion.div
          animate={{
            y: [0, -4, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{
            position: 'absolute',
            right: '90px',
            top: '50%',
            transform: 'translateY(-50%)',
          }}
        >
          <div
            style={{
              background: 'rgba(15,23,42,0.92)',
              color: '#fff',
              padding: '12px 18px',
              borderRadius: '999px',
              fontWeight: 700,
              fontSize: '14px',
              whiteSpace: 'nowrap',
              backdropFilter: 'blur(12px)',
              boxShadow: '0 12px 40px rgba(0,0,0,0.22)',
              border: '1px solid rgba(255,255,255,0.08)',
            }}
          >
            Chat With Us
          </div>
        </motion.div>
      </motion.div>
    </Zoom>
  );
}

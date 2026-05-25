import { motion } from 'framer-motion';
import {
  ArrowRight,
  Brain,
  Calculator,
  Clock3,
  Phone,
  Sparkles,
  Star,
  Trophy,
} from 'lucide-react';

/* -------------------------------------------------------------------------- */
/*                                   THEME                                    */
/* -------------------------------------------------------------------------- */

export const theme = {
  colors: {
    primary: 'from-blue-700 via-blue-600 to-indigo-700',
    secondary: 'from-slate-950 via-blue-950 to-slate-900',
    accent: 'text-yellow-300',
    accentBg: 'bg-yellow-400',
    glass: 'bg-white/10 border border-white/10 backdrop-blur-xl',
    text: 'text-slate-200',
  },

  stats: [
    { value: '500+', label: 'Students Trained' },
    { value: '10+', label: 'Years Experience' },
    { value: '4.9★', label: 'Parent Ratings' },
    { value: '100%', label: 'Practical Learning' },
  ],

  features: [
    {
      icon: Brain,
      title: 'Brain Development',
    },
    {
      icon: Calculator,
      title: 'Mental Arithmetic',
    },
    {
      icon: Trophy,
      title: 'Competition Training',
    },
    {
      icon: Star,
      title: 'Confidence Building',
    },
  ],
};

/* -------------------------------------------------------------------------- */
/*                               REUSABLE UI                                  */
/* -------------------------------------------------------------------------- */

export const GlassCard = ({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <div className={`${theme.colors.glass} rounded-3xl shadow-2xl ${className}`}>
    {children}
  </div>
);

export const SectionBadge = ({ text }: { text: string }) => (
  <div className="inline-flex items-center gap-2 rounded-full bg-yellow-400 px-5 py-2 text-sm font-bold text-black shadow-xl">
    <Sparkles size={16} />
    {text}
  </div>
);

export const StatCard = ({
  value,
  label,
}: {
  value: string;
  label: string;
}) => (
  <motion.div
    whileHover={{ y: -4 }}
    transition={{ duration: 0.2 }}
    className={`${theme.colors.glass} rounded-2xl p-5 text-center`}
  >
    <h3 className={`text-3xl font-black ${theme.colors.accent}`}>{value}</h3>

    <p className="mt-1 text-sm text-slate-200">{label}</p>
  </motion.div>
);

export const FeatureCard = ({
  icon: Icon,
  title,
}: {
  icon: any;
  title: string;
}) => (
  <motion.div
    whileHover={{ x: 4 }}
    className={`${theme.colors.glass} flex items-center gap-4 rounded-2xl px-5 py-4`}
  >
    <div className="rounded-xl bg-yellow-400/15 p-3 text-yellow-300">
      <Icon size={22} />
    </div>

    <p className="font-semibold text-white">{title}</p>
  </motion.div>
);

export const PrimaryButton = ({ children }: { children: React.ReactNode }) => (
  <motion.button
    whileHover={{ scale: 1.04 }}
    whileTap={{ scale: 0.96 }}
    className="inline-flex items-center gap-2 rounded-full bg-yellow-400 px-8 py-4 font-bold text-black shadow-2xl transition hover:bg-yellow-300"
  >
    {children}
  </motion.button>
);

export const SecondaryButton = ({
  children,
}: {
  children: React.ReactNode;
}) => (
  <motion.button
    whileHover={{ scale: 1.04 }}
    whileTap={{ scale: 0.96 }}
    className={`${theme.colors.glass} inline-flex items-center gap-2 rounded-full px-8 py-4 font-semibold text-white hover:bg-white/20`}
  >
    {children}
  </motion.button>
);

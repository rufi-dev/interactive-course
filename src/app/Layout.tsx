import { Outlet } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import { GlassNavbar } from '../components/layout/GlassNavbar';
import { FooterMinimal } from '../components/layout/FooterMinimal';
import { SkipLink } from '../components/layout/SkipLink';

const pageVariants = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
};

export function Layout() {
  const location = useLocation();
  const isAuthPage = ['/sign-in', '/sign-up'].includes(location.pathname);
  const isQuizPage = location.pathname.startsWith('/quiz');
  const isPlayerPage = location.pathname.startsWith('/learn');

  const showNav = !isAuthPage && !isQuizPage;
  const showFooter = !isAuthPage && !isQuizPage && !isPlayerPage;

  return (
    <>
      <SkipLink />
      {showNav && <GlassNavbar />}
      <AnimatePresence mode="wait">
        <motion.main
          key={location.pathname}
          variants={pageVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="min-h-screen"
        >
          <Outlet />
        </motion.main>
      </AnimatePresence>
      {showFooter && <FooterMinimal />}
    </>
  );
}

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import WelcomeScreen from "./components/WelcomeScreen";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Story from "./components/Story";
import Events from "./components/Events";
import Countdown from "./components/Countdown";
import Venue from "./components/Venue";
import WarmRegards from "./components/WarmRegards";
import FloatingHearts from "./components/FloatingHearts";
import useSmoothScroll from "./useSmoothScroll";

function App() {
  useSmoothScroll();

  const [entered, setEntered] = useState(false);

  return (
    <div className="relative">
      <AnimatePresence mode="wait">
        {!entered ? (
          <motion.div
            key="welcome"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
          >
            <WelcomeScreen onEnter={() => setEntered(true)} />
          </motion.div>
        ) : (
          <motion.div
            key="main"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <FloatingHearts />

            <Navbar />
            <Hero />
            <Story />
            <Events />
            <Countdown />
            <Venue />
            <WarmRegards />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;

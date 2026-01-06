import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import AOS from 'aos';
import 'aos/dist/aos.css';
import { Typewriter } from 'react-simple-typewriter';

function App () {
  const [ Open, setOpen ] = useState(false);

  useEffect(() => {
    document.body.style.overflow = Open ? "hidden" : "auto";
  }, [Open]);

  useEffect(() => {
      AOS.init({ duration: 800, easing: 'ease-out', once: true });
  }, []);

  return (
    <>
    <header className="w-full shadow-md">
      <div className="flex items-center justify-between py-4">
        <p className="ml-4 font-extrabold text-2xl text-gray-900">$NVM</p>
        <button
        onClick={() => setOpen(!Open)}
        className='mr-6 text-black z-50'
        >
          {Open ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {Open && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ 
              duration: 0.4, 
              ease: 'easeInOut' 
            }}
            className="fixed inset-0 bg-white flex flex-col items-center justify-evenly space-y-8 text-xl font-medium z-40"
          >
            <nav className='mt-[80px]
            h-[400px] flex flex-col justify-evenly text-gray-600'>
              <p className='text-base font-extrabold hover:underline'>About.</p>
              <p className='text-base font-extrabold hover:underline'>Socials.</p>
              <p className='text-base font-extrabold hover:underline'>Security.</p>
              <p className='text-base font-extrabold hover:underline'>Philosophy.</p>
              <p className='text-base font-extrabold hover:underline'>Tokenomics.</p>
            </nav>
            <p className='text-lg font-extrabold text-gray-800'>Launch Incoming, don't miss out.</p>
          </motion.div>
        )}
      </AnimatePresence>
    </header>

    <section data-aos="fade-up" data-aos-delay="400" className='mt-28 flex flex-col items-center'>
        <img src="picture.jpg" className="w-48 h-48 lg:w-40 lg:h-40 rounded-lg shadow-lg object-cover"/>
        <p className="mt-6 font-extrabold text-2xl text-gray-900">$NVM</p>
        <p className="mt-6 ml-3 text-xl font-extrabold text-black">
          <Typewriter
            words={[ 'Never Verified Man.' ]}
            loop={false}
            cursor
            cursorStyle='|'
            typeSpeed={120}
            deleteSpeed={50}
            delaySpeed={1000}
          />
        </p>
        <p className="mt-6 ml-3 pr-5 text-lg font-medium text-gray-600">No Face. No Clout. No verification.</p>
        <button className="mt-6 p-3 bg-black text-white rounded-xl font-medium text-base">Join the Cult!</button>
      </section>
    </>
  )
}

export default App;
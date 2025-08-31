import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { currentUser } from '../data/mockData';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#1a1a2e] text-white shadow-lg">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <motion.div 
          className="flex items-center"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <motion.div
            whileHover={{ scale: 1.1, rotate: 5 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="text-2xl font-bold bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent">
              Revis<span className="text-blue-400">IA</span>
            </span>
          </motion.div>
        </motion.div>
        
        <div className="hidden md:flex items-center space-x-6">
          <NavItem icon="📊" text="Tableau de bord" isActive={true} />
          <NavItem icon="📚" text="Matières" />
          <NavItem icon="📝" text="Notes" />
          <NavItem icon="🎯" text="Quiz" />
          <NavItem icon="👥" text="Amis" />
        </div>
        
        <div className="flex items-center">
          <motion.div 
            className="relative"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="flex items-center space-x-3">
              <motion.div
                className="h-5 w-5 bg-green-500 rounded-full flex items-center justify-center"
                whileHover={{ scale: 1.2 }}
              >
                <span className="text-xs font-bold">5</span>
              </motion.div>
              <div className="relative">
                <motion.img 
                  src={currentUser.avatar} 
                  alt="Profil" 
                  className="h-10 w-10 rounded-full object-cover border-2 border-blue-500"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                />
                <div className="absolute bottom-0 right-0 h-3 w-3 bg-green-500 rounded-full border-2 border-[#1a1a2e]"></div>
              </div>
            </div>
            
            {isMenuOpen && (
              <motion.div 
                className="absolute right-0 mt-2 w-48 bg-[#16213e] rounded-lg shadow-xl py-2 z-50"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
              >
                <div className="px-4 py-2 border-b border-gray-700">
                  <p className="text-sm font-medium">{currentUser.name}</p>
                  <p className="text-xs text-gray-400">Étudiant</p>
                </div>
                <div className="py-1">
                  <MenuItem text="Mon profil" />
                  <MenuItem text="Paramètres" />
                  <MenuItem text="Aide" />
                  <MenuItem text="Déconnexion" />
                </div>
              </motion.div>
            )}
          </motion.div>
          
          <div className="md:hidden ml-4">
            <button
              className="text-white p-1"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>
      
      {isMenuOpen && (
        <motion.div 
          className="md:hidden bg-[#16213e] px-4 py-2"
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          <MobileNavItem icon="📊" text="Tableau de bord" isActive={true} />
          <MobileNavItem icon="📚" text="Matières" />
          <MobileNavItem icon="📝" text="Notes" />
          <MobileNavItem icon="🎯" text="Quiz" />
          <MobileNavItem icon="👥" text="Amis" />
        </motion.div>
      )}
    </header>
  );
};

interface NavItemProps {
  icon: string;
  text: string;
  isActive?: boolean;
}

const NavItem: React.FC<NavItemProps> = ({ icon, text, isActive }) => (
  <motion.div
    className={`flex items-center space-x-1 cursor-pointer py-1 px-2 rounded-lg ${
      isActive ? 'bg-blue-600' : 'hover:bg-blue-700'
    }`}
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
  >
    <span className="text-lg">{icon}</span>
    <span className={`font-medium ${isActive ? 'text-white' : 'text-gray-200'}`}>{text}</span>
  </motion.div>
);

const MobileNavItem: React.FC<NavItemProps> = ({ icon, text, isActive }) => (
  <motion.div
    className={`flex items-center space-x-3 py-3 border-b border-gray-700 ${
      isActive ? 'text-blue-400' : 'text-gray-300'
    }`}
    whileHover={{ x: 5 }}
  >
    <span className="text-xl">{icon}</span>
    <span className="font-medium">{text}</span>
  </motion.div>
);

interface MenuItemProps {
  text: string;
}

const MenuItem: React.FC<MenuItemProps> = ({ text }) => (
  <motion.div
    className="px-4 py-2 text-sm text-gray-200 hover:bg-blue-700 cursor-pointer"
    whileHover={{ x: 5 }}
  >
    {text}
  </motion.div>
);

export default Header;

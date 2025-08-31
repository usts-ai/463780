import React from 'react';
import { motion } from 'framer-motion';
import { upcomingEvents } from '../data/mockData';

const UpcomingEvents: React.FC = () => {
  return (
    <div className="bg-[#16213e] rounded-xl p-5 shadow-lg">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-bold text-white">À venir</h3>
        <motion.button 
          className="text-sm text-blue-400 hover:text-blue-300 flex items-center"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <span>Calendrier</span>
          <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </motion.button>
      </div>
      
      <div className="space-y-3 mt-2">
        {upcomingEvents.map((event, index) => (
          <motion.div 
            key={event.id}
            className="bg-[#0f0f1a] p-3 rounded-lg flex items-center"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ x: 5 }}
            viewport={{ once: true }}
          >
            <div 
              className="w-10 h-10 rounded-lg flex items-center justify-center text-white mr-3"
              style={{ backgroundColor: event.color }}
            >
              {event.subject === 'Mathématiques' && '📊'}
              {event.subject === 'Anglais' && '🇬🇧'}
              {event.subject === 'SVT' && '🌱'}
            </div>
            <div>
              <h4 className="text-white text-sm font-medium">{event.title}</h4>
              <p className="text-gray-400 text-xs">{event.date}</p>
            </div>
            <button className="ml-auto text-gray-400 hover:text-white">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
              </svg>
            </button>
          </motion.div>
        ))}
      </div>
      
      <motion.button
        className="w-full mt-4 py-2.5 rounded-lg border border-blue-600 text-blue-400 font-medium flex items-center justify-center"
        whileHover={{ scale: 1.02, backgroundColor: 'rgba(37, 99, 235, 0.1)' }}
        whileTap={{ scale: 0.98 }}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        viewport={{ once: true }}
      >
        <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
          <path fillRule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clipRule="evenodd"></path>
        </svg>
        Ajouter un événement
      </motion.button>
    </div>
  );
};

export default UpcomingEvents;

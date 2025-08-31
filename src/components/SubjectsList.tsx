import React from 'react';
import { motion } from 'framer-motion';
import { subjects } from '../data/mockData';

const SubjectsList: React.FC = () => {
  return (
    <div className="bg-[#16213e] rounded-xl p-5 shadow-lg">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-bold text-white">Mes matières</h3>
        <motion.button 
          className="text-sm text-blue-400 hover:text-blue-300 flex items-center"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <span>Voir tout</span>
          <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </motion.button>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3">
        {subjects.slice(0, 4).map((subject, index) => (
          <motion.div
            key={subject.id}
            className="bg-[#0f0f1a] rounded-lg p-4 relative overflow-hidden cursor-pointer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ 
              y: -5,
              transition: { duration: 0.2 }
            }}
            viewport={{ once: true }}
          >
            <div className="absolute right-0 top-0 w-20 h-20 opacity-10 flex items-center justify-center">
              <span className="text-5xl">{subject.icon}</span>
            </div>
            <div className="flex items-center mb-3">
              <div 
                className="w-10 h-10 rounded-lg flex items-center justify-center mr-3 text-xl"
                style={{ backgroundColor: subject.color }}
              >
                {subject.icon}
              </div>
              <h4 className="font-bold text-white">{subject.name}</h4>
            </div>
            <div className="mb-2">
              <div className="flex justify-between text-xs text-gray-400 mb-1">
                <span>Progression</span>
                <span>{subject.progress}%</span>
              </div>
              <div className="w-full h-1.5 bg-gray-700 rounded-full">
                <motion.div 
                  className="h-full rounded-full" 
                  style={{ backgroundColor: subject.color, width: `${subject.progress}%` }}
                  initial={{ width: 0 }}
                  whileInView={{ width: `${subject.progress}%` }}
                  transition={{ duration: 0.8, delay: 0.1 + index * 0.1 }}
                  viewport={{ once: true }}
                />
              </div>
            </div>
            <div className="flex justify-between text-xs mt-3">
              <div className="flex items-center text-gray-400">
                <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                  <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z"></path>
                  <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd"></path>
                </svg>
                <span>{subject.noteCount} notes</span>
              </div>
              <div className="flex items-center text-gray-400">
                <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                  <path d="M5 4a1 1 0 00-2 0v7.268a2 2 0 000 3.464V16a1 1 0 102 0v-1.268a2 2 0 000-3.464V4zM11 4a1 1 0 10-2 0v1.268a2 2 0 000 3.464V16a1 1 0 102 0V8.732a2 2 0 000-3.464V4zM16 3a1 1 0 011 1v7.268a2 2 0 010 3.464V16a1 1 0 11-2 0v-1.268a2 2 0 010-3.464V4a1 1 0 011-1z"></path>
                </svg>
                <span>{subject.quizCount} quiz</span>
              </div>
            </div>
            {subject.lastSession && (
              <motion.div 
                className="text-xs text-gray-400 mt-2 bg-gray-800 py-1 px-2 rounded-full inline-block"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: 0.5 + index * 0.1 }}
                viewport={{ once: true }}
              >
                Dernière session: {subject.lastSession}
              </motion.div>
            )}
          </motion.div>
        ))}
      </div>

      <motion.button
        className="w-full mt-4 py-3 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium flex items-center justify-center"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        viewport={{ once: true }}
      >
        <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
          <path fillRule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clipRule="evenodd"></path>
        </svg>
        Ajouter une matière
      </motion.button>
    </div>
  );
};

export default SubjectsList;

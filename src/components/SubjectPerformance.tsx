import React from 'react';
import { motion } from 'framer-motion';
import { subjectProgress } from '../data/mockData';

const SubjectPerformance: React.FC = () => {
  return (
    <div className="bg-[#16213e] rounded-xl p-5 shadow-lg">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-bold text-white">Performances par matière</h3>
        <motion.button 
          className="text-sm bg-blue-600 hover:bg-blue-700 text-white py-1 px-3 rounded-lg flex items-center"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <span>Trimestre</span>
          <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </motion.button>
      </div>
      
      <div className="space-y-4">
        {subjectProgress.map((subject, index) => (
          <div key={index} className="mb-3">
            <div className="flex justify-between mb-1">
              <span className="text-sm text-gray-300">{subject.subject}</span>
              <span className="text-sm font-medium text-white">{subject.score}/100</span>
            </div>
            <div className="w-full h-2 bg-gray-700 rounded-full overflow-hidden">
              <motion.div 
                className="h-full rounded-full" 
                style={{ backgroundColor: subject.color }}
                initial={{ width: 0 }}
                whileInView={{ width: `${subject.score}%` }}
                transition={{ duration: 1, delay: index * 0.1 }}
                viewport={{ once: true }}
              />
            </div>
          </div>
        ))}
      </div>
      
      <motion.div 
        className="mt-6 p-3 bg-gradient-to-r from-blue-900 to-purple-900 bg-opacity-50 rounded-lg"
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        viewport={{ once: true }}
      >
        <div className="flex items-center">
          <div className="rounded-full p-2 bg-blue-600 bg-opacity-30 mr-3">
            <svg className="w-5 h-5 text-blue-400" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          </div>
          <div>
            <h4 className="text-white text-sm font-medium">Meilleure progression</h4>
            <p className="text-gray-400 text-xs">+15% en Anglais ce mois</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default SubjectPerformance;

import React from 'react';
import { motion } from 'framer-motion';
import { recentQuizzes, subjects } from '../data/mockData';

const RecentQuizzes: React.FC = () => {
  return (
    <div className="bg-[#16213e] rounded-xl p-5 shadow-lg">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-bold text-white">Quiz récents</h3>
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
      
      <div className="space-y-3 mt-2">
        {recentQuizzes.map((quiz, index) => {
          const subject = subjects.find(s => s.id === quiz.subjectId);
          
          return (
            <motion.div 
              key={quiz.id}
              className="bg-[#0f0f1a] p-3 rounded-lg"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              viewport={{ once: true }}
            >
              <div className="flex items-center mb-2">
                <div 
                  className="w-10 h-10 rounded-lg flex items-center justify-center mr-3 text-xl"
                  style={{ backgroundColor: subject?.color }}
                >
                  {subject?.icon}
                </div>
                <div>
                  <h4 className="text-white text-sm font-medium">{quiz.title}</h4>
                  <p className="text-gray-400 text-xs">{subject?.name} • {quiz.questions} questions</p>
                </div>
                <div className={`ml-auto px-2 py-1 text-xs rounded-full ${
                  quiz.difficulty === 'facile' ? 'bg-green-900 text-green-300' : 
                  quiz.difficulty === 'moyen' ? 'bg-yellow-900 text-yellow-300' : 
                  'bg-red-900 text-red-300'
                }`}>
                  {quiz.difficulty}
                </div>
              </div>
              
              <div className="flex items-center justify-between text-xs mt-2">
                <div className="flex-1">
                  <p className="text-gray-400 mb-1">Dernier score</p>
                  <div className="flex items-center">
                    <span className="text-white font-bold mr-1">{quiz.lastScore}%</span>
                    <div className="flex-1 h-1.5 bg-gray-700 rounded-full">
                      <motion.div 
                        className="h-full rounded-full bg-gradient-to-r from-blue-500 to-purple-500" 
                        style={{ width: `${quiz.lastScore}%` }}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${quiz.lastScore}%` }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                        viewport={{ once: true }}
                      />
                    </div>
                  </div>
                </div>
                
                <div className="flex-1 ml-4">
                  <p className="text-gray-400 mb-1">Meilleur score</p>
                  <div className="flex items-center">
                    <span className="text-white font-bold mr-1">{quiz.bestScore}%</span>
                    <div className="flex-1 h-1.5 bg-gray-700 rounded-full">
                      <motion.div 
                        className="h-full rounded-full bg-gradient-to-r from-green-500 to-teal-500" 
                        style={{ width: `${quiz.bestScore}%` }}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${quiz.bestScore}%` }}
                        transition={{ duration: 0.8, delay: 0.5 }}
                        viewport={{ once: true }}
                      />
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="mt-3 flex space-x-2">
                <motion.button 
                  className="flex-1 py-2 rounded-lg bg-blue-600 bg-opacity-20 text-blue-400 text-sm font-medium"
                  whileHover={{ scale: 1.02, backgroundColor: 'rgba(37, 99, 235, 0.3)' }}
                  whileTap={{ scale: 0.98 }}
                >
                  Revoir
                </motion.button>
                <motion.button 
                  className="flex-1 py-2 rounded-lg bg-purple-600 text-white text-sm font-medium"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Refaire
                </motion.button>
              </div>
            </motion.div>
          );
        })}
      </div>
      
      <motion.button
        className="w-full mt-4 py-2.5 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium flex items-center justify-center"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        viewport={{ once: true }}
      >
        <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
          <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM11 13a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"></path>
        </svg>
        Découvrir plus de quiz
      </motion.button>
    </div>
  );
};

export default RecentQuizzes;

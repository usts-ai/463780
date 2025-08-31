import React from 'react';
import { motion } from 'framer-motion';
import { weeklyProgress } from '../data/mockData';

const ActivityChart: React.FC = () => {
  const maxStudyMinutes = Math.max(...weeklyProgress.map(day => day.studyMinutes));
  
  return (
    <div className="bg-[#16213e] rounded-xl p-5 shadow-lg">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-bold text-white">Activité hebdomadaire</h3>
        <motion.button 
          className="text-sm bg-blue-600 hover:bg-blue-700 text-white py-1 px-3 rounded-lg flex items-center"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <span>Cette semaine</span>
          <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </motion.button>
      </div>
      
      <div className="flex items-end justify-between h-40 mb-2">
        {weeklyProgress.map((day, index) => {
          const height = (day.studyMinutes / maxStudyMinutes) * 100;
          const isToday = index === 4; // Vendredi comme exemple de jour actuel
          
          return (
            <motion.div 
              key={day.day}
              className="relative flex flex-col items-center group"
              initial={{ height: 0 }}
              whileInView={{ height: `${height}%` }}
              transition={{ duration: 0.5, delay: index * 0.1, type: "spring" }}
              viewport={{ once: true }}
            >
              <div className="absolute -top-10 opacity-0 group-hover:opacity-100 transition-opacity bg-blue-600 text-white text-xs rounded py-1 px-2 pointer-events-none">
                {day.studyMinutes} min
              </div>
              <motion.div 
                className={`w-6 sm:w-10 rounded-t-lg ${isToday ? 'bg-gradient-to-t from-blue-600 to-purple-600' : 'bg-blue-600 bg-opacity-60'}`}
                style={{ height: `${height}%` }}
                whileHover={{ scaleY: 1.1 }}
                initial={{ scaleY: 0 }}
                animate={{ scaleY: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              />
              <div className={`text-xs mt-2 ${isToday ? 'text-blue-400 font-bold' : 'text-gray-400'}`}>{day.day}</div>
            </motion.div>
          );
        })}
      </div>
      
      <div className="border-t border-gray-700 pt-4 mt-2">
        <div className="flex justify-between items-center">
          <div>
            <p className="text-gray-400 text-xs">Temps total</p>
            <p className="text-white font-bold text-lg">
              {weeklyProgress.reduce((acc, day) => acc + day.studyMinutes, 0)} minutes
            </p>
          </div>
          <div className="text-right">
            <p className="text-gray-400 text-xs">Moyenne quotidienne</p>
            <p className="text-white font-bold text-lg">
              {Math.round(weeklyProgress.reduce((acc, day) => acc + day.studyMinutes, 0) / weeklyProgress.length)} minutes
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ActivityChart;

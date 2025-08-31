import React from 'react';
import { motion } from 'framer-motion';

interface StatCardProps {
  icon: string;
  title: string;
  value: number | string;
  suffix?: string;
  color: string;
  delay?: number;
}

const StatCard: React.FC<StatCardProps> = ({ icon, title, value, suffix = '', color, delay = 0 }) => {
  return (
    <motion.div 
      className={`bg-[#16213e] rounded-xl shadow-lg overflow-hidden`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: delay }}
      whileHover={{ y: -5, boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.3)' }}
      viewport={{ once: true }}
    >
      <div className="p-5">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-400 text-sm font-medium mb-1">{title}</p>
            <h3 className="text-white text-2xl font-bold flex items-center">
              {value}{suffix && <span className="ml-1 text-base text-gray-400">{suffix}</span>}
            </h3>
          </div>
          <div className={`text-3xl p-2 rounded-lg ${color}`}>
            {icon}
          </div>
        </div>
        <div className={`h-1 w-full mt-4 rounded-full bg-gray-700`}>
          <motion.div 
            className={`h-full ${color} rounded-full`} 
            initial={{ width: 0 }}
            whileInView={{ width: '70%' }}
            transition={{ duration: 1, delay: delay + 0.3 }}
            viewport={{ once: true }}
          />
        </div>
      </div>
    </motion.div>
  );
};

export default StatCard;

import React from 'react';
import { motion } from 'framer-motion';
import { currentUser } from '../data/mockData';

const FriendsList: React.FC = () => {
  const { friends } = currentUser;

  return (
    <div className="bg-[#16213e] rounded-xl p-5 shadow-lg">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-bold text-white">Mes amis</h3>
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
        {friends.map((friend, index) => (
          <motion.div 
            key={friend.id}
            className="bg-[#0f0f1a] p-3 rounded-lg flex items-center"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ x: 5 }}
            viewport={{ once: true }}
          >
            <div className="relative mr-3">
              <img 
                src={friend.avatar} 
                alt={friend.name} 
                className="w-10 h-10 rounded-full object-cover"
              />
              <div className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-[#0f0f1a] ${
                friend.status === 'online' ? 'bg-green-500' :
                friend.status === 'studying' ? 'bg-yellow-500' : 'bg-gray-500'
              }`}></div>
            </div>
            <div>
              <h4 className="text-white text-sm font-medium">{friend.name}</h4>
              <p className="text-gray-400 text-xs capitalize">{friend.status}</p>
            </div>
            <div className="ml-auto flex space-x-2">
              <motion.button 
                className="w-8 h-8 rounded-full bg-blue-600 bg-opacity-20 hover:bg-opacity-30 flex items-center justify-center text-blue-400"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                  <path d="M2 5a2 2 0 012-2h7a2 2 0 012 2v4a2 2 0 01-2 2H9l-3 3v-3H4a2 2 0 01-2-2V5z"></path>
                  <path d="M15 7v2a4 4 0 01-4 4H9.828l-1.766 1.767c.28.149.599.233.938.233h2l3 3v-3h2a2 2 0 002-2V9a2 2 0 00-2-2h-1z"></path>
                </svg>
              </motion.button>
              <motion.button 
                className="w-8 h-8 rounded-full bg-purple-600 bg-opacity-20 hover:bg-opacity-30 flex items-center justify-center text-purple-400"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                  <path d="M15 8a3 3 0 10-2.977-2.63l-4.94 2.47a3 3 0 100 4.319l4.94 2.47a3 3 0 10.895-1.789l-4.94-2.47a3.027 3.027 0 000-.74l4.94-2.47C13.456 7.68 14.19 8 15 8z"></path>
                </svg>
              </motion.button>
            </div>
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
          <path d="M8 9a3 3 0 100-6 3 3 0 000 6zM8 11a6 6 0 016 6H2a6 6 0 016-6zM16 7a1 1 0 10-2 0v1h-1a1 1 0 100 2h1v1a1 1 0 102 0v-1h1a1 1 0 100-2h-1V7z"></path>
        </svg>
        Ajouter un ami
      </motion.button>
    </div>
  );
};

export default FriendsList;

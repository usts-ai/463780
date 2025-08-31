import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import StatCard from '../components/StatCard';
import ActivityChart from '../components/ActivityChart';
import SubjectPerformance from '../components/SubjectPerformance';
import SubjectsList from '../components/SubjectsList';
import RecentQuizzes from '../components/RecentQuizzes';
import UpcomingEvents from '../components/UpcomingEvents';
import FriendsList from '../components/FriendsList';
import { currentUser } from '../data/mockData';

const Dashboard: React.FC = () => {
  useEffect(() => {
    document.body.style.backgroundColor = '#0F0F1A';
    document.body.style.overflowX = 'hidden';
    return () => {
      document.body.style.backgroundColor = '';
      document.body.style.overflowX = '';
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#0F0F1A] text-white">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        {/* Hero Section avec animation */}
        <motion.div 
          className="mb-8 relative"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500 rounded-full filter blur-3xl opacity-10 -z-10" />
          <div className="absolute bottom-0 left-20 w-64 h-64 bg-purple-500 rounded-full filter blur-3xl opacity-10 -z-10" />
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h1 className="text-2xl md:text-3xl font-bold">
              Bonjour, <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">{currentUser.name}</span>
            </h1>
            <p className="text-gray-400 mt-2">Bienvenue sur ton tableau de bord. Tu as étudié pendant <span className="text-white font-medium">{currentUser.statistics.studyHours} heures</span> ce mois-ci!</p>
          </motion.div>
          
          {/* Streak Animation */}
          <motion.div 
            className="mt-4 bg-gradient-to-r from-blue-900 to-purple-900 rounded-lg p-4 shadow-lg flex items-center"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <div className="bg-gradient-to-r from-blue-500 to-purple-500 p-3 rounded-full mr-4">
              <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                <path fillRule="evenodd" d="M12.395 2.553a1 1 0 00-1.45-.385c-.345.23-.614.558-.822.88-.214.33-.403.713-.57 1.116-.334.804-.614 1.768-.84 2.734a31.365 31.365 0 00-.613 3.58 2.64 2.64 0 01-.945-1.067c-.328-.68-.398-1.534-.398-2.654A1 1 0 005.05 6.05 6.981 6.981 0 003 11a7 7 0 1011.95-4.95c-.592-.591-.98-.985-1.348-1.467-.363-.476-.724-1.063-1.207-2.03zM12.12 15.12A3 3 0 017 13s.879.5 2.5.5c0-1 .5-4 1.25-4.5.5 1 .786 1.293 1.371 1.879A2.99 2.99 0 0113 13a2.99 2.99 0 01-.879 2.121z" clipRule="evenodd"></path>
              </svg>
            </div>
            <div>
              <h3 className="font-bold">Série en cours : {currentUser.streakDays} jours</h3>
              <p className="text-sm text-gray-300">Continue comme ça ! Tu te rapproches de ton record.</p>
            </div>
            <div className="ml-auto flex space-x-1">
              {[...Array(5)].map((_, i) => (
                <motion.div 
                  key={i}
                  className={`w-8 h-2 rounded-full ${i < currentUser.streakDays ? 'bg-gradient-to-r from-blue-500 to-purple-500' : 'bg-gray-700'}`}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.5 + i * 0.1 }}
                />
              ))}
            </div>
          </motion.div>
        </motion.div>
        
        {/* Statistiques */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <StatCard 
            icon="📊" 
            title="Quiz complétés" 
            value={currentUser.statistics.quizCompleted} 
            color="bg-gradient-to-br from-blue-600 to-blue-400 text-white"
            delay={0.1}
          />
          <StatCard 
            icon="📝" 
            title="Notes créées" 
            value={currentUser.statistics.notesCreated} 
            color="bg-gradient-to-br from-purple-600 to-purple-400 text-white"
            delay={0.2}
          />
          <StatCard 
            icon="⏱️" 
            title="Heures d'étude" 
            value={currentUser.statistics.studyHours} 
            suffix="h" 
            color="bg-gradient-to-br from-green-600 to-green-400 text-white"
            delay={0.3}
          />
          <StatCard 
            icon="🎯" 
            title="Score moyen" 
            value={currentUser.statistics.averageScore} 
            suffix="%" 
            color="bg-gradient-to-br from-yellow-600 to-yellow-400 text-white"
            delay={0.4}
          />
        </div>
        
        {/* Grille principale */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Colonne gauche */}
          <div className="lg:col-span-2 space-y-8">
            {/* Activité et Performance */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <ActivityChart />
              <SubjectPerformance />
            </div>
            
            {/* Liste des matières */}
            <SubjectsList />
            
            {/* Quiz récents */}
            <RecentQuizzes />
          </div>
          
          {/* Colonne droite */}
          <div className="space-y-8">
            {/* Composant d'action rapide */}
            <motion.div 
              className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-5 shadow-lg relative overflow-hidden"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              {/* Éléments décoratifs */}
              <div className="absolute -right-10 -top-10 w-40 h-40 bg-white opacity-10 rounded-full"></div>
              <div className="absolute -left-5 -bottom-5 w-20 h-20 bg-white opacity-10 rounded-full"></div>
              
              <h3 className="text-xl font-bold mb-3 relative z-10">Révision intelligente</h3>
              <p className="text-gray-200 text-sm mb-4 relative z-10">Laisse l'IA analyser tes performances et créer un programme de révision personnalisé.</p>
              
              <div className="flex space-x-3 relative z-10">
                <motion.button 
                  className="flex-1 py-2.5 bg-white text-blue-600 font-medium rounded-lg flex items-center justify-center"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd"></path>
                  </svg>
                  Démarrer
                </motion.button>
                <motion.button 
                  className="px-3 py-2.5 bg-blue-700 bg-opacity-50 text-white font-medium rounded-lg flex items-center justify-center"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd"></path>
                  </svg>
                </motion.button>
              </div>
            </motion.div>
            
            {/* Événements à venir */}
            <UpcomingEvents />
            
            {/* Liste d'amis */}
            <FriendsList />
            
            {/* Scan de document */}
            <motion.div 
              className="bg-[#16213e] rounded-xl p-5 shadow-lg relative overflow-hidden"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center mb-3">
                <div className="bg-gradient-to-r from-green-500 to-teal-500 p-2 rounded-lg text-white mr-3">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold">Scanner un document</h3>
              </div>
              
              <p className="text-gray-300 text-sm mb-4">Prends une photo de tes notes manuscrites pour les convertir en fiches numériques.</p>
              
              <motion.button 
                className="w-full py-2.5 bg-gradient-to-r from-green-500 to-teal-500 text-white font-medium rounded-lg flex items-center justify-center"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                  <path fillRule="evenodd" d="M4 5a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V7a2 2 0 00-2-2h-1.586a1 1 0 01-.707-.293l-1.121-1.121A2 2 0 0011.172 3H8.828a2 2 0 00-1.414.586L6.293 4.707A1 1 0 015.586 5H4zm6 9a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd"></path>
                </svg>
                Scanner maintenant
              </motion.button>
            </motion.div>
          </div>
        </div>
        
        {/* Section de témoignages flottants avec animation */}
        <motion.div 
          className="mt-12 mb-16 relative"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="absolute inset-0 flex items-center justify-center opacity-10">
            <div className="text-9xl font-bold text-white">"</div>
          </div>
          
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Ce que disent nos utilisateurs</h2>
            
            <div className="relative">
              <motion.div 
                className="bg-[#16213e] p-6 rounded-xl shadow-lg mb-6"
                initial={{ x: -100, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <p className="italic text-gray-300">"RevisIA a complètement transformé ma façon d'étudier. Les quiz personnalisés et les fiches générées automatiquement m'ont aidé à améliorer mes notes de manière significative."</p>
                <p className="mt-4 font-medium text-white">Léa Martin, Terminale S</p>
              </motion.div>
              
              <motion.div 
                className="bg-[#16213e] p-6 rounded-xl shadow-lg ml-auto max-w-lg"
                initial={{ x: 100, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
              >
                <p className="italic text-gray-300">"L'analyse de performance m'a permis d'identifier mes points faibles et de me concentrer sur ce qui était vraiment important. Je gagne un temps précieux dans mes révisions."</p>
                <p className="mt-4 font-medium text-white">Thomas Dubois, Licence de Droit</p>
              </motion.div>
            </div>
          </div>
        </motion.div>
        
        {/* Bannière d'appel à l'action */}
        <motion.div 
          className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 shadow-xl relative overflow-hidden mb-12"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          {/* Éléments décoratifs */}
          <div className="absolute -right-16 -top-16 w-64 h-64 bg-white opacity-10 rounded-full"></div>
          <div className="absolute -left-8 -bottom-8 w-32 h-32 bg-white opacity-10 rounded-full"></div>
          <div className="absolute right-32 bottom-8 w-16 h-16 bg-white opacity-10 rounded-full"></div>
          
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between">
            <div className="mb-6 md:mb-0">
              <h2 className="text-2xl md:text-3xl font-bold mb-2">Prêt à améliorer tes résultats ?</h2>
              <p className="text-blue-100">Invite tes amis et obtenez un mois d'abonnement Premium gratuit.</p>
            </div>
            
            <motion.button
              className="bg-white text-blue-600 py-3 px-6 rounded-lg font-bold shadow-lg flex items-center"
              whileHover={{ scale: 1.05, boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.3)' }}
              whileTap={{ scale: 0.95 }}
            >
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z"></path>
              </svg>
              Inviter des amis
            </motion.button>
          </div>
        </motion.div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Dashboard;

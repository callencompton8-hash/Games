/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Trophy, LayoutGrid, X, Play, Star } from 'lucide-react';
import gamesData from './games.json';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeGame, setActiveGame] = useState(null);

  const categories = useMemo(() => {
    const cats = ['All', ...new Set(gamesData.map(g => g.category))];
    return cats;
  }, []);

  const filteredGames = useMemo(() => {
    return gamesData.filter(game => {
      const matchesCategory = selectedCategory === 'All' || game.category === selectedCategory;
      const matchesSearch = game.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           game.category.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const heroGame = useMemo(() => gamesData.find(g => g.isHero) || gamesData[0], []);

  return (
    <div className="min-h-screen flex flex-col font-sans bg-bg-base text-text-main">
      {/* Header */}
      <header className="h-[70px] px-10 flex items-center justify-between nav-gradient sticky top-0 z-50">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => { setActiveGame(null); setSelectedCategory('All'); }}>
          <div className="w-6 h-6 bg-accent-primary rounded-[4px] box-glow" />
          <h1 className="text-[22px] font-extrabold tracking-[2px] uppercase">VOID GAMES</h1>
        </div>
        
        <nav className="hidden md:flex gap-8">
          {['Library', 'Community', 'Requests', 'Discord'].map((item) => (
            <button
              key={item}
              className={`text-[13px] font-semibold uppercase tracking-wider transition-colors hover:text-accent-primary ${
                item === 'Library' && !activeGame ? 'text-accent-primary text-glow' : 'text-text-dim'
              }`}
            >
              {item}
            </button>
          ))}
        </nav>

        <div className="relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-dim group-focus-within:text-accent-primary transition-colors" />
          <input
            type="text"
            placeholder="Search for a title..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-[240px] bg-bg-card border border-white/10 py-2 pl-11 pr-4 rounded-full text-[12px] text-text-dim focus:outline-none focus:border-accent-primary/50 focus:text-text-main transition-all"
          />
        </div>
      </header>

      <div className="flex-1 flex px-10 pb-10 gap-8">
        {/* Sidebar */}
        <aside className="w-[240px] hidden lg:flex flex-col gap-8 py-4">
          <section>
            <h3 className="text-[11px] uppercase text-text-dim tracking-[2px] mb-4">Genres</h3>
            <ul className="space-y-1">
              {categories.map((cat) => (
                <li key={cat}>
                  <button
                    onClick={() => { setSelectedCategory(cat); setActiveGame(null); }}
                    className={`w-full text-left py-2 text-[14px] flex items-center gap-3 transition-all ${
                      selectedCategory === cat ? 'text-accent-primary' : 'text-text-main/80 hover:text-accent-primary hover:translate-x-1'
                    }`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full transition-all ${
                      selectedCategory === cat ? 'bg-accent-primary box-glow' : 'bg-text-dim'
                    }`} />
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h3 className="text-[11px] uppercase text-text-dim tracking-[2px] mb-4">Trending</h3>
            <ul className="space-y-3">
              {gamesData.slice(0, 3).map((game) => (
                <li key={game.id}>
                  <button 
                    onClick={() => setActiveGame(game)}
                    className="text-[14px] text-text-main/80 hover:text-accent-primary transition-colors text-left"
                  >
                    {game.name}
                  </button>
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-auto">
            <div className="p-4 rounded-xl bg-bg-card border border-white/5">
              <div className="flex items-center gap-2 text-accent-primary mb-2">
                <Trophy className="w-4 h-4" />
                <span className="text-[12px] font-bold">PRO TIP</span>
              </div>
              <p className="text-[11px] text-text-dim leading-relaxed">
                Press F11 for full immersion. All games are verified secure and unblocked.
              </p>
            </div>
          </section>
        </aside>

        {/* Main Content */}
        <main className="flex-1 flex flex-col gap-8 py-4 overflow-hidden">
          <AnimatePresence mode="wait">
            {activeGame ? (
              <motion.div
                key="game-view"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="flex-1 flex flex-col gap-4"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <button 
                      onClick={() => setActiveGame(null)}
                      className="p-2 hover:bg-white/5 rounded-lg transition-colors"
                    >
                      <X className="w-6 h-6" />
                    </button>
                    <div>
                      <h2 className="text-2xl font-bold">{activeGame.name}</h2>
                      <p className="text-sm text-text-dim">{activeGame.category} • {activeGame.rating}★</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button className="px-4 py-2 bg-bg-card border border-white/10 rounded-lg text-sm hover:bg-white/5 transition-colors">Report</button>
                    <button className="px-4 py-2 bg-accent-primary text-bg-base font-bold rounded-lg text-sm box-glow">Favorite</button>
                  </div>
                </div>
                
                <div className="flex-1 bg-black rounded-2xl overflow-hidden border border-white/5 relative group">
                  <iframe
                    src={activeGame.iframeUrl}
                    className="w-full h-full border-none"
                    title={activeGame.name}
                    allowFullScreen
                  />
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="library-view"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col gap-8"
              >
                {/* Hero Banner */}
                {selectedCategory === 'All' && !searchQuery && (
                  <div className="hero-banner h-[240px] hero-gradient rounded-2xl relative p-10 flex flex-col justify-center border border-white/5 overflow-hidden hero-accent-glow">
                    <motion.div
                      initial={{ x: -20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 0.2 }}
                      className="z-10"
                    >
                      <h2 className="text-[32px] font-extrabold mb-2 uppercase tracking-tight">{heroGame.name}</h2>
                      <p className="text-[14px] text-text-dim max-w-[400px] mb-6 leading-relaxed">
                        {heroGame.description}
                      </p>
                      <button 
                        onClick={() => setActiveGame(heroGame)}
                        className="w-fit px-8 py-3 bg-accent-primary text-bg-base font-bold rounded-lg uppercase tracking-wider text-sm box-glow hover:scale-105 transition-transform"
                      >
                        Play Now
                      </button>
                    </motion.div>
                  </div>
                )}

                <div className="flex justify-between items-center">
                  <h3 className="text-[18px] font-bold">
                    {searchQuery ? `Search Results for "${searchQuery}"` : `${selectedCategory} Titles`}
                  </h3>
                  <div className="text-[13px] text-text-dim hover:text-accent-primary cursor-pointer transition-colors uppercase tracking-wider font-semibold">
                    View All
                  </div>
                </div>

                {/* Game Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                  {filteredGames.map((game, index) => (
                    <motion.div
                      key={game.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      whileHover={{ y: -5 }}
                      onClick={() => setActiveGame(game)}
                      className="group bg-bg-card rounded-xl border border-white/[0.03] hover:border-accent-primary/30 transition-all cursor-pointer relative overflow-hidden"
                    >
                      {game.isNew && (
                        <div className="absolute top-3 right-3 glass-badge px-2 py-1 rounded text-[10px] font-bold text-accent-primary border border-accent-primary/50 z-10">
                          NEW
                        </div>
                      )}
                      
                      <div className="aspect-[4/3] bg-[#252529] flex items-center justify-center text-4xl group-hover:scale-110 transition-transform duration-500">
                        {game.thumbnail}
                      </div>
                      
                      <div className="p-4">
                        <div className="flex justify-between items-start mb-1">
                          <h4 className="font-semibold text-[14px] group-hover:text-accent-primary transition-colors">{game.name}</h4>
                          <div className="flex items-center gap-1 text-[11px] text-text-dim">
                            <Star className="w-3 h-3 fill-accent-primary text-accent-primary" />
                            {game.rating}
                          </div>
                        </div>
                        <div className="text-[11px] text-text-dim uppercase tracking-wider">
                          {game.category}
                        </div>
                      </div>

                      {/* Hover Play Overlay */}
                      <div className="absolute inset-0 bg-accent-primary/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <div className="w-12 h-12 bg-accent-primary rounded-full flex items-center justify-center box-glow scale-0 group-hover:scale-100 transition-transform duration-300">
                          <Play className="w-6 h-6 text-bg-base fill-bg-base ml-1" />
                        </div>
                      </div>
                    </motion.div>
                  ))}
                  
                  {filteredGames.length === 0 && (
                    <div className="col-span-full py-20 flex flex-col items-center justify-center text-text-dim gap-4">
                      <LayoutGrid className="w-12 h-12 opacity-20" />
                      <p className="text-sm">No games found matching your criteria.</p>
                      <button 
                        onClick={() => { setSelectedCategory('All'); setSearchQuery(''); }}
                        className="text-accent-primary text-sm hover:underline"
                      >
                        Clear filters
                      </button>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>

      {/* Status Bar */}
      <footer className="h-[30px] bg-bg-surface border-t border-white/5 flex items-center px-10 justify-between text-[10px] text-text-dim uppercase tracking-widest">
        <div className="flex gap-6">
          <span>Server: US-EAST-01 • v2.4.1</span>
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
            4,281 Players Online
          </span>
        </div>
        <div className="hidden sm:block">
          Everything Unblocked & Secure • Void Network © 2026
        </div>
      </footer>
    </div>
  );
}

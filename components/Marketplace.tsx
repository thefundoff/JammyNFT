
import React, { useState, useMemo } from 'react';
import { NFTItem } from '../types';
import { MOCK_NFTS } from '../constants';
// Import the Button component used in the empty state
import Button from './Button';

interface MarketplaceProps {
  onBuy: (item: NFTItem) => void;
  onBid: (item: NFTItem) => void;
}

const Marketplace: React.FC<MarketplaceProps> = ({ onBuy, onBid }) => {
  const [search, setSearch] = useState('');
  const [selectedCollections, setSelectedCollections] = useState<string[]>([]);
  const [statusFilter, setStatusFilter] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState({ min: '', max: '' });
  const [appliedPriceRange, setAppliedPriceRange] = useState({ min: '', max: '' });
  const [sortBy, setSortBy] = useState('price_low');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  // Filtering Logic
  const filteredNFTs = useMemo(() => {
    let results = MOCK_NFTS.filter(nft => {
      // Search check
      const matchesSearch = nft.title.toLowerCase().includes(search.toLowerCase()) || 
                           nft.collection.toLowerCase().includes(search.toLowerCase());
      
      // Collection check
      const matchesCollection = selectedCollections.length === 0 || selectedCollections.includes(nft.collection);
      
      // Status check
      const matchesStatus = statusFilter.length === 0 || 
        (statusFilter.includes('Buy Now') && !nft.isAuction) || 
        (statusFilter.includes('On Auction') && nft.isAuction);
      
      // Price check
      const price = nft.price;
      const min = appliedPriceRange.min ? parseFloat(appliedPriceRange.min) : 0;
      const max = appliedPriceRange.max ? parseFloat(appliedPriceRange.max) : Infinity;
      const matchesPrice = price >= min && price <= max;

      return matchesSearch && matchesCollection && matchesStatus && matchesPrice;
    });

    // Sorting Logic
    results.sort((a, b) => {
      if (sortBy === 'price_low') return a.price - b.price;
      if (sortBy === 'price_high') return b.price - a.price;
      if (sortBy === 'newest') return b.id.localeCompare(a.id);
      return 0;
    });

    return results;
  }, [search, selectedCollections, statusFilter, appliedPriceRange, sortBy]);

  const toggleCollection = (name: string) => {
    setSelectedCollections(prev => 
      prev.includes(name) ? prev.filter(c => c !== name) : [...prev, name]
    );
  };

  const toggleStatus = (status: string) => {
    setStatusFilter(prev => 
      prev.includes(status) ? prev.filter(s => s !== status) : [...prev, status]
    );
  };

  const handleApplyPrice = () => {
    setAppliedPriceRange(priceRange);
  };

  const handleLoadMore = () => {
    setIsLoadingMore(true);
    setTimeout(() => {
      setIsLoadingMore(false);
      // In a real app, we'd append data here
    }, 1500);
  };

  const handleReset = () => {
    setSearch('');
    setSelectedCollections([]);
    setStatusFilter([]);
    setPriceRange({ min: '', max: '' });
    setAppliedPriceRange({ min: '', max: '' });
    setSortBy('price_low');
  };

  return (
    <div className="bg-[#1E1111] min-h-screen text-white font-body pb-20 selection:bg-[#FF5C00] selection:text-white">
      {/* Marketplace Header Nav */}
      <nav className="border-b border-gray-800/50 px-6 py-4 flex items-center justify-between sticky top-0 bg-[#1E1111]/90 backdrop-blur-md z-50">
        <div className="flex items-center gap-12">
          <div className="flex items-center gap-2 cursor-pointer group" onClick={() => window.location.reload()}>
             <div className="w-8 h-8 bg-[#FF5C00] rounded-lg flex items-center justify-center font-display text-white italic group-hover:rotate-12 transition-transform">J</div>
             <span className="font-display text-xl tracking-tight">jammyNFTs</span>
          </div>
          <div className="hidden md:flex gap-8 font-medium text-sm text-gray-400">
            <a href="#" className="text-white border-b-2 border-[#FF5C00] pb-1">Marketplace</a>
            <a href="#" className="hover:text-white transition-colors">Drops</a>
            <a href="#" className="hover:text-white transition-colors">Community</a>
            <a href="#" className="hover:text-white transition-colors">Creators</a>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button className="bg-[#FF5C00] px-6 py-2 rounded-full font-bold text-sm hover:scale-105 active:scale-95 transition-all shadow-lg shadow-orange-900/20">Connect Wallet</button>
          <button className="p-2 bg-gray-800/50 rounded-full hover:bg-gray-700 transition-colors">
            <i className="material-icons text-xl">search</i>
          </button>
          <button className="p-2 bg-gray-800/50 rounded-full hover:bg-gray-700 transition-colors relative">
            <i className="material-icons text-xl">shopping_bag</i>
            <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>
        </div>
      </nav>

      <div className="flex flex-col lg:flex-row gap-8 p-6 lg:p-10 max-w-[1600px] mx-auto">
        {/* Sidebar Filters */}
        <aside className="w-full lg:w-64 space-y-10 shrink-0">
          <div>
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-lg">Filters</h3>
              <button 
                className="text-[#FF5C00] text-sm font-bold hover:underline" 
                onClick={handleReset}
              >
                Reset
              </button>
            </div>
            
            <div className="space-y-6">
              <section>
                <h4 className="text-xs font-black uppercase tracking-widest text-gray-500 mb-4">Status</h4>
                <div className="space-y-3">
                  {['Buy Now', 'On Auction', 'New Releases'].map(status => {
                    const isActive = statusFilter.includes(status);
                    return (
                      <label 
                        key={status} 
                        className="flex items-center gap-3 cursor-pointer group"
                        onClick={() => toggleStatus(status)}
                      >
                        <div className={`w-5 h-5 rounded-full border-2 transition-all flex items-center justify-center ${isActive ? 'border-[#FF5C00] bg-[#FF5C00]/10' : 'border-gray-700'}`}>
                          <div className={`w-2.5 h-2.5 bg-[#FF5C00] rounded-full transition-opacity ${isActive ? 'opacity-100' : 'opacity-0'}`}></div>
                        </div>
                        <span className={`text-sm font-medium transition-colors ${isActive ? 'text-white' : 'text-gray-400 group-hover:text-white'}`}>{status}</span>
                      </label>
                    );
                  })}
                </div>
              </section>

              <section>
                <h4 className="text-xs font-black uppercase tracking-widest text-gray-500 mb-4">Price (ETH)</h4>
                <div className="flex items-center gap-3 mb-4">
                  <input 
                    type="number" 
                    placeholder="Min" 
                    className="w-full bg-[#2D1B1B] border border-gray-800 rounded-lg p-3 text-sm focus:outline-none focus:border-[#FF5C00] transition-colors"
                    value={priceRange.min}
                    onChange={(e) => setPriceRange(prev => ({ ...prev, min: e.target.value }))}
                  />
                  <span className="text-gray-600">to</span>
                  <input 
                    type="number" 
                    placeholder="Max" 
                    className="w-full bg-[#2D1B1B] border border-gray-800 rounded-lg p-3 text-sm focus:outline-none focus:border-[#FF5C00] transition-colors"
                    value={priceRange.max}
                    onChange={(e) => setPriceRange(prev => ({ ...prev, max: e.target.value }))}
                  />
                </div>
                <button 
                  className="w-full py-3 bg-[#2D1B1B] border border-gray-800 rounded-lg font-bold text-sm hover:border-[#FF5C00] hover:text-[#FF5C00] transition-all"
                  onClick={handleApplyPrice}
                >
                  Apply
                </button>
              </section>

              <section>
                <h4 className="text-xs font-black uppercase tracking-widest text-gray-500 mb-4">Collections</h4>
                <div className="space-y-4">
                  {[
                    { name: 'Cosmic Vibes', count: '240', color: 'bg-pink-500' },
                    { name: 'Retro Punks', count: '1.2k', color: 'bg-blue-500' },
                    { name: 'Liquid Dreams', count: '85', color: 'bg-green-500' },
                    { name: 'Golden Age', count: '400', color: 'bg-yellow-500' }
                  ].map(col => {
                    const isActive = selectedCollections.includes(col.name);
                    return (
                      <div 
                        key={col.name} 
                        className={`flex items-center justify-between cursor-pointer group p-2 rounded-xl transition-all ${isActive ? 'bg-gray-800 shadow-lg' : 'hover:bg-gray-800/30'}`}
                        onClick={() => toggleCollection(col.name)}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-8 h-8 rounded-full ${col.color} border-2 border-white/10 overflow-hidden shadow-inner`}></div>
                          <span className={`text-sm font-medium transition-colors ${isActive ? 'text-white' : 'text-gray-400 group-hover:text-white'}`}>{col.name}</span>
                        </div>
                        <span className="text-xs text-gray-600 font-bold">{col.count}</span>
                      </div>
                    );
                  })}
                </div>
              </section>
            </div>
          </div>
        </aside>

        {/* Main Feed */}
        <main className="flex-grow">
          <div className="mb-10">
            <div className="flex justify-between items-start mb-4">
              <h1 className="text-4xl lg:text-5xl font-display uppercase leading-tight">
                Explore the <span className="text-[#FF5C00]">Jammy</span> Collection
              </h1>
              <button 
                className="bg-transparent border border-gray-700 px-6 py-2 rounded-full font-bold text-sm flex items-center gap-2 hover:bg-gray-800 transition-all active:scale-95"
                onClick={() => alert("Minting interface coming soon!")}
              >
                <i className="material-icons text-sm">add</i>
                Create NFT
              </button>
            </div>
            <p className="text-gray-400 max-w-xl">Discover, collect, and sell extraordinary digital items from top artists in the community.</p>
          </div>

          {/* Controls Bar */}
          <div className="flex flex-col md:flex-row gap-4 mb-10 items-center justify-between bg-[#2D1B1B]/30 p-2 rounded-full border border-gray-800/50">
            <div className="relative w-full md:w-96">
              <i className="material-icons absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">search</i>
              <input 
                type="text" 
                placeholder="Search by name, collection, or artist..." 
                className="w-full bg-[#2D1B1B] border border-gray-800 rounded-full py-3 pl-12 pr-6 text-sm focus:outline-none focus:border-gray-600 transition-colors"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              {search && (
                <button 
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white"
                  onClick={() => setSearch('')}
                >
                  <i className="material-icons text-sm">close</i>
                </button>
              )}
            </div>
            <div className="flex items-center gap-4 w-full md:w-auto">
              <div className="relative flex-grow md:flex-grow-0">
                <select 
                  className="appearance-none w-full md:w-64 bg-[#2D1B1B] border border-gray-800 rounded-full py-3 px-6 text-sm focus:outline-none focus:border-gray-600 cursor-pointer"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="price_low">Price: Low to High</option>
                  <option value="price_high">Price: High to Low</option>
                  <option value="newest">Newest</option>
                </select>
                <i className="material-icons absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none">expand_more</i>
              </div>
              <div className="flex gap-1 bg-[#2D1B1B] p-1 rounded-full border border-gray-800">
                <button 
                  className={`p-2 rounded-full transition-all ${viewMode === 'grid' ? 'bg-gray-800 text-white shadow-md' : 'text-gray-500 hover:text-white'}`}
                  onClick={() => setViewMode('grid')}
                >
                  <i className="material-icons text-sm">grid_view</i>
                </button>
                <button 
                  className={`p-2 rounded-full transition-all ${viewMode === 'list' ? 'bg-gray-800 text-white shadow-md' : 'text-gray-500 hover:text-white'}`}
                  onClick={() => setViewMode('list')}
                >
                  <i className="material-icons text-sm">view_list</i>
                </button>
              </div>
            </div>
          </div>

          {/* NFT Grid / List View */}
          {filteredNFTs.length > 0 ? (
            <div className={viewMode === 'grid' 
              ? "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500" 
              : "flex flex-col gap-4 animate-in fade-in slide-in-from-bottom-4 duration-500"
            }>
              {filteredNFTs.map(nft => (
                viewMode === 'grid' ? (
                  <div key={nft.id} className="bg-[#2D1B1B] rounded-[32px] overflow-hidden border border-gray-800/50 hover:border-[#FF5C00]/50 hover:-translate-y-2 transition-all group shadow-xl">
                    <div className="relative aspect-square overflow-hidden m-2 rounded-[28px]">
                      <img src={nft.image} alt={nft.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                      {nft.timeLeft && (
                        <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full flex items-center gap-2 text-[10px] font-bold border border-white/10">
                          <i className="material-icons text-xs text-orange-400">schedule</i>
                          {nft.timeLeft}
                        </div>
                      )}
                      <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                         <button className="bg-white/20 backdrop-blur-md p-2 rounded-full hover:bg-white/40 transition-colors">
                            <i className="material-icons text-white text-sm">favorite_border</i>
                         </button>
                      </div>
                    </div>
                    <div className="p-6">
                      <div className="mb-6">
                        <h4 className="font-bold text-lg mb-1 group-hover:text-[#FF5C00] transition-colors">{nft.title}</h4>
                        <p className="text-gray-500 text-[10px] font-black uppercase tracking-widest">{nft.collection}</p>
                      </div>
                      
                      <div className="flex items-center justify-between pt-4 border-t border-gray-800/50">
                        <div>
                          <p className="text-[10px] font-black uppercase tracking-widest text-gray-600 mb-1">
                            {nft.isAuction ? 'Current Bid' : 'Price'}
                          </p>
                          <div className="flex items-baseline gap-2">
                            <span className="font-display text-xl text-white">{nft.price} ETH</span>
                            <span className="text-[10px] text-gray-600 font-bold">({nft.usdPrice})</span>
                          </div>
                        </div>
                        {nft.isAuction ? (
                          <button 
                            className="bg-gray-800 text-white px-5 py-2.5 rounded-full text-xs font-black uppercase hover:bg-[#FF5C00] transition-colors active:scale-90"
                            onClick={() => onBid(nft)}
                          >
                            Bid
                          </button>
                        ) : (
                          <button 
                            className="bg-[#FF5C00] text-white px-5 py-2.5 rounded-full text-xs font-black uppercase hover:bg-orange-600 transition-colors shadow-lg shadow-orange-900/40 active:scale-90"
                            onClick={() => onBuy(nft)}
                          >
                            Buy
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div key={nft.id} className="bg-[#2D1B1B] rounded-2xl overflow-hidden border border-gray-800/50 hover:border-[#FF5C00]/50 transition-all group flex items-center p-3 gap-6">
                    <img src={nft.image} alt={nft.title} className="w-20 h-20 rounded-xl object-cover" />
                    <div className="flex-grow grid grid-cols-2 md:grid-cols-4 items-center gap-4">
                      <div>
                        <h4 className="font-bold text-base mb-0.5 group-hover:text-[#FF5C00] transition-colors">{nft.title}</h4>
                        <p className="text-gray-500 text-[10px] font-black uppercase tracking-widest">{nft.collection}</p>
                      </div>
                      <div className="hidden md:block">
                        <p className="text-[10px] font-black uppercase tracking-widest text-gray-600 mb-1">Status</p>
                        <span className={`text-xs font-bold ${nft.isAuction ? 'text-orange-400' : 'text-green-400'}`}>
                          {nft.isAuction ? 'Auction' : 'Fixed Price'}
                        </span>
                      </div>
                      <div>
                        <p className="text-[10px] font-black uppercase tracking-widest text-gray-600 mb-1">Price</p>
                        <div className="flex items-baseline gap-2">
                          <span className="font-display text-lg">{nft.price} ETH</span>
                        </div>
                      </div>
                      <div className="flex justify-end">
                        <button 
                          className={`px-6 py-2 rounded-full text-xs font-black uppercase transition-all active:scale-95 ${nft.isAuction ? 'bg-gray-800 hover:bg-gray-700' : 'bg-[#FF5C00] hover:bg-orange-600 shadow-lg shadow-orange-900/20'}`}
                          onClick={() => nft.isAuction ? onBid(nft) : onBuy(nft)}
                        >
                          {nft.isAuction ? 'Place Bid' : 'Buy Now'}
                        </button>
                      </div>
                    </div>
                  </div>
                )
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-40 bg-[#2D1B1B]/10 rounded-[40px] border-2 border-dashed border-gray-800">
               <i className="material-icons text-6xl text-gray-700 mb-6">sentiment_dissatisfied</i>
               <h3 className="text-2xl font-display uppercase text-gray-500 mb-2">No items found</h3>
               <p className="text-gray-600 mb-8">Try adjusting your filters or search query.</p>
               <Button variant="outline" onClick={handleReset}>Clear All Filters</Button>
            </div>
          )}

          <div className="mt-16 flex justify-center">
             <button 
               className={`flex items-center gap-3 bg-transparent border border-gray-700 px-10 py-4 rounded-full font-bold text-sm hover:bg-gray-800 transition-all active:scale-95 ${isLoadingMore ? 'opacity-50 cursor-not-allowed' : ''}`}
               onClick={handleLoadMore}
               disabled={isLoadingMore}
             >
               <i className={`material-icons text-sm ${isLoadingMore ? 'animate-spin' : ''}`}>refresh</i>
               {isLoadingMore ? 'Loading Items...' : 'Load More Items'}
             </button>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Marketplace;

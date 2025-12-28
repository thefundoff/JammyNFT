
import React, { useState, useEffect } from 'react';
import Marquee from './components/Marquee';
import Header from './components/Header';
import Button from './components/Button';
import Modal from './components/Modal';
import Toast from './components/Toast';
import Marketplace from './components/Marketplace';
import { supabase, isSupabaseConfigured } from './lib/supabase';
import { NEWS_ITEMS as STATIC_NEWS } from './constants';
import { NewsItem, NFTItem } from './types';

const App: React.FC = () => {
  const [view, setView] = useState<'landing' | 'shop'>('landing');
  const [isWalletConnecting, setIsWalletConnecting] = useState(false);
  const [walletAddress, setWalletAddress] = useState<string | null>(null);
  const [activeModal, setActiveModal] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<{msg: string, type: 'success' | 'info' | 'error'} | null>(null);
  
  // Supabase State
  const [news, setNews] = useState<NewsItem[]>(STATIC_NEWS);
  const [isLoadingNews, setIsLoadingNews] = useState(true);
  const [subscriberEmail, setSubscriberEmail] = useState('');
  const [isSubscribing, setIsSubscribing] = useState(false);
  const [kindnessStory, setKindnessStory] = useState({ name: '', content: '' });

  const showToast = (msg: string, type: 'success' | 'info' | 'error' = 'info') => {
    setToastMessage({ msg, type });
  };

  // Fetch News from Supabase
  useEffect(() => {
    const fetchNews = async () => {
      if (!isSupabaseConfigured) {
        setIsLoadingNews(false);
        return;
      }

      setIsLoadingNews(true);
      try {
        const { data, error } = await supabase
          .from('news_items')
          .select('*')
          .order('created_at', { ascending: false });

        if (error) throw error;
        if (data && data.length > 0) setNews(data);
      } catch (err: any) {
        console.error('Error fetching news:', err.message || err);
      } finally {
        setIsLoadingNews(false);
      }
    };

    fetchNews();
  }, []);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!subscriberEmail) return;

    if (!isSupabaseConfigured) {
      showToast("Supabase not configured for subscriptions", 'info');
      return;
    }

    setIsSubscribing(true);
    try {
      const { error } = await supabase
        .from('subscribers')
        .insert([{ email: subscriberEmail }]);

      if (error) {
        if (error.code === '23505') throw new Error("Already subscribed!");
        throw error;
      }
      showToast("You're on the list! 🍪", 'success');
      setSubscriberEmail('');
    } catch (err: any) {
      showToast(err.message || "Something went wrong", 'error');
    } finally {
      setIsSubscribing(false);
    }
  };

  const handleSubmitStory = async () => {
    if (!kindnessStory.content) return;

    if (!isSupabaseConfigured) {
      showToast("Supabase not configured for stories", 'info');
      setKindnessStory({ name: '', content: '' });
      setActiveModal(null);
      return;
    }

    try {
      const { error } = await supabase
        .from('kindness_stories')
        .insert([{ 
          author_name: kindnessStory.name || 'Anonymous Jammy', 
          story_content: kindnessStory.content 
        }]);
      
      if (error) throw error;
      showToast("Story shared! You're amazing. ✨", 'success');
      setKindnessStory({ name: '', content: '' });
      setActiveModal(null);
    } catch (err: any) {
      showToast(err.message || "Could not save story", 'error');
    }
  };

  const handleLikeNews = async (id: string) => {
    showToast("Liked! +1 Sweetness", 'success');
  };

  const handleConnectWallet = () => {
    if (walletAddress) {
      setWalletAddress(null);
      showToast("Wallet Disconnected", 'info');
      return;
    }
    setIsWalletConnecting(true);
    setTimeout(() => {
      setIsWalletConnecting(false);
      setWalletAddress("0x72a...dF92");
      showToast("Wallet Connected Successfully!", 'success');
    }, 1500);
  };

  const handleBuyNFT = (nft: NFTItem) => {
    showToast(`Purchasing ${nft.title} for ${nft.price} ETH... Confirm in wallet!`, 'success');
  };

  const handleBidNFT = (nft: NFTItem) => {
    showToast(`Placing bid on ${nft.title}... High stakes!`, 'info');
  };

  // View Switcher
  if (view === 'shop') {
    return (
      <div className="bg-[#1E1111]">
        <Toast 
          message={toastMessage?.msg || ""} 
          isVisible={!!toastMessage} 
          onHide={() => setToastMessage(null)} 
          type={toastMessage?.type}
        />
        <Marketplace onBuy={handleBuyNFT} onBid={handleBidNFT} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background-light selection:bg-primary selection:text-white overflow-x-hidden">
      <Toast 
        message={toastMessage?.msg || ""} 
        isVisible={!!toastMessage} 
        onHide={() => setToastMessage(null)} 
        type={toastMessage?.type}
      />

      {/* Modals */}
      <Modal isOpen={activeModal === 'kindness'} onClose={() => setActiveModal(null)} title="Share Some Kindness" bgColor="bg-pink-100">
        <div className="space-y-4">
          <p className="font-bold text-gray-600 uppercase text-sm">Have a story about how you or someone else spread joy? Tell us!</p>
          <input 
            type="text" 
            placeholder="Your Name (Optional)"
            className="w-full p-4 border-4 border-black font-bold outline-none focus:bg-warm-yellow/20"
            value={kindnessStory.name}
            onChange={(e) => setKindnessStory({...kindnessStory, name: e.target.value})}
          />
          <textarea 
            placeholder="What happened?..."
            rows={4}
            className="w-full p-4 border-4 border-black font-bold outline-none focus:bg-warm-yellow/20"
            value={kindnessStory.content}
            onChange={(e) => setKindnessStory({...kindnessStory, content: e.target.value})}
          />
          <Button className="w-full py-4 text-xl" onClick={handleSubmitStory}>Submit Story</Button>
        </div>
      </Modal>

      <Modal isOpen={activeModal === 'lore'} onClose={() => setActiveModal(null)} title="The Jammy Prophecy" bgColor="bg-warm-yellow">
        <div className="prose prose-lg font-bold">
          <p>Long ago, in the sugary depths of the Northern Peaks, the first Jammy was born from a spark of pure joy and a fallen star cookie.</p>
          <p>The prophecy speaks of a Gathering where all Jammies unite to create a world of infinite sweetness.</p>
        </div>
      </Modal>

      <Modal isOpen={activeModal === 'buy'} onClose={() => setActiveModal(null)} title="Swap for $JAMMY">
        <div className="space-y-6">
          <div className="bg-gray-100 p-4 border-2 border-black rounded-xl">
            <label className="text-xs font-black uppercase mb-2 block">You Pay</label>
            <div className="flex justify-between items-center">
              <input type="number" placeholder="0.0" className="bg-transparent text-3xl font-display outline-none w-1/2" />
              <div className="bg-black text-white px-3 py-1 rounded-full text-sm font-bold">ETH</div>
            </div>
          </div>
          <Button className="w-full py-4 text-2xl" onClick={() => showToast("Swap functionality mocked!", 'info')}>Swap Now</Button>
        </div>
      </Modal>

      <Modal isOpen={activeModal === 'menu'} onClose={() => setActiveModal(null)} title="Navigation" bgColor="bg-warm-blue">
        <div className="grid grid-cols-1 gap-4 font-display text-4xl uppercase">
          <a href="#" onClick={(e) => { e.preventDefault(); setView('shop'); setActiveModal(null); }} className="border-b-2 border-black pb-2 hover:translate-x-4 transition-transform inline-block">Marketplace</a>
          {['Team', 'Lore', 'Media', 'Discord'].map(item => (
            <a key={item} href="#" onClick={(e) => { e.preventDefault(); setActiveModal(null); showToast(`Navigating to ${item}...`); }} className="border-b-2 border-black pb-2 hover:translate-x-4 transition-transform inline-block">{item}</a>
          ))}
        </div>
      </Modal>

      <Marquee text="$JAMMY NOW LIVE" bgColor="bg-black" textColor="text-white" />
      <Header onMenuClick={() => setActiveModal('menu')} onBuyClick={() => setActiveModal('buy')} />

      {/* Sweet Treats Section */}
      <section className="bg-primary border-b-2 border-black overflow-hidden relative">
        <div className="container mx-auto px-4 py-20 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <h2 className="font-display text-7xl md:text-8xl text-stroke uppercase leading-none mb-10 transform -rotate-2">Sweet<br/>Treats</h2>
            <img alt="Floating Jammy" className="w-48 h-48 rounded-full border-4 border-black absolute -top-10 -right-10 hidden lg:block animate-bounce shadow-hard bg-white cursor-pointer" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAJGK5CaLXibg3ChTzQu_hi6XjNdeWw7sfsxXiY6lNwvPFkLcWQzVuakrtmd2uax-Ihe1YQ_2kZRzxSrGE7fct-paGW3UayogzrL36V-TS1ZSlDN002RRAq0rt45spPGpbnVnJT3cV-QhTVLfiICWD7V5dftMKxCGNS2QNiwgLNwMCUECBCZ-qfu1WtfigcEBFgMD77mMvvadU4H4hFSLcR5NRwY7MXQlcHVObNxwptje-egrguY1-QpPiz5_6VYxc0L8lNoU025p0" onClick={() => showToast("Wheee! I'm floating!", 'success')} />
            <div className="relative inline-block">
              <img alt="Main Character" className="w-80 h-80 object-contain mx-auto md:mx-0 filter drop-shadow-[8px_8px_0_rgba(0,0,0,1)] bg-white rounded-xl p-4 border-4 border-black" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCZp6Dsf3--pLR4KzmN70ugjrtpxU-8yK1-kwIumBadFlZ4L-IFrmETuSaM0t4_-wSwSCRFUsr7ZGPGMpmydmUctsNmKwI4R5CSMZy3yHYNf-A2rmTTjBUzbsFQ4XSZenDYPedQmSjgKKReouBRstZp82bc87blDfjSHzaZHg1jYZJDi3ulVbkGIwWZ1vyiWbG-R6T8-b3vRxJr72qaGD4MYVfO9InNsnMJtZGoSyLUsjFs6lKWEOskxKjUBE3GWoNsDRZ-5cyFxYo" />
            </div>
          </div>
          <div className="text-white font-bold space-y-8 text-xl md:text-2xl leading-relaxed">
            <p>WELCOME TO THE WORLD OF JAMMYNFTS. A WEB3-BORN BRAND THAT FOSTERS CREATIVITY, FREEDOM, AND SWEETNESS.</p>
            <p>THE JAMMY BRAND PRODUCES CONTENT, MERCHANDISE, TOYS, AND DIGITAL COLLECTIBLES.</p>
          </div>
        </div>
      </section>

      {/* Lore & Shop Split Section */}
      <section className="grid grid-cols-1 md:grid-cols-2 border-b-2 border-black">
        <div onClick={() => setActiveModal('lore')} className="bg-warm-yellow p-12 flex flex-col justify-between border-b-2 md:border-b-0 md:border-r-2 border-black relative overflow-hidden group min-h-[400px] cursor-pointer">
          <div className="relative z-10">
            <h3 className="font-display text-5xl md:text-7xl text-stroke-sm uppercase leading-none mb-4">The Jammy<br/>Prophecy</h3>
            <p className="font-bold text-xl mb-8 uppercase tracking-wide">LEARN ABOUT THE JAMMY LORE</p>
            <Button variant="ghost" className="text-2xl" showIcon>Discover</Button>
          </div>
          <img alt="Lore" className="absolute bottom-4 right-4 w-40 h-40 object-cover rounded-full border-4 border-black shadow-hard transform group-hover:scale-110 group-hover:rotate-[20deg] transition-transform rotate-12 bg-white" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBnqRq4GTp1Cykl_4Tens-2aa6S45aeo5RHWSGoEiBznhzBc7gXuQPVswBueCqv5oAZ29niPeXGy4KRqkbJNy4nB0DEPKOiWuidf6NclUMrfPRqQYG_R015yy1RO60ubyLG0N6a7-jjCe7xk3FvotjfESQdIByjoVb5BmPB4RRDiVq61KcSj6BcM8bFDechYdx85uTLJzku4xYZu8zjx1DOlEfbmKN6d07i9pFjgQnivZSr1WKkeH0Z9lbZ4AChELFe1wZiEVm4pOw" />
        </div>
        <div onClick={() => setView('shop')} className="bg-pink-200 p-12 flex flex-col justify-between relative overflow-hidden group min-h-[400px] cursor-pointer">
          <div className="relative z-10">
            <h3 className="font-display text-5xl md:text-7xl text-stroke-sm uppercase leading-none mb-4">Shop Toys &<br/>Figurines</h3>
            <p className="font-bold text-xl mb-8 uppercase tracking-wide">START YOUR COLLECTION TODAY!</p>
            <Button variant="ghost" className="text-2xl" showIcon>Shop Now</Button>
          </div>
          <img alt="Shop" className="absolute bottom-4 right-4 w-48 h-48 object-cover rounded-full border-4 border-black shadow-hard transform group-hover:scale-110 group-hover:rotate-[-10deg] transition-transform -rotate-6 bg-white" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCPB6y0r_lPuLUzBARfRz6NAx31O4cDRJkxu60Qn-xWBwfEvjHdmoEl6xbSy9GJuy-MwIYyWB58PVFDlhgSUoEzjpVlMk2x8uBGlszCCfl_n6C1TmJhWSoaPbHUvJFAaPudxT8LZ6QsNe_P-owSUEAHmsKC6oZ_Z7ZU1B2MDwdVIuUlZ9tl1z_-lKw_U-hsVjcs2iRKEvvZ7liCsF46DNWWrtZTxWyeikkwqn3n2enu_XIXZKnTmFzM0ov8wCAil4d-lySgOTi55Ts" />
        </div>
      </section>

      {/* Lil Jammys Section */}
      <section className="bg-warm-blue py-24 border-b-2 border-black relative overflow-hidden text-center">
        <h2 className="font-display text-7xl md:text-9xl text-stroke uppercase mb-8 tracking-tight">Lil Jammys</h2>
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            <div className="bg-warm-yellow rounded-3xl border-4 border-black p-8 relative h-96 flex items-center justify-center shadow-hard group overflow-hidden">
              <img alt="Highlight Jammy" className="w-56 h-56 object-cover rounded-full border-4 border-black shadow-lg bg-white z-10" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBTT0sVTBqkL75We-SQp9wrplhxBE5FmqJXu7Qo9Fhk1pH_0ndxyHaOTKWih-hnV7tNJlbBsO8SjXuPG-lXqZsy3QH0yoiileHe4SX58_vlt46ANjKFoQXk350ffSEMEVFIboowhVXxGl6Klc8TYHgg_5J6BHO5wkCMPF-vdTgso4yef9Iq_G_5u4ok-yCqQUmSf-QchNAjbGnIasTO3YkloCCTUrtFBypZoAo7myTZ-Ixzuyk2ku73aygXOR5v7DaaUb2nOTMuQ5U" />
            </div>
            <div className="bg-white rounded-3xl border-4 border-black p-10 text-left shadow-hard flex flex-col justify-between">
              <div>
                <h3 className="font-display text-4xl lg:text-5xl uppercase mb-6 leading-none">Claim Free Lil Jammys now.</h3>
              </div>
              <div className="mt-8 relative">
                <Button variant={walletAddress ? "outline" : "secondary"} className="w-full text-3xl py-6" onClick={handleConnectWallet} isLoading={isWalletConnecting}>
                  {walletAddress ? walletAddress : "Connect Wallet"}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Media & Discord Section */}
      <section className="bg-background-light py-20 px-4">
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl">
          <div onClick={() => showToast("Loading Jammy Media...", 'info')} className="bg-background-light rounded-3xl border-4 border-black p-8 flex flex-col justify-between h-96 shadow-hard group relative overflow-hidden cursor-pointer hover:bg-white transition-colors">
            <h3 className="font-display text-6xl uppercase text-stroke-sm mb-4">Jammy<br/>Media</h3>
            <Button variant="ghost" className="text-2xl relative z-10" showIcon>View Media</Button>
          </div>
          
          <div className="md:col-span-2 bg-pink-100 rounded-3xl border-4 border-black p-12 flex flex-col md:flex-row items-center justify-between shadow-hard group relative overflow-hidden">
            <div className="z-10 text-center md:text-left">
              <h3 className="font-display text-6xl lg:text-8xl uppercase text-stroke-sm mb-6 leading-none">Jammy<br/>Kindness</h3>
              <p className="font-bold text-xl mb-8 uppercase tracking-wide">SHARE YOUR STORY OF JOY.</p>
              <Button variant="secondary" className="text-2xl px-12 py-4" onClick={() => setActiveModal('kindness')}>Submit Your Story</Button>
            </div>
            <img alt="Happy Jammy" className="w-80 h-80 object-cover rounded-full border-4 border-black bg-white shadow-hard relative transform hover:rotate-6 transition-transform cursor-pointer" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB65jtU5cyCYQZfP5SDUORao2NzlnZejXxS8DpQpJneZ5B2vc-vh7Lud929Sfsh633CQ-HkBskh08-Mdn46ebLwfB69D6WBdD6oLf2-JIlmYMzztQuAKMpUBBmOIFplsUwuLQcGXThD1FTc_n6Qrs2ndM7viVQxw33AtZ7PmRDLRGzDfYh4s48q8g_sNEGmlPPQO5JhuIU1Ii865hipnsrydhiJXntNdKWVxg07A4KpxPcCeED-05Xm6HC8Xx9y2-1VwBBPwkKoNF8" onClick={() => showToast("Be kind! 🍪", 'success')} />
          </div>
        </div>
      </section>

      {/* News Section */}
      <section className="bg-warm-blue py-24 border-t-2 border-black relative">
        <div className="container mx-auto px-4">
          <div className="flex items-end mb-16 px-4">
            <h2 className="font-display text-7xl md:text-9xl text-stroke uppercase leading-none">Word on<br/>The Street</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {news.map((item) => (
              <div key={item.id} className="bg-white rounded-2xl border-4 border-black overflow-hidden shadow-hard flex flex-col group h-full">
                <div className="h-56 bg-gray-100 border-b-4 border-black relative overflow-hidden">
                  {item.isNew && <span className="absolute top-4 left-4 bg-primary text-white font-display uppercase px-4 py-1 border-2 border-black transform -rotate-3 z-10 shadow-sm">Just In!</span>}
                  <img className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500" src={item.bannerImage} alt={item.title} />
                </div>
                <div className="p-8 flex-grow flex flex-col justify-between">
                  <h4 className="font-display text-3xl uppercase mb-8 leading-tight">{item.title}</h4>
                  <div className="flex items-center justify-between pt-6 border-t-2 border-gray-100">
                    <div className="flex items-center">
                      <img className="w-12 h-12 rounded-full border-2 border-black mr-4" src={item.authorImage} alt={item.author} />
                      <div className="text-xs font-black uppercase leading-tight">{item.author}<br/><span className="text-gray-400 font-bold">{item.source}</span></div>
                    </div>
                    <button onClick={() => handleLikeNews(item.id)} className="w-12 h-12 border-2 border-black rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                      <i className="material-icons">favorite_border</i>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer & Newsletter */}
      <footer className="bg-background-dark text-white pt-24 pb-12 border-t-4 border-black relative">
        <div className="absolute top-0 left-0 w-full transform -translate-y-full">
          <Marquee text="JOIN THE GATHERING! SIGN UP FOR SWEET UPDATES!" bgColor="bg-primary" textColor="text-white" separator="🍪" className="border-b-4 border-black" />
        </div>

        <div className="container mx-auto px-4 mt-8">
          <div className="mb-16 max-w-xl mx-auto text-center">
            <h5 className="font-display text-4xl uppercase mb-6 text-primary">Stay in the Loop</h5>
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-4">
              <input 
                type="email" 
                placeholder="YOUR@EMAIL.COM" 
                className="flex-grow p-4 border-4 border-black text-black font-bold outline-none uppercase"
                value={subscriberEmail}
                onChange={(e) => setSubscriberEmail(e.target.value)}
              />
              <Button disabled={isSubscribing} className="py-4 px-8 text-xl">
                {isSubscribing ? 'Subscribing...' : 'Subscribe'}
              </Button>
            </form>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-start mb-16 gap-12">
            <div className="grid grid-cols-2 gap-x-16 gap-y-6 font-display text-4xl lg:text-6xl uppercase text-stroke-sm">
              <a href="#" className="hover:text-primary transition-all">Team</a>
              <a href="#" onClick={(e) => { e.preventDefault(); setView('shop'); }} className="hover:text-primary transition-all">Shop</a>
              <a href="#" onClick={(e) => { e.preventDefault(); setActiveModal('lore'); }} className="hover:text-primary transition-all">Lore</a>
              <a href="#" className="hover:text-primary transition-all">Discord</a>
            </div>
            
            <div className="flex flex-wrap gap-4">
              {['play_arrow', 'forum', 'alternate_email', 'camera_alt'].map((icon, i) => (
                <a key={i} href="#" className="bg-gray-700 w-16 h-16 rounded-xl flex items-center justify-center border-2 border-white shadow-hard-sm hover:bg-primary transition-all">
                  <i className="material-icons text-white text-3xl">{icon}</i>
                </a>
              ))}
            </div>
          </div>
          <div className="text-center pt-10 border-t border-gray-700/50 text-xs font-bold tracking-widest text-gray-500">
            <p>COPYRIGHT © 2025 -- JAMMY HOLDINGS, INC. -- ALL RIGHTS RESERVED</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;

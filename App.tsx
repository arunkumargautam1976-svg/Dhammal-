
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import NewsCard from './components/NewsCard';
import BottomNav from './components/BottomNav';
import { MOCK_NEWS } from './constants';
import { NewsArticle, Category } from './types';
import { searchNews, getAiSummary } from './services/geminiService';

const App: React.FC = () => {
  const [currentCategory, setCurrentCategory] = useState<string>('होम');
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null);
  const [aiSearchResults, setAiSearchResults] = useState<{ text: string; sources: any[] } | null>(null);
  const [isSearching, setIsSearching] = useState(false);
  const [aiSummary, setAiSummary] = useState<string | null>(null);
  const [isSummarizing, setIsSummarizing] = useState(false);

  const filteredNews = currentCategory === 'होम' 
    ? MOCK_NEWS 
    : MOCK_NEWS.filter(news => news.category === currentCategory);

  const handleSearch = async (query: string) => {
    setIsSearching(true);
    setAiSearchResults(null);
    setSelectedArticle(null);
    try {
      const results = await searchNews(query);
      setAiSearchResults(results);
    } catch (err) {
      alert("खोज के दौरान त्रुटि हुई।");
    } finally {
      setIsSearching(false);
    }
  };

  const handleArticleClick = async (article: NewsArticle) => {
    setSelectedArticle(article);
    setAiSearchResults(null);
    setAiSummary(null);
    setIsSummarizing(true);
    
    // Auto-generate AI summary for the selected article
    try {
      const summary = await getAiSummary(article);
      setAiSummary(summary);
    } catch (err) {
      setAiSummary("सारांश लोड नहीं हो सका।");
    } finally {
      setIsSummarizing(false);
    }

    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen pb-20 md:pb-10">
      <Header 
        currentCategory={currentCategory} 
        onCategoryChange={(cat) => {
          setCurrentCategory(cat);
          setSelectedArticle(null);
          setAiSearchResults(null);
        }}
        onSearch={handleSearch}
      />

      <main className="max-w-7xl mx-auto px-4 py-6">
        
        {/* Loading State */}
        {isSearching && (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-red-600"></div>
            <p className="text-gray-600 font-bold">एआई से ताजा खबरें खोज रहे हैं...</p>
          </div>
        )}

        {/* AI Search Results View */}
        {aiSearchResults && !isSearching && (
          <div className="bg-white p-6 rounded-lg shadow-sm border border-red-100 mb-8 animate-fade-in">
            <div className="flex items-center gap-2 mb-4">
              <span className="bg-red-600 text-white px-3 py-1 rounded-full text-xs font-bold uppercase">AI परिणाम</span>
              <h2 className="text-xl font-bold">एआई न्यूज़ सर्च</h2>
            </div>
            <div className="prose prose-red max-w-none text-gray-800 text-lg leading-relaxed whitespace-pre-wrap">
              {aiSearchResults.text}
            </div>
            {aiSearchResults.sources.length > 0 && (
              <div className="mt-6 pt-6 border-t border-gray-100">
                <h3 className="text-sm font-bold text-gray-500 mb-2">संदर्भ (Sources):</h3>
                <div className="flex flex-wrap gap-2">
                  {aiSearchResults.sources.map((source, idx) => (
                    <a 
                      key={idx} 
                      href={source.web?.uri || '#'} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-xs bg-gray-100 hover:bg-red-50 text-red-600 py-1 px-3 rounded-md border border-gray-200 transition-colors"
                    >
                      {source.web?.title || `स्रोत ${idx + 1}`}
                    </a>
                  ))}
                </div>
              </div>
            )}
            <button 
              onClick={() => setAiSearchResults(null)}
              className="mt-6 w-full py-2 border-2 border-gray-200 rounded-lg text-sm font-bold text-gray-500 hover:bg-gray-50 transition-colors"
            >
              वापस होम पर जाएं
            </button>
          </div>
        )}

        {/* Article Detail View */}
        {selectedArticle && !isSearching && !aiSearchResults && (
          <div className="max-w-4xl mx-auto animate-fade-in">
            <button 
              onClick={() => setSelectedArticle(null)}
              className="mb-4 text-red-600 font-bold flex items-center gap-2 hover:translate-x-[-4px] transition-transform"
            >
              <i className="fa-solid fa-arrow-left"></i> वापस
            </button>
            
            <article className="bg-white rounded-xl shadow-sm border overflow-hidden">
              <img src={selectedArticle.image} alt={selectedArticle.title} className="w-full aspect-video object-cover" />
              <div className="p-6">
                <div className="flex items-center gap-4 mb-3">
                  <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-xs font-bold uppercase">
                    {selectedArticle.category}
                  </span>
                  <span className="text-gray-400 text-xs font-medium">
                    {selectedArticle.publishedAt}
                  </span>
                </div>
                
                <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight mb-6">
                  {selectedArticle.title}
                </h1>

                {/* AI Summary Box */}
                <div className="bg-gradient-to-r from-red-50 to-orange-50 p-5 rounded-xl border border-red-100 mb-8">
                  <div className="flex items-center gap-2 mb-2 text-red-600 font-bold text-sm">
                    <i className="fa-solid fa-wand-magic-sparkles"></i>
                    AI न्यूज़ सारांश
                  </div>
                  {isSummarizing ? (
                    <div className="flex items-center gap-2 text-gray-500 text-sm animate-pulse">
                      <span>सारांश तैयार किया जा रहा है...</span>
                    </div>
                  ) : (
                    <p className="text-gray-700 leading-relaxed italic">
                      {aiSummary}
                    </p>
                  )}
                </div>

                <div className="prose prose-lg max-w-none text-gray-800 leading-loose">
                  {selectedArticle.content}
                </div>

                <div className="mt-8 pt-6 border-t flex flex-wrap gap-2">
                  {selectedArticle.tags.map(tag => (
                    <span key={tag} className="text-xs bg-gray-100 text-gray-600 px-3 py-1 rounded-full">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>

            {/* Recommendations */}
            <div className="mt-12">
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <span className="w-1.5 h-8 bg-red-600 rounded-full"></span>
                संबंधित खबरें
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {MOCK_NEWS.filter(n => n.id !== selectedArticle.id).slice(0, 2).map(article => (
                  <NewsCard key={article.id} article={article} onClick={handleArticleClick} />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Home Feed View */}
        {!selectedArticle && !aiSearchResults && !isSearching && (
          <>
            <div className="flex items-center justify-between mb-8 border-b-2 border-red-600 pb-2">
              <h2 className="text-2xl font-bold text-gray-900">
                {currentCategory === 'होम' ? 'ताजा खबरें' : currentCategory}
              </h2>
              <div className="text-xs text-gray-400 font-bold uppercase tracking-widest">
                DHAMMAL NEWS
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredNews.map((article) => (
                <NewsCard 
                  key={article.id} 
                  article={article} 
                  onClick={handleArticleClick}
                />
              ))}
              {filteredNews.length === 0 && (
                <div className="col-span-full py-20 text-center text-gray-500 font-medium">
                  इस श्रेणी में फिलहाल कोई खबर उपलब्ध नहीं है।
                </div>
              )}
            </div>

            {/* Viral Section */}
            {currentCategory === 'होम' && (
              <div className="mt-12 bg-gray-900 text-white p-8 rounded-2xl overflow-hidden relative">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                  <i className="fa-solid fa-fire text-9xl"></i>
                </div>
                <div className="relative z-10">
                  <span className="bg-red-600 px-4 py-1 rounded-full text-xs font-bold uppercase mb-4 inline-block">Trending</span>
                  <h3 className="text-3xl font-bold mb-4">बजट 2026: धमाल न्यूज़ विश्लेषण!</h3>
                  <p className="text-gray-400 max-w-xl mb-6">
                    हमारी टीम आपको दे रही है बजट का सबसे सटीक और सरल विश्लेषण। क्या सस्ता होगा और क्या महंगा? जानने के लिए जुड़े रहें।
                  </p>
                  <button className="bg-white text-gray-900 px-8 py-3 rounded-full font-bold hover:bg-red-600 hover:text-white transition-all transform hover:scale-105 active:scale-95">
                    पूरा पढ़ें
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </main>

      <footer className="bg-white border-t border-gray-200 mt-12 py-12 hidden md:block">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-red-600 mb-6">धमाल न्यूज़</h2>
          <div className="flex justify-center gap-6 mb-8 text-gray-400 text-2xl">
            <i className="fa-brands fa-facebook hover:text-blue-600 transition-colors cursor-pointer"></i>
            <i className="fa-brands fa-twitter hover:text-sky-400 transition-colors cursor-pointer"></i>
            <i className="fa-brands fa-instagram hover:text-pink-600 transition-colors cursor-pointer"></i>
            <i className="fa-brands fa-youtube hover:text-red-600 transition-colors cursor-pointer"></i>
          </div>
          <p className="text-gray-500 text-sm">
            © 2026 Dhammal News. सर्वाधिकार सुरक्षित।
          </p>
        </div>
      </footer>

      <BottomNav />
    </div>
  );
};

export default App;

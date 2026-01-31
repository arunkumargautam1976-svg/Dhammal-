
import React from 'react';
import { NewsArticle } from '../types';

interface NewsCardProps {
  article: NewsArticle;
  onClick: (article: NewsArticle) => void;
}

const NewsCard: React.FC<NewsCardProps> = ({ article, onClick }) => {
  return (
    <article 
      className="bg-white border-b md:border md:rounded-lg overflow-hidden cursor-pointer hover:shadow-lg transition-shadow duration-200"
      onClick={() => onClick(article)}
    >
      <div className="flex flex-col md:block">
        <div className="p-4 flex flex-col gap-2 order-2 md:order-none">
          <h2 className="text-xl font-bold leading-tight text-gray-900 group-hover:text-red-600">
            {article.title}
          </h2>
          <p className="text-gray-600 text-sm line-clamp-2 mt-1 hidden md:block">
            {article.description}
          </p>
          <div className="flex items-center justify-between mt-3">
            <span className="text-xs font-semibold text-red-600 uppercase tracking-wider">
              {article.category}
            </span>
            <div className="flex items-center gap-3 text-gray-400 text-sm">
              <i className="fa-regular fa-star cursor-pointer hover:text-yellow-500"></i>
              <span className="text-xs">{article.publishedAt}</span>
            </div>
          </div>
        </div>
        <div className="relative aspect-video order-1 md:order-none overflow-hidden">
          <img 
            src={article.image} 
            alt={article.title}
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
            loading="lazy"
          />
        </div>
      </div>
    </article>
  );
};

export default NewsCard;

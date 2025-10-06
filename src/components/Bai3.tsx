import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = 'https://api.spaceflightnewsapi.net/v4/articles?limit=10';

interface Article {
  id: number;
  title: string;
  url: string;   
  image_url: string;   
  summary: string;     
  published_at: string;
  news_site: string;
}
interface ApiResponse {
    results: Article[];
}

const Bai3: React.FC = () => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchArticles = async () => {
      setLoading(true);
      setArticles([]);

      try {
        const response = await axios.get<ApiResponse>(API_URL);
        setArticles(response.data.results);
      } catch (err) {
        console.error('Lỗi khi tải tin tức:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchArticles();
  }, []);

  if (loading) {
    return (
        <div style={{ padding: '20px' , maxWidth: '800px', margin: '0 auto' }}>
            <h1>Tin tức</h1>
            <p style={{ fontWeight: 'bold', color: '#007bff' }}>Đang tải...</p>
        </div>
    );
  }

  return (
    <div style={{ border: '2px solid #ddd', borderRadius: '10px', padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <h1>Tin tức</h1>
      {articles.length === 0 && !loading && (
          <p>Không tìm thấy tin tức nào.</p>
      )}

      {articles.map((article) => (
        <div 
          key={article.id} 
          style={{ marginBottom: '40px', paddingBottom: '20px', borderBottom: '1px solid #CCCCCC' }}
        >
          {article.image_url && (
            <img 
              src={article.image_url} 
              alt={article.title} 
              style={{ width: '100%', maxWidth: '300px', height: '200px', objectFit: 'cover', borderRadius: '5px', display: 'block' }}
            />
          )}

          <h2 style={{ fontSize: '24px', margin: '15px 0 10px 0' }}>
            {article.title}
          </h2>

          <p style={{ lineHeight: '1.5', color: '#444444' }}>
            {article.summary}
          </p>

          <a 
            href={article.url} 
            target="_blank" 
            rel="noopener noreferrer" 
            style={{ color: '#007bff', textDecoration: 'none', fontWeight: 'bold' }}
          >
            Đọc thêm tại {article.news_site}
          </a>

          <p style={{ fontSize: '14px', color: '#444444', marginTop: '5px' }}>
            Ngày đăng: {new Date(article.published_at).toLocaleDateString('vi-VN')}
          </p>
        </div>
      ))}
    </div>
  );
};

export default Bai3;
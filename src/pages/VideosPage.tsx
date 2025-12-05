import React, { useEffect, useState } from 'react';

interface VideoPost {
  id: number;
  title: string;
  body: string;
}

const VideosPage: React.FC = () => {
  const [videos, setVideos] = useState<VideoPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch(
          'https://jsonplaceholder.typicode.com/posts?_limit=6',
        );
        const data: VideoPost[] = await res.json();
        setVideos(data);
      } catch (e) {
        console.error(e);
        setError('Ошибка загрузки видео.');
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  return (
    <>
      <h1>Образовательные видео</h1>

      {loading && <p>Загрузка видео...</p>}
      {error && <p>{error}</p>}

      <div id="videos" className="cards">
        {!loading &&
          !error &&
          videos.map((video) => (
            <div className="card" key={video.id}>
              <h3>{video.title}</h3>
              <a
                href="https://youtu.be/dQw4w9WgXcQ"
                target="_blank"
                rel="noreferrer"
              >
                Смотреть видео
              </a>
            </div>
          ))}
      </div>
    </>
  );
};

export default VideosPage;

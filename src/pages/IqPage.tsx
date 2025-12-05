import React, { useState } from 'react';

interface RandomUserResponse {
  results: {
    name: {
      first: string;
      last: string;
    };
  }[];
}

const IqPage: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [html, setHtml] = useState<string>('Нажмите кнопку для расчета IQ');

  const handleClick = async () => {
    try {
      setLoading(true);

      const res = await fetch('https://randomuser.me/api/');
      const data: RandomUserResponse = await res.json();

      const iq = Math.floor(Math.random() * 80) + 80; // 80–159
      const userName = data.results[0].name.first;

      setHtml(
        `<h2>${userName}, ваш IQ: ${iq}</h2>
         <p>${iq > 120 ? 'Вы гений!' : 'Продолжайте развиваться!'}</p>`,
      );
    } catch (e) {
      console.error(e);
      setHtml('Ошибка при расчете IQ.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <h1>IQ NTCN</h1>
      <p>Проверка IQ в демо-формате</p>

      <div
        id="iq-result"
        className="widget"
        dangerouslySetInnerHTML={{ __html: html }}
      />

      <button id="iq-btn" onClick={handleClick} disabled={loading}>
        {loading ? 'Считаем...' : 'Проверить IQ'}
      </button>
    </>
  );
};

export default IqPage;

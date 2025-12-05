import React, { useState } from 'react';

interface DictionaryDefinition {
  definition: string;
}

interface DictionaryMeaning {
  definitions: DictionaryDefinition[];
}

interface DictionaryEntry {
  meanings: DictionaryMeaning[];
}

const TermsPage: React.FC = () => {
  const [term, setTerm] = useState('');
  const [html, setHtml] = useState<string>('');
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    const value = term.trim();
    if (!value) return;

    try {
      setLoading(true);
      setHtml('Загрузка...');

      const res = await fetch(
        `https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(
          value,
        )}`,
      );

      if (!res.ok) {
        throw new Error('Термин не найден');
      }

      const data: DictionaryEntry[] = await res.json();
      const meaning = data[0].meanings[0].definitions[0].definition;

      setHtml(`<strong>${value}:</strong> ${meaning}`);
    } catch (e) {
      console.error(e);
      setHtml(`Термин "${term}" не найден.`);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown: React.KeyboardEventHandler<HTMLInputElement> = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <>
      <h1>Словарь образовательных терминов</h1>
      <p>Введите термин, чтобы узнать его определение:</p>

      <input
        type="text"
        id="term-input"
        placeholder="Например: Algorithm"
        value={term}
        onChange={(e) => setTerm(e.target.value)}
        onKeyDown={handleKeyDown}
      />
      <button id="term-btn" onClick={handleSearch} disabled={loading}>
        {loading ? 'Ищем...' : 'Найти'}
      </button>

      <div
        id="term-result"
        className="widget"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </>
  );
};

export default TermsPage;

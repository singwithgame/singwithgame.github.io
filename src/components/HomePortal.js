import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import GameList from '@site/src/components/GameList';
import { filterGames } from '@site/src/utils/gameSearch';

export default function HomePortal() {
  const { siteConfig } = useDocusaurusContext();
  const allGames = siteConfig.customFields.games || [];

  const [query, setQuery] = useState('');
  const [liveStatus, setLiveStatus] = useState('');
  const inputRef = useRef(null);
  const inputId = useId();

  const trimmedQuery = query.trim();
  const isSearching = trimmedQuery.length > 0;

  const filteredGames = useMemo(
    () => filterGames(allGames, query),
    [allGames, query]
  );

  // Debounce polite screen-reader status announcements while typing
  useEffect(() => {
    if (!isSearching) {
      setLiveStatus('');
      return undefined;
    }
    const timer = setTimeout(() => {
      setLiveStatus(
        filteredGames.length > 0
          ? `검색 결과 ${filteredGames.length}개`
          : `'${trimmedQuery}'에 일치하는 게임이 없습니다.`
      );
    }, 300);
    return () => clearTimeout(timer);
  }, [isSearching, filteredGames.length, trimmedQuery]);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (inputRef.current) {
      inputRef.current.blur();
    }
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Enter') {
      if (event.nativeEvent.isComposing || event.keyCode === 229) {
        return;
      }
      event.preventDefault();
      if (inputRef.current) {
        inputRef.current.blur();
      }
    } else if (event.key === 'Escape' && query) {
      event.preventDefault();
      setQuery('');
    }
  };

  const handleClear = () => {
    setQuery('');
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  return (
    <>
      <search className="game-search-section">
        <form className="game-search__form" onSubmit={handleSubmit}>
          <label htmlFor={inputId} className="visually-hidden">
            보드게임 검색
          </label>
          <div className="game-search__box">
            <svg
              className="game-search__icon"
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              ref={inputRef}
              id={inputId}
              name="q"
              type="search"
              className="game-search__input"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="게임 검색 (예: 시계탑, 한밤늑, 크라켄, 8인)"
              autoComplete="off"
              autoCorrect="off"
              autoCapitalize="none"
              spellCheck={false}
              enterKeyHint="search"
            />
            {query && (
              <button
                type="button"
                className="game-search__clear"
                onClick={handleClear}
                aria-label="검색어 지우기"
              >
                <span aria-hidden="true">✕</span>
              </button>
            )}
          </div>
          <button type="submit" className="visually-hidden">
            검색
          </button>
        </form>
        <p className="visually-hidden" role="status" aria-live="polite" aria-atomic="true">
          {liveStatus}
        </p>
      </search>

      {isSearching ? (
        <>
          <h1 className="visually-hidden">Keep on Boardgaming</h1>
          <div className="container game-search__results-header">
            <p className="game-search__summary">
              {filteredGames.length > 0
                ? `'${trimmedQuery}' 검색 결과 (${filteredGames.length}개)`
                : `'${trimmedQuery}'에 일치하는 게임이 없습니다.`}
            </p>
          </div>
        </>
      ) : (
        <div className="hero hero-wrapper">
          <h1 className="hero__title" style={{ marginBottom: '2rem' }}>
            Keep on Boardgaming
          </h1>
          <img
            src="/img/hero.jpg"
            alt="Boardgaming Hero"
            className="hero-image"
          />
        </div>
      )}

      {isSearching && filteredGames.length === 0 ? (
        <div className="container game-search__empty">
          <p className="game-search__empty-hint">
            게임 이름, 줄임말(예: 한밤늑, ㅅㄱㅌ), 또는 인원수(예: 4인, 8인)로 다시 검색해 보세요.
          </p>
          <button
            type="button"
            className="button button--secondary sublink-btn"
            onClick={handleClear}
          >
            전체 게임 보기
          </button>
        </div>
      ) : (
        <GameList games={filteredGames} />
      )}
    </>
  );
}

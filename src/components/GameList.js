import React from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import GameCard from '@site/src/components/GameCard';

export default function GameList({ games: providedGames }) {
  const { siteConfig } = useDocusaurusContext();
  const games = providedGames ?? siteConfig.customFields.games ?? [];

  return (
    <div className="container" style={{ paddingBottom: '5rem' }}>
      <div className="row">
        {games.map((game) => (
          <GameCard
            key={game.title}
            {...game}
          />
        ))}
      </div>
    </div>
  );
}

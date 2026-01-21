import React from 'react';

interface JogoCardProps {
  timeCasa: string;
  timeFora: string;
  placar?: string;
}

const JogoCard: React.FC<JogoCardProps> = ({ timeCasa, timeFora, placar }) => {
  return (
    <div style={{
      backgroundColor: 'white',
      borderRadius: '8px',
      padding: '16px',
      boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
      margin: '10px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center'
    }}>
      <h3>{timeCasa} vs {timeFora}</h3>
      {placar && <p>Placar: {placar}</p>}
      <button style={{
        marginTop: '10px',
        padding: '8px 16px',
        backgroundColor: '#007bff',
        color: 'white',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer'
      }}>
        Palpitar
      </button>
    </div>
  );
};

export default JogoCard;

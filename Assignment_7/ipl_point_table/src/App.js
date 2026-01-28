import React from 'react';
import './App.css';

const iplData = [
  { rank: 1, team: "Gujarat Titans", played: 14, won: 10, lost: 4, nrr: "+0.809", pts: 20 },
  { rank: 2, team: "Chennai Super Kings", played: 14, won: 9, lost: 5, nrr: "+0.652", pts: 18 },
  { rank: 3, team: "Lucknow Super Giants", played: 14, won: 8, lost: 5, nrr: "+0.304", pts: 17 },
  { rank: 4, team: "Mumbai Indians", played: 14, won: 8, lost: 6, nrr: "-0.044", pts: 16 },
  { rank: 5, team: "Rajasthan Royals", played: 14, won: 7, lost: 7, nrr: "+0.148", pts: 14 },
  { rank: 6, team: "Royal Challengers Bangalore", played: 14, won: 7, lost: 7, nrr: "+0.135", pts: 14 },
  { rank: 7, team: "Kolkata Knight Riders", played: 14, won: 6, lost: 8, nrr: "-0.239", pts: 12 },
  { rank: 8, team: "Punjab Kings", played: 14, won: 6, lost: 8, nrr: "-0.304", pts: 12 },
  { rank: 9, team: "Delhi Capitals", played: 14, won: 5, lost: 9, nrr: "-0.808", pts: 10 },
  { rank: 10, team: "Sunrisers Hyderabad", played: 14, won: 4, lost: 10, nrr: "-0.590", pts: 8 },
];

function App() {
  return (
    <div className="table-container">
      <div className="table-header">
        <h1>IPL 2026 Points Table</h1>
      </div>
      <table>
        <thead>
          <tr>
            <th>Pos</th>
            <th style={{ textAlign: 'left' }}>Team</th>
            <th>P</th>
            <th>W</th>
            <th>L</th>
            <th>NRR</th>
            <th>Pts</th>
          </tr>
        </thead>
        <tbody>
          {iplData.map((data) => (
            <tr key={data.rank}>
              <td><span className="rank">{data.rank}</span></td>
              <td className="team-name">{data.team}</td>
              <td>{data.played}</td>
              <td>{data.won}</td>
              <td>{data.lost}</td>
              <td>{data.nrr}</td>
              <td className="pts">{data.pts}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
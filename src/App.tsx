import React from 'react';
import HistoricalDates from './components/HistoricalDates';
import { historicalPeriods } from './data/periods';

const App: React.FC = () => {
  return (
    <div className="app">
      <HistoricalDates periods={historicalPeriods} />
    </div>
  );
};

export default App;

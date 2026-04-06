import React from 'react';
import { AppCard } from '../shared';

interface StatisticCardProps {
  value: string | number;
  label: string;
}

const StatisticCard: React.FC<StatisticCardProps> = ({ value, label }) => {
  return (
    <AppCard className="items-center justify-center h-40 p-4!">
      <p className="text-lg font-semibold mb-4">{label}</p>
      <p className="text-4xl font-semibold">{value}</p>
    </AppCard>
  );
};

export default StatisticCard;
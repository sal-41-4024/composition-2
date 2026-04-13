import React from 'react';
import Weather from './Weather';
import TVSchedule from './TVSchedule';

interface ServicesProps {
  weather: {
    name: string;
    image: string;
    temperature: number;
    morningTemp: number;
    eveningTemp: number;
  };
  tvSchedule: {
    schedule: Array<{
      name: string;
      time: string;
      programTitle: string;
    }>;
  };
}

const Services: React.FC<ServicesProps> = ({ weather, tvSchedule }) => {
  /*
    Блок сервисов
  */
  return (
    <div>
      <Weather {...weather} />
      <TVSchedule schedule={tvSchedule.schedule} />
    </div>
  );
};

export default Services;
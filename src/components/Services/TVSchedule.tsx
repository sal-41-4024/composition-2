import React from 'react';
import TVChannel from './TVChannel';

interface TVScheduleProps {
  schedule: Array<{
    name: string;
    time: string;
    programTitle: string;
  }>;
}

const TVSchedule: React.FC<TVScheduleProps> = ({ schedule }) => {
  /*
   Рассписание телепрограммы
  */
  return (
    <div>
      <h3>TV Schedule</h3>
      {schedule.map((channel, index) => (
        <TVChannel key={index} {...channel} />
      ))}
    </div>
  );
};

export default TVSchedule;
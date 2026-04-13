interface TVChannelProps {
  name: string;
  time: string;
  programTitle: string;
}

const TVChannel: React.FC<TVChannelProps> = ({ name, time, programTitle }) => {
  /*
    Канал
  */
  return (
    <div>
      <p>Channel: {name}</p>
      <p>Time: {time}</p>
      <p>Program: {programTitle}</p>
    </div>
  );
};

export default TVChannel;
interface WeatherProps {
  name: string;
  image: string;
  temperature: number;
  morningTemp: number;
  eveningTemp: number;
}

const Weather: React.FC<WeatherProps> = ({ name, image, temperature, morningTemp, eveningTemp }) => {
  /*
    Погода
  */
  return (
    <div>
      <h3>{name}</h3>
      <img src={image} alt={name} />
      <p>{temperature}</p>
      <p>{morningTemp}</p>
      <p>{eveningTemp}</p>
    </div>
  );
};

export default Weather;
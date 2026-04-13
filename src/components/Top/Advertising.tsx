interface advertisingProps {
  image: string;
  title: string;
  text: string;
}

const Advertising: React.FC<advertisingProps> = ({ image, title, text }) => {
  /*
    Реклама сервиса
  */
  return (
    <div>
      <img src={image} alt="" />
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  );
};

export default Advertising;
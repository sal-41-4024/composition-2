

interface BannerProps {
  image: string;
}

const Banner: React.FC<BannerProps> = ({ image }) => {

  /*
    Рекламный баннер
  */
 
  return (
    <div>
      <img src={image} alt="Banner" />
    </div>
  );
};

export default Banner;
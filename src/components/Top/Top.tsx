import React from 'react';
import News from './News';
import Advertising from './Advertising';

interface TopProps {
  title: string;
  date: string;
  newsItems: Array<{
    image: string;
    text: string;
    link: string;
  }>;
  advertising: {
    image: string;
    title: string;
    text: string;
  };
}

const Top: React.FC<TopProps> = ({ title, date, newsItems, advertising }) => {
  /*
    Верхняя часть страницы
  */
 return (
    <div>
      <h1>{title}</h1>
      <p>{date}</p>
      <News title={title} date={date} newsItems={newsItems} />
      <Advertising image={advertising.image} title={advertising.title} text={advertising.text} />
    </div>
  );
};

export default Top;
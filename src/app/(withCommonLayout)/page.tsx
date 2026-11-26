import Banner from '@/components/home/Banner';
import HomeShop from '@/components/home/HomeShop';
import InstagramPhotes from '@/components/home/InstagramPhotes';
import Twinning from '@/components/home/Twinning';
import NavDecaration from '@/components/navbar/NavDecaration';
import React from 'react';

const page = () => {
  return (
    <div>
      <NavDecaration />
      <Banner/>
      <Twinning/>
      <HomeShop/>
      <InstagramPhotes/>
    </div>
  );
};

export default page;
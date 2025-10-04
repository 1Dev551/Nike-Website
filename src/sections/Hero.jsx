import Button from "../components/Button";
import { arrowRight } from "../assets/icons";
import { statistics } from '../constants/index';
import { bigShoe1 } from "../assets/images";
import { shoes } from "../constants/index";
import ShoeCard from "../components/ShoeCard";
import { useState } from "react";

const Hero = () => {
  const [ bigShoeImg, setBigShoeImg ] = useState(bigShoe1)
  return (
    <section className="w-full flex min-h-screen xl:flex-row flex-col justify-center gap-10 max-container ">
      <div className="relative xl:w-2/5 flex flex-col justify-center items-start w-full max-xl:padding-x pt-28 z-20">
        <p className="text-xl font-montserrat text-coral-red">Our Summer Collection</p>
        <h1 className="mt-20 text-8xl font-palanquin font-bold max-sm:text-[72px] max-sm:leading-[82]">
          <span className="xl:bg-white xl:whitespace-nowrap pr-10">The New Arrival</span>
          <br />
          <span className="text-coral-red mt-3 inline-block mr-4">Nike</span>
          Shoes
        </h1>
        <p className="font-montserrat text-slate-gray leading-8 text-lg mt-6 mb-14 sm:max-w-sm">Discover stylish Nike arrivals, quality comfort, and innovation for your active life.</p>

        <Button label='Shop now' iconURL={arrowRight} />

        <div className="flex justify-start items-start flex-wrap w-full mt-20 gap-16">
          {statistics.map((stat) => (
            <div key={stat.label}>
              <p className="font-palanquin text-4xl font-bold">{stat.value}</p>
              <p className="font-montserrat text-slate-gray">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="relative flex flex-1 justify-center items-center xl:min-h-screen max-xl:py-40 bg-primary bg-hero bg-cover bg-center">
        <img
          src={bigShoeImg}
          width={610}
          height={500}
          className="object-contain relative z-10"
        />
        <div className="flex sm:gap-6 gap-4 absolute -bottom-[5%] sm:left-[10%] max-sm:px-6">
          {shoes.map((shoe) => (
            <div key={shoe}>
              <ShoeCard
                imageURL={shoe}
                changeBigShoeImage={(shoe) => {
                  setBigShoeImg(shoe)
                }}
                bigShoeImg={bigShoeImg}
              />
            </div>
          ))}
        </div>
      </div>  
    </section>
  )
}

export default Hero
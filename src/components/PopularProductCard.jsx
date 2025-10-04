import { star } from "../assets/icons"

const PopularProductCard = ({ imgURL, name, price }) => {
  return (
    <div className='flex flex-1s flex-col w-full max-sm:w-full'>
      
        <img
          src={imgURL}
          alt={name}
          width={127}
          height={103}
          className="w-[280px] h-[280px]"
        />
     
      <div className="flex justify-start gap-2.5 mt-8 ">
        <img
          src={star}
          alt='rating'
          width={24}
          height={24}
        />
        <p className="text-slate-gray font-montserrat text-xl leading-normal">
          (4.5)
        </p>
      </div>
      <h3 className="mt-2 text-2xl leading-normal font-semibold font-palanquin">{name}</h3>
      <p className="font-montserrat text-coral-red font-semibold leading-normal mt-2">{price}</p>
    </div>
  )
}

export default PopularProductCard
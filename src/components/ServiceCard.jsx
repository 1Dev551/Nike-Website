

const ServiceCard = ({ imgURL, label, subtext }) => {
  return (
    <div className="flex-1 sm:w-350px sm:min-w-[350px] w-full rounded-[20px] shadow-3xl px-10 py-16">
      <div className="bg-coral-red rounded-full w-11 h-11 flex justify-center items-center ">
        <img
          src={imgURL}
          alt={label}
          height={24}
          width={24}
          
        />
      </div>

      <h3 className="font-palanquin text-3xl font-bold leading-normal mt-5">{label}</h3>
      <p className="mt-3 break-words text-lg font-montserrat text-slate-gray leading-normal">{subtext}</p>
    </div>
  )
}

export default ServiceCard
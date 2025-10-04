import { star } from "../assets/icons"

const ReviewCard = ({customerName, imgURL, feedback, rating}) => {
  return (
    <div className="flex flex-col justify-center items-center mb-10">

      <img
        src={imgURL}
        alt="customer"
        className="rounded-full object-cover h-[120px] w-[120px] m-auto"
      />


      <p className="info-text max-w-sm text-center mt-6">{feedback}</p>
      <div className="flex gap-2.5 justify-center items-center m-auto mt-3">
        <img
          src={star}
          width={24}
          height={24}
          className="m-0 object-contain"
        />
        <p className="text-xl font-montserrat text-slate-gray">({rating})</p>
      </div>

      <h3 className="font-palanquin text-3xl font-bold text-center mt-1">
        {customerName}
      </h3>
    </div>
  )
}

export default ReviewCard
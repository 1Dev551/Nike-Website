import Button from "../components/Button"
import { shoe8 } from "../assets/images"

const SuperQuality = () => {
  return (
    <section 
      id="about-us"
      className="flex justify-between items-center mx-lg:flex-col gap-10 w-full max-container"
    >

      <div className="flex flex-col flex-1">
        <h2 className="text-4xl font-bold font-palanquin capitalize lg:max-w-lg">
          We Provide You <span className="text-coral-red">Super Quality</span> Shoes
        </h2>
        <p className="mt-8 lg:max-w-lg info-text">
          Ensuring premium comfort and style. our meticulously crafted footwear is
          designed to elevate you experience providing you with unmatched quality,
          innovation, and a touch of elegance.
        </p>

        <p className=" mt-6 lg:max-w-lg info-text">
          Our dedication to details and excellence ensures your satisfaction
        </p>

        <div className="mt-11">
          <Button
            label='View details'
          />
        </div>

        
      </div>
      <div className="flex-1 flex justify-center items-center">
        <img 
          src={shoe8}
          alt="shoe8"
          width={570}
          height={522}
          className="object-contain"
        />
      </div>


    </section>
  )
}

export default SuperQuality
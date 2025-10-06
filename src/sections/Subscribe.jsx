import Button from "../components/Button"

const Subscribe = () => {
  return (
    <section className="max-container flex justify-between items-center flex-col gap-10" id='contact-us'>
      <h3 className="font-palanquin text-4xl font-bold m-auto leading-[68px] text-center">
        Sign Up for <span className="text-coral-red">Updates</span> & Newsletters
      </h3>
      <div className="lg:max-w-[80%] sm:max-[40%] w-full flex items-center max-sm:flex-col gap-5 p-2.5 sm:border sm:border-slate-gray rounded-full">
        <input 
          type="text"
          placeholder="subscribe@nike.com"
          className="input"
        />
        <div className="flex ms-sm:justify-end items-center max-sm:w-full">
          <Button
            label='Sign Up'
            fullWidth 
          />
        </div>
      </div>
    </section>
  )
}

export default Subscribe


const Button = ({ label, iconURL}) => {
  return (
    <button className="flex items-center justify-center gap-2 py-4 px-7 border
    rounded-full bg-coral-red border-coral-red text-white leading-none text-lg font-montserrat">
      {label}
      {
        iconURL && <img
          src={iconURL}
          alt="arrow right icon"
          className="ml-2 rounded-full w-5 h-5"
        />
      }
      
    </button>
  )
}

export default Button
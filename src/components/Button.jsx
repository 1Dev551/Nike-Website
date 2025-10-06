

const Button = ({ label, iconURL, backgroundColor, borderColor, textColor, fullWidth}) => {
  return (
    <button className={`flex items-center justify-center gap-2 py-4 px-7 border
    rounded-full text-lg leading-none font-montserrat

    ${backgroundColor ? `${backgroundColor} ${borderColor} ${textColor}` :
    ` bg-coral-red  text-white`}

    ${fullWidth && 'w-full'}
    
    `}>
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
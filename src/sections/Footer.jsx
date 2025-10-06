import { footerLogo } from "../assets/images"
import { copyrightSign } from "../assets/icons"
import { footerLinks, socialMedia } from "../constants"

const Footer = () => {
  return (
    <section>
      <div className="max-container flex gap-20 flex-col md:flex-row">
        <div>
          <div className="flex justify-between items-start gap-5 flex-wrap flex-col">
            <a href="/">
              <img src={footerLogo} width={150} height={46} />
            </a>
            <p className="text-white-400 font-montserrat lg:max-w-md mt-10 text-lg leading-7 sm:max-w-sm">
              Get shoes ready for the new term at your nearest Nike store.
              Find Your perfect size in Store. Get Rewards.
            </p>
          </div>

          <div className="flex items-center gap-5 mt-8">
            {socialMedia.map((icon) => (
              <div className="flex justify-center items-center w-12 h-12 bg-white rounded-full">
                <img src={icon.src} alt={icon.alt} width={25} height={24} />
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="text-white font-montserrat flex flex-1 lg:gap-10 flex-wrap gap-20 mt-10">
          {footerLinks.map((section) => (
            <div key={section}>
              <h4 className="text-white font-montserrat text-2xl leading-normal font-medium mb-6">{section.title}</h4>
              <ul>
                {section.links.map((link) => (
                  <li key={link.name} className="mt-3 text-white-400 text-base leading-normal hover:text-slate-gray cursor-pointer">
                    {link.name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        
        </div>

        
      </div>
      <div className="flex justify-between text-white-400 mt-24 max-sm:flex-col max-sm:items-center">
          <div className="flex flex-1 justify-start items-center gap-2 cursor-pointer font-montserrat">
            <img src={copyrightSign} alt="copy right sign" width={20} height={20} className="rounded-full m-0" />
            <p>Copyright. All rights reserved</p>
          </div>
          <p className="font-montserrat cursor-pointer">Terms & Conditions</p>
        </div>

    </section>
  )
}

export default Footer
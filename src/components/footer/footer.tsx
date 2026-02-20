import { conditions, contactInformaton, medias, pages } from '../../common/constants';
import type { ContactInformaton, Media } from '../../types/types';
import {ContactItem} from './contact-item';
import {FooterListItem} from './footer-list-item';
 
export const Footer = () => {
  return (

    <footer className="pt-[260px] pb-40 px-6">
      <img className="mb-10" src="images/logo.svg" alt="logo" />

      <div className='xl:flex xl:gap-24'>
        <div className='flex flex-col gap-4 md:flex-row xl:gap-24'>
          <ContactItem styles="flex-1" {...contactInformaton[0]} />
        
          <div className="flex flex-col gap-4 flex-1 xl:flex-none">
            {contactInformaton.slice(1,4).map((contact: ContactInformaton) => (
              <ContactItem key={contact.alt} {...contact} />
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-8 mt-16 md:flex-row md:gap-24 xl:mt-0">
          <ul>
            {pages.map((page: string) => (
              <FooterListItem key={page} text={page} />
            ))}
          </ul>
          <ul>
            {conditions.map((condition: string) => (
              <FooterListItem key={condition} text={condition} />
            ))}
          </ul>
          <div className='  flex justify-center gap-4'>
            {medias.map((media: Media) => (
              <div
                key={media.text}
                className="text-white hover:text-Teal-200 cursor-pointer border rounded-full size-7.5"
              >
                {media.icon}
              </div>
            ))}
          </div>
        
        </div>
      </div>
    </footer>
  );
}
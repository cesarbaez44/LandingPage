import { features } from '../common/constants'
import type { Feature } from '../types/types'

export const Features = () => {
  return (
        <div className='grid grid-cols-1 gap-20 mt-35 md:grid-cols-2 max-w-[920px] mx-auto'>
            {
                features.map(({title, description, iconURL}: Feature) => (
                    <div key={title} className='flex flex-col items-center text-center'>
                        <img src={iconURL} alt={title}/>
                        <div className='font-bold mb-2'>
                            <h3 >{title}</h3>
                            <p>{description}</p>
                        </div>
                    </div>
                ))
            }
        </div>
    )
}

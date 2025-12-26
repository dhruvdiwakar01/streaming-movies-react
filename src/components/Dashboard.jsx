import React from 'react'
import { TvMinimalPlay } from 'lucide-react'
import { ListEnd }  from 'lucide-react'
import { House }  from 'lucide-react'
import { Compass }  from 'lucide-react'
import { Database }  from 'lucide-react'
import { HeartPlus }  from 'lucide-react'
import { Play }  from 'lucide-react'
import { Clock }  from 'lucide-react'
import { CloudDownload }  from 'lucide-react'
import { Settings }  from 'lucide-react'
import { LogOut }  from 'lucide-react'

const Dashboard = () => {
  return (
    <div className='flex flex-col bg-[#1B1B1F] backdrop-blur-xl  rounded-2xl shadow-2xl  w-fit p-4 text-red-500 gap-8 font-bold h-fit'>
        <div className="top-dash flex items-center justify-between gap-20">
            <h1 className='flex gap-2 items-center text-3xl font-bold '><TvMinimalPlay/> <span className='text-white'>Drameeo</span></h1>
            <ListEnd />
        </div>
        <div className="mid-dash flex flex-col gap-6">
            <h2 className='flex gap-2'><House /><span className='text-white '> Home</span></h2>
            <h2 className='flex gap-2'><Compass /><span className='text-white'> Explore</span></h2>
            <h2 className='flex gap-2'><Database /><span className='text-white'> Data</span></h2>
            <h2 className='flex gap-2'><HeartPlus /><span className='text-white'> Fvourites</span></h2>
        </div>
        <div className="bottom-dash flex flex-col gap-6  border-t pt-6">
            <h2 className='flex gap-2'><Play /><span className='text-white'> Continue Watching</span></h2>
            <h2 className='flex gap-2'><Clock /><span className='text-white'> Recently Added</span></h2>
            <h2 className='flex gap-2'><CloudDownload /><span className='text-white'> Download</span></h2>
            <h2 className='flex gap-2 border-t pt-6 pb-6'><Settings /><span className='text-white'> Settings</span></h2>
            <h2 className='flex gap-2 border-t pt-20'><LogOut /><span className='text-white'> Log Out</span></h2>
            
            
        </div>
        
    </div>
  )
}

export default Dashboard
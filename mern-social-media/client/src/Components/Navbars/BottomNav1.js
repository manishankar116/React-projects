import React, { useEffect, useState } from 'react'
const BottomNav1 = ({user}) => {

    const [tab, setTab] = useState('')
    const baseUrl = 'https://social-media-client-dusky.vercel.app/'
    
    useEffect(() => {
        setTab(window.location.href)
    }, [])

    const handleTab = (tab) => {
        setTab(window.location.href);
    }
    

  return (
    <div>
{        tab == 'https://social-media-client-dusky.vercel.app/login' || tab == 'https://social-media-client-dusky.vercel.app/register' ? '' : <div className="w-full">
            <section id="bottom-navigation" className="block fixed inset-x-0 bottom-0 z-10 bg-white shadow">
                <div id="tabs" className="flex justify-between">
                    <button onClick={() => handleTab('home')} className="w-full flex flex-col justify-center items-center text-center pt-2 pb-1">
                        <a href='/'>
                            <img className=' h-6 w-auto  ml-1' src={tab === baseUrl ? 'https://cdn-icons-png.flaticon.com/128/1946/1946436.png' : 'https://cdn-icons-png.flaticon.com/128/1946/1946488.png'} alt='home' />
                            <span className="tab tab-home block text-xs">Home</span>
                        </a>
                    </button>
                    <button onClick={() => handleTab('friends')} className="w-full flex flex-col justify-center items-center text-center pt-2 pb-1">
                        <a href='/friends'>
                            
                            <img className=' w-6 h-auto ml-2' src={tab === baseUrl+'friends' ? 'https://cdn-icons-png.flaticon.com/128/16391/16391146.png' : 'https://cdn-icons-png.flaticon.com/128/880/880543.png'} alt='friends' />
                            <span className="tab tab-kategori block text-xs">Friends</span>
                        </a>
                    </button>
                    <button onClick={() => handleTab('create')} className="w-full flex flex-col justify-center items-center text-center pt-2 pb-1">
                        <a href='/createpost'>
                            <img className=' w-6 h-auto ml-1' src='https://cdn-icons-png.flaticon.com/128/10024/10024172.png' alt='create' />
                            <span className="tab tab-explore block text-xs">Create</span>
                        </a>
                    </button>
                    <button onClick={() => handleTab('message')} className="w-full flex flex-col justify-center items-center text-center pt-2 pb-1">
                        <a href='/messages'>
                            <img className=' w-6 h-auto ml-3' src={tab === baseUrl+'messages' ? 'https://cdn-icons-png.flaticon.com/128/3193/3193061.png' : 'https://cdn-icons-png.flaticon.com/128/9446/9446889.png'} alt='messages' />
                            <span className="tab tab-whishlist block text-xs">Messages</span>
                        </a>
                    </button>
                    <button onClick={() => handleTab('profile')} className="w-full flex flex-col justify-center items-center text-center pt-2 pb-1">
                        <a href={`/user/${user}`}>
                            <img className=' w-6 h-auto ml-1' src={tab === baseUrl+'user'+'/'+user ? 'https://cdn-icons-png.flaticon.com/128/552/552721.png' : 'https://cdn-icons-png.flaticon.com/128/1144/1144760.png'} alt='profile' />
                            <span className="tab tab-account block text-xs">Profile</span>
                        </a>
                    </button>
                </div>
            </section>
        </div>}
    </div>
  )
}

export default BottomNav1
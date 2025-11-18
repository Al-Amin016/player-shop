import logo from '../../assets/img/logo.png'
import playlogo from '../../assets/img/banner-main.png'
import shado from '../../assets/img/bg-shadow.png'
const Blocks = ({addMani, myAcount}) => {
    return (
        <div>
            {/* nav bar streat */}
        <div className="navbar bg-base-100 bg-slate-100 mb-3 rounded-lg">
        <div className="flex-1">
            <a href=""><img src={logo} alt="" /></a>
        </div>
        <div className="flex-none">
            <div className='hidden lg:block md:block'>
            <ul className="menu menu-horizontal px-1">
            <li><a>Home</a></li>
            <li><a>Fixtrue</a></li>
            <li><a>Teams</a></li>
            <li><a>Schedules</a></li>
            </ul>
            </div>
            <div>
            <div className="stats shadow">
  <div className="px-3 flex items-stretch justify-center">
        <img className='w-12' src="https://img.icons8.com/?size=80&id=iRgwumOATYL6&format=png" alt="" />
        <div className="text-xl mt-2">${addMani} </div>
  </div>    
</div>
            </div>
        </div>
        </div>
            {/* nave bar end */}
            {/* conver stert */}
            <section>
                <div style={{
               backgroundImage: `url(${shado})`,
  }}
                className='bgSection bg-cover bg-no-repeat rounded-3xl md:w-full h-full ma:h-[54.5rem] md-10'>
                <div className="hero-overlay bg-opacity-80 text-white bg-black">
               <div className='py-10'>
               <div className='flex justify-center items-center'>
                    <img src={playlogo} alt="" />
                </div>
                <h1 className='text-5xl font-bold text-center mt-8'> Your Ultimate Dream 11 Cricket Team</h1>
                <h3 className='text-2xl font-semibold text-center mt-4 text-gray-500'>Beyond Boundaries Beyond Limits</h3>
                <div className='flex items-center justify-center mt-5'>
                <button onClick={()=>myAcount()} className='btn btn-secondary border-none text-black hover:text-white  bg-[#E7FE29]'>Claim Free Credit</button>
                </div>
               </div>
               </div>
                </div>
            </section>
            {/* conver end */}
        </div>
    );
};

export default Blocks;
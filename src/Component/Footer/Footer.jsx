import logo from '../../assets/img/logo-footer.png'
const Footer = () => {
    return (
        <div className="mt-12 relative">
            <section >
                <div
                className='bgSection bg-cover bg-no-repeat rounded-3xl md:w-full h-full ma:h-[54.5rem] md-10'>
               <div className='py-10'>
               <div className='flex justify-center items-center'>
                   
                </div>
                <h1 className='text-4xl font-bold text-center mt-8'>Subscribe to our Newsletter</h1>
                <h3 className='text-2xl font-semibold text-center mt-4 text-gray-500'>Get the latest updates and news right in your inbox!</h3>
                <div className='flex items-center justify-center gap-3 mt-5'>
                <input type="text" placeholder="Type here" className="input input-bordered w-full max-w-xs" />
                <button className='btn btn-secondary border-none text-black hover:text-white  bg-[#E7FE29]'>Subscribe</button>
                </div>
               </div>
                </div>
            </section>



<div>
    <div className='bg-black flex items-center justify-center'>
        <img className='mt-24' src={logo} alt="" />
    </div>
<footer className="footer bg-base-200 text-base-content bg-black p-10 mb-4 absolute">
  <nav>
    <h6 className="footer-title text-white font-bold">About Us</h6>
    <a className="link link-hover">Branding</a>
    <a className="link link-hover">We are a passionate team </a>
    <a className="link link-hover">dedicated to providing the best </a>
    <a className="link link-hover">services to our customers.</a>
  </nav>
  <nav>
    <h6 className="footer-title text-white font-bold">Company</h6>
    <li><a className="link link-hover">Home</a></li>
    <li><a className="link link-hover">Services</a></li>
    <li><a className="link link-hover">About</a></li>
    <li><a className="link link-hover">Contact</a></li>
  </nav>
  <form>
    <h6 className="footer-title text-white font-bold">Subscribe</h6>
    <a href="">Subscribe to our newsletter for the <br /> latest updates.</a>
    <fieldset className="form-control w-80">
      <label className="label">
        <span className="label-text">Enter your email address</span>
      </label>
      <div className="join">
        <input
          type="text"
          placeholder="username@site.com"
          className="input input-bordered join-item bg-white" />
        <button className="btn btn-primary join-item bg-gradient-to-r from-cyan-500 to-blue-500">Subscribe</button>
      </div>
    </fieldset>
  </form>
</footer>
</div>
        </div>
    );
};

export default Footer;


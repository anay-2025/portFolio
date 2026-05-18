import { BsLinkedin, BsInstagram, BsGithub, BsFacebook } from 'react-icons/bs';

import { SiLeetcode, SiCodeforces, SiCodechef} from 'react-icons/si';

import Me from '/Me.jpeg';
import Cv from '/Cv.pdf'

function Hero(){

  return (
    <>
        <section id='home' className='flex justify-around items-center p-10 space-x-10 lg:flex-row sm:flex-col sm:space-y-10 text-white'>
            <div className='lg:w-1/3 sm:w-fit'>
                <p className='text-4xl mb-5 text-slate-300'>Hey</p>
                <h1 className='text-6xl'>Anay Bhattacharya</h1>
                <hr/>
                <p className='mt-10 text-xl text-slate-300-font-sans'><p className='mt-10 text-xl text-slate-300 font-sans leading-relaxed'>
    MERN Stack Developer and Competitive Programmer passionate about building scalable web applications and solving complex DSA problems. Currently pursuing B.Tech in CSE at NIT Durgapur.
</p></p>
            </div>
            <div >
                <img src={Me} alt='Me' className='rounded-full w-60 h-75 border-8 border-white object-cover'></img>
            </div>
            <div className='w-1/3 sm:w-fit'>
                <p className='text-4xl mb-4'>About Me</p>

                <p className='text-slate-300'>
                    Let's Build Quality in programming and design with our services
                </p>

                <a href="/Cv.pdf" target="_blank" rel="noreferrer">
                    <button className='bg-white text-indigo-600 px-10 py-2 my-3 rounded-full hover:bg-indigo-800 hover:text-white'>
                        Resume
                    </button>
                </a>

                {/* Social Media */}
                <div className='mt-6'>
                    <h2 className='text-2xl mb-3 text-white'>
                        Social Media
                    </h2>

                    <div className='flex space-x-4 cursor-pointer'>
                        <a href='https://www.linkedin.com/in/anay-bhattacharya-468146326/' target="_blank" rel="noreferrer">
                            <BsLinkedin
                                size={40}
                                className='border-4 p-1 hover:border-indigo-800 rounded-full'
                            />
                        </a>

                        <a href='https://www.instagram.com/bhattacharya_anay/' target="_blank" rel="noreferrer">
                            <BsInstagram
                                size={40}
                                className='border-4 p-1 hover:border-indigo-800 rounded-full'
                            />
                        </a>

                        <a href='https://www.facebook.com/anay.bhattacharya.3' target="_blank" rel="noreferrer">
                            <BsFacebook
                                size={40}
                                className='border-4 p-1 hover:border-indigo-800 rounded-full'
                            />
                        </a>
                    </div>
                </div>

                {/* Coding Platforms */}
                <div className='mt-8'>
                    <h2 className='text-2xl mb-3 text-white'>
                        Technical Platforms
                    </h2>

                    <div className='flex flex-wrap gap-4 cursor-pointer'>

                        <a href='https://github.com/anay-2025' target="_blank" rel="noreferrer">
                            <BsGithub
                                size={40}
                                className='border-4 p-1 hover:border-indigo-800 rounded-full'
                            />
                        </a>

                        <a href='https://leetcode.com/u/anay_bhattacharya7/' target="_blank" rel="noreferrer">
                            <SiLeetcode
                                size={40}
                                className='border-4 p-1 hover:border-indigo-800 rounded-full'
                            />
                        </a>

                        <a href='https://www.codechef.com/users/anay_7' target="_blank" rel="noreferrer">
                            <SiCodechef
                                size={40}
                                className='border-4 p-1 hover:border-indigo-800 rounded-full'
                            />
                        </a>

                        <a href='https://codeforces.com/profile/anaybhattacharya28' target="_blank" rel="noreferrer">
                            <SiCodeforces
                                size={40}
                                className='border-4 p-1 hover:border-indigo-800 rounded-full'
                            />
                        </a>

                    </div>
                </div>
            </div>
        </section>
    </>
  )
}

export default Hero;
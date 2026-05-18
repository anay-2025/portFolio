import Os from '/Os.jpg';
import Rubik from '/Rubik1.webp';

function Projects() {
  return (
    <>
      <div id='projects' className='bg-indigo-800 m-5 md:m-20 max-w-full rounded-2xl'>

        <div className='grid place-items-center py-10'>
          <h1 className='text-3xl md:text-5xl text-white font-bold'>
            Projects
          </h1>
        </div>

        <div className='p-5'>
          <div className='max-w-5xl mx-auto bg-white rounded-2xl shadow-lg overflow-hidden hover:scale-105 transition duration-300'>

            <div className='flex flex-col md:flex-row items-center'>

              <div className='p-8 flex-1'>
                <div className='uppercase tracking-widest text-sm text-indigo-600 font-semibold'>
                  MERN Rubik Solver
                </div>

                <a
                  href="https://github.com/anay-2025/mern_rubikCubeSolver"
                  className='block mt-2 text-2xl font-bold text-black hover:text-indigo-600'
                >
                  Rubik Cube Solver(3 x 3 x 3)
                </a>

                <p className='mt-4 text-slate-600 leading-relaxed'>
                  MERN Rubik’s Cube Solver is a full-stack web application
                  that allows users to input the state of a scrambled
                  Rubik’s Cube and receive a sequence of moves to solve it.
                  The application combines an interactive frontend with a
                  powerful backend solver to provide a smooth and intuitive
                  solving experience.
                </p>
              </div>

              {/* Image Section */}
              <div className='flex justify-center items-center p-5'>
                <img
                  src={Rubik}
                  alt="Rubik"
                  className='w-52 sm:w-64 md:w-80 lg:w-96 object-contain'
                />
              </div>

            </div>
          </div>
        </div>

        <hr className='border-gray-300 mx-10 my-5' />

        {/* Second Project Example */}
        <div className='p-5'>
          <div className='max-w-5xl mx-auto bg-white rounded-2xl shadow-lg overflow-hidden hover:scale-105 transition duration-300'>

            <div className='flex flex-col md:flex-row items-center'>

              {/* Text */}
              <div className='p-8 flex-1'>
                <div className='uppercase tracking-widest text-sm text-indigo-600 font-semibold'>
                  Operating System Project
                </div>

                <a
                  href="https://github.com/anay-2025/os5_distribution"
                  className='block mt-2 text-2xl font-bold text-black hover:text-indigo-600'
                >
                  OS Distributed Execution System
                </a>

                <p className='mt-4 text-slate-600 leading-relaxed'>
                  Execute programs across large multiple machines with intelligent load balancing based on real-time system performance.(Smart Worker Selection)
                </p>
              </div>

              {/* Image */}
              <div className='flex justify-center items-center p-5'>
                <img
                  src={Os}
                  alt="OS"
                  className='w-52 sm:w-64 md:w-80 lg:w-96 object-contain'
                />
              </div>

            </div>
          </div>
        </div>

      </div>
    </>
  );
}

export default Projects;
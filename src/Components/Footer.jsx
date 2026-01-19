import React from 'react';

function Footer() {
  return (
    <div className="w-full">
      <div className="max-w-screen-xl mx-auto py-10 flex gap-32">
        {/* Left Column */}
        <div className="basis-1/2">
          <h1 className="text-[11.5rem] font-semibold leading-none tracking-tight">
            refokus.
          </h1>
        </div>

        {/* Right Column */}
        <div className="basis-1/2 flex gap-4">
          {/* Column 1 */}
          <div className="basis-1/3">
            <h4 className="mb-10 text-zinc-500">Socials</h4>
            {["Instagram", "Twitter (x?)", "LinkedIn"].map((item, index) => (
              <a
                key={index}
                href="#"
                className="block mt-2 capitalize text-zinc-600"
              >
                {item}
              </a>
            ))}
          </div>

          {/* Column 2 */}
          <div className="basis-1/3">
            <h4 className="mb-10 text-zinc-500">Links</h4>
            {["Home", "Work", "Culture"].map((item, index) => (
              <a
                key={index}
                href="#"
                className="block mt-2 capitalize text-zinc-600"
              >
                {item}
              </a>
            ))}
          </div>
          <div className='basis-1/2 flex flex-col items-end'>
            <p className='text-right'>Refokus is a pioneering digital agency driven by design empowered by technology.</p>
            <button className='px-3 px-2 bg-violet-500 mt-3`'>Enterprise Partner</button>
          </div>
          </div>
        </div>
      </div>
  );
}

export default Footer;

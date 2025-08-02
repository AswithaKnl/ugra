import React from 'react'

function Outsourcing() {
  return (
    <>
        <div className="pt-[100px]">
        <div className="relative w-full h-[350px] overflow-hidden">
          <img
            src="https://cdn.prod.website-files.com/66a1ffb90a9a7d95f6b2c522/66ab3843b763597ab03cd1a2_pexels-karolina-grabowska-4475523.avif"
            alt="Support Background"
            className="absolute inset-0 w-full h-full object-cover animate-zoomSlow"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-[#085c4466]"></div>
          <div className="relative z-10 flex justify-center items-center h-full uppercase">
            <h1 className="text-white font-geist text-[70px] font-extrabold animate-zoomInText sm:text-[50px] md:text-[70px] lg:text-[70px]">
              Outsourcing
            </h1>
          </div>
        </div>
      </div>

      <section className="relative py-[80px] bg-white overflow-hidden">
  <div className="container mx-auto px-4 lg:px-20 relative z-10">
    <div className="grid md:grid-cols-2 gap-14 items-center">
      
      {/* LEFT CONTENT */}
      <div>
        <h2 className="text-4xl md:text-5xl font-extrabold text-[#043c33] mb-6 leading-tight font-geist">
          Outsource Smarter with Ugra
        </h2>
        <p className="text-lg text-[#085c44] mb-8 leading-relaxed">
          In a rapidly evolving digital economy, businesses need reliable outsourcing partners. Ugra delivers excellence through innovation, expertise, and efficiency.
        </p>

        <div className="space-y-6">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 bg-[#085c44] text-white rounded-full flex items-center justify-center text-xl font-bold shadow-md">
              ✓
            </div>
            <div>
              <h4 className="text-xl font-semibold text-[#043c33]">Advanced Technologies</h4>
              <p className="text-[#085c44] text-base">
                From AI to cloud access cutting-edge tools without the in-house cost.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-10 h-10 bg-[#085c44] text-white rounded-full flex items-center justify-center text-xl font-bold shadow-md">
              ✓
            </div>
            <div>
              <h4 className="text-xl font-semibold text-[#043c33]">Scalable Workforce</h4>
              <p className="text-[#085c44] text-base">
                Quickly scale up with highly skilled teams across domains and time zones.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-10 h-10 bg-[#085c44] text-white rounded-full flex items-center justify-center text-xl font-bold shadow-md">
              ✓
            </div>
            <div>
              <h4 className="text-xl font-semibold text-[#043c33]">Operational Efficiency</h4>
              <p className="text-[#085c44] text-base">
                Reduce operational load and focus on business growth while we manage execution.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT IMAGE */}
      <div className="relative">
        <div className="bg-[#f6fefc] rounded-3xl shadow-xl overflow-hidden transform hover:scale-[1.02] transition-transform duration-300 ease-in-out">
          <img
            src="https://cdn.prod.website-files.com/666c164de03583e77cb9f55a/666c2d9b3027a7d2c353328a_5f88153da274b542c53b1c48_Advantages-Of-Outsourcing-Web-Development.jpeg"
            alt="Outsourcing Illustration"
            className="object-cover w-full h-[400px]"
          />
        </div>
        <div className="absolute -top-10 -left-10 w-32 h-32 bg-[#baf0e3] rounded-full blur-3xl opacity-50"></div>
        <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-[#d1f5ec] rounded-full blur-3xl opacity-50"></div>
      </div>
    </div>
  </div>
</section>




    </>
  )
}

export default Outsourcing
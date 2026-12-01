function Sectiontwo(){
    return(
      <div className="flex flex-col justify-center items-center w-full">
        <div className="pt-[70px]">
         <h2 className="font-bold text-[30px] text-orange-500">About US</h2>
        </div>
        <div className="flex justify-center items-center gap-4 pt-[50px] flex-col lg:flex-row">
            <div className=" px-5 w-full px-5 lg:w-[600px] ">
               <h2 className="text-2xl font-bold leading-[50px]">About Our Destry Store</h2>
               <p className=" leading-5 font-semibold text-[17px]">We believe that every project existing in digital world is a result of an idea and every idea has a cause.</p>
               <p className="leading-7 mt-7 text-gray-500">For this reason, our each design serves an idea. Our strength in design is reflected by our name, our care for details. Our specialist won't be afraid to go extra miles just to approach near perfection. We don't require everything to be perfect, but we need them to be perfectly cared for. That's a reason why we are willing to give contributions at best. Not a single detail is missed out under Billey's professional eyes.The amount of dedication and effort equals to the level of passion and by.</p>
            </div>
            <div className="">
                <img src={`${import.meta.env.BASE_URL}image/About.webp`} className=" w-[500px] px-6 lg:w-[500px]"></img>
            </div>
            </div>
            
        </div>
     
    )

}
export default Sectiontwo;
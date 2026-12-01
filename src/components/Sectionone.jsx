function Sectionone(){
    return(
        <div className="w-[100%] pt-[70px] flex justify-center">
            <div className="flex flex-col  md:flex-row justify-center items-center gap-3">
            <div className="relative w-full ">
                <img src="image/banner-2.jpg"></img>
                <div className="absolute inset-0 flex flex-col justify-center items-start px-11">
                    <p className="text-gray-500  uppercase  leading-7">Ladies Bag</p>
                    <h4 className="uppercase text-xl  w-[150px]">Buy one get one free </h4>
                    <button className="bg-black text-white p-1 rounded-md mt-5">Buy Now</button>
                </div>
            </div>
             <div className="relative w-full ">
                <img src="image/banner-3.jpg"></img>
                <div className="absolute inset-0 flex flex-col justify-center items-start px-11 ">
                    <p className="text-gray-500  uppercase  leading-7">Ladies Bag</p>
                    <h4 className="uppercase text-xl w-[150px]">Buy one get one free </h4>
                    <button className="bg-black text-white p-1 rounded-md mt-5">Buy Now</button>
                </div>
            </div>
             <div className="relative w-full ">
                <img src="image/banner-1.webp"></img>
                <div className="absolute inset-0 flex flex-col justify-center items-start px-11">
                    <p className="text-gray-500  uppercase  leading-7">Ladies Bag</p>
                    <h4 className="uppercase text-xl w-[150px]">Buy one get one free </h4>
                    <button className="bg-black text-white p-1 rounded-md mt-5">Buy Now</button>
                </div>
            </div>
           </div>
        </div>
    )
}
export default Sectionone;
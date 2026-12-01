function Sectionthree(){
    return(
       <div className="w-full flex flex-col justify-center items-center gap-3 lg:flex-row pt-10 ">
                <div className="flex justify-center items-center w-[300px] gap-9 mb-7">
                    <img src={`${import.meta.env.BASE_URL}image/feature-icon-2.webp`} />
                    <div>
                    <p className="uppercase text-xl text-gray-500 font-semibold leading-9">Free Shipping</p>
                    <p className=" text-gray-500 font-medium">Free Shipping for all orders</p>
                    </div>
                </div>
                <div className="flex justify-center items-center w-[350px]  mb-7 gap-11 leading-9 ">
                   <img src={`${import.meta.env.BASE_URL}image/feature-icon-1.webp`} />
                    <div>
                    <p className="uppercase text-xl text-gray-500 font-semibold">Free Shipping</p>
                    <p className=" text-gray-500 font-medium">Free Shipping for all orders</p>
                    </div>
                </div>
                <div className="flex justify-center items-center w-[350px] gap-11  mb-7 leading-9 ">
                   <img src={`${import.meta.env.BASE_URL}image/feature-icon-3.webp`} />
                    <div>
                    <p className="uppercase text-xl text-gray-500 font-semibold">Free Shipping</p>
                    <p className=" text-gray-500 font-medium">Free Shipping for all orders</p>
                    </div>
                </div>
                <div className="flex justify-center items-center w-[350px] gap-11  mb-7 leading-9  ">
                   <img src={`${import.meta.env.BASE_URL}image/feature-icon-4.webp`} />
                    <div>
                    <p className="uppercase text-xl text-gray-500 font-semibold">Free Shipping</p>
                    <p className=" text-gray-500 font-medium">Free Shipping for all orders</p>
                    </div>
                </div>
            </div>
    )
}
export default Sectionthree;
function Home() {
    return (
    <div>
        <div className=" w-full relative">
            <img src={`${import.meta.env.BASE_URL}image/slide-1.jpg`} className=" w-full"></img>
      <div className="absolute inset-0  flex flex-col items-start justify-center px-[50px] w-[300px] md:w-[700px] md:px-[150px]">
            <h1 className="font-bold text-3xl md:text-6xl">Women New Collection</h1>
            <p className="font-thin leading-[35px] text-[15px] md:text-xl md:leading-10">Upto 70% off Selected product</p>
            <button className="bg-orange-500 text-white text-[15px] font-semibold md:mt-5 md:text-[20px] p-2 rounded-xl">Shop Now</button>
        </div>
        </div>
        
               
        </div>
    
                
    );
}

export default Home;
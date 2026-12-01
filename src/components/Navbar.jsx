function Navbar(){
    return(
    <div className="bg-white w-[100%] h-[100px] border flex justify-center items-center">
    <div className="flex justify-center items-center justify-around lg:flex justify-around w-[100%]">
        <img  className="w-[100px] md:w-[140px]" src={`${import.meta.env.BASE_URL}image/logo.webp`} />
        
        <div className=" w-[60%] justify-between lg:flex">
        <div className="hidden lg:block">
            <ul className="md:flex gap-8 ">
                <li className="text-[20px]  hover:text-orange-500"><a href="#Home">Home</a></li>
                <li className="text-[20px] relative group hover:text-orange-500"><a href="#Shop">Shop</a>
                </li>
                <li className="text-[20px]  hover:text-orange-500"><a href="#Pages">About Us</a></li>
                <li className="text-[20px]  hover:text-orange-500"><a href="#Blog">Blog</a></li>
                <li className="text-[20px]  hover:text-orange-500"><a href="#contact">Contact</a></li>
            </ul>
        </div>
        <div className="flex gap-2 justify-center items-center   ">
            <div className="border-2 w-[150px] md:w-[200px] rounded-[20px]   h-[40px] flex items-center px-2 relative">
            <input type="text" placeholder="Search" className=" outline-none w-[100px] md:w-[150px]"></input>
            <i className="fa-solid fa-magnifying-glass text-[20px] text-gray-500 absolute right-3"></i>
            </div>
            <i className="fa-solid fa-cart-shopping text-[20px] md:text-[25px]"></i>
            <i className="fa-regular fa-heart text-[20px] md:text-[25px]"></i>
            <i className="fa-solid fa-bars text-[20px] cursor-pointer lg:hidden"></i>
        </div>
    </div>
    </div>
    </div>
    )
}
export default Navbar;
function Footer(){
    return(
        <div className="w-full bg-gray-100 min-h-[500px]  flex justify-center items-center">
            <div className="flex  flex-col justify-center lg:flex-row gap-10">
                <div className="w-[370px]">
                    <h2 className="font-bold text-xl leading-10">Contact Us</h2>
                    <p className="pb-5">Lorem ipsum dolor sit amet, consectetur adipisicing sed do eiusmod tempor incididun</p>
                    <p><span className="font-bold">Address:</span>123 Main Street, Anytown, CA 12345 - USA.</p>
                    <p><span className="font-bold leading-8">Call to:</span>(012) 800 456 789-987</p> 
                    <p><span className="font-bold leading-8">Mail to:</span>yourmail@example.com</p> 
                </div>
                <div className="w-[150px]">
                    <h2 className="font-bold text-xl">Information</h2>
                    <p className="leading-8">About Us</p>
                    <p className="leading-8">Delivery Information</p>
                    <p className="leading-8">Privacy Policy</p>
                    <p className="leading-8">Terms & Conditions</p>
                    <p className="leading-8">Customer Service</p>
                    <p>Return Policy</p>
                </div>
           <div className="w-[350px]">
            <h2 className="font-bold text-xl pb-7">Newsletter</h2>
            <p className="leading-6 mb-4">Lorem ipsum dolor sit amet consectetur adipisicing elit. Sunt, sequi.</p>
            <input className="text-gray-300 p-2 mr-3"placeholder="Enter your email here.."></input>
            <button className="bg-orange-500 rounded-md p-2 text-white">Subscribe</button>
           </div>
             
                
        </div>
       
       
             
        </div>       
    )               
}                   
export default Footer;
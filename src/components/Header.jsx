function Header (){
  let Links =[
   {name:"HOME",link:"/"}, 
   {name:"SERVICES",link:"/page2"}, 
   {name:"ABOUT",link:"/"}, 
   {name:"BLOG'S",link:"/"}, 
   {name:"CONTACTS",link:"/"}, 
  ];
    return(
        <div className="shadow-md w-full fixed top-0 left-0">
          <div className="md:flex items-center justify-between bg-white py-4 md:px-10 px-7">
          <div className="font-bold text-2xl cursor-pointer flex items-center font-[poppins] text-gray-800">
            designer
          </div>
          <ul className="md:flex md:items-center md:pb-0 pb-12 absolute md:static bg-white md:z-auto z-[-1] left-0 w-full md:w-auto md:pl-0 pl-9 transition-all duration-500 ease-in">
            {
              Links.map((Link) =>(
                <li key={Link.name} className="md:ml-8 text-xl md:my-0 my-7">
                  <a href={Link.link} className="text-gray-800 hover:text-gray-400 duration-500">{Link.name}</a>
                </li>
              ))
            }
            <button className="bg-indigo-600 text-white font-[poppins] py-2 px-6 rounded md:ml-8 hover:bg-indigo-400 duration-500">
              Get started
            </button>
          </ul>
          </div>
        </div>
       

    )
}
export default Header
import React from 'react'

const Header = () => {

      //  const userName = prompt("Ismingizni kiriting")
    //  if (Random % 2 === 0) {
    //     alert(`${Random} Son juft`)

    //  } else {
    //     alert(`${Random} Son toq`)
    //  }
    const name = prompt("Ismingizni kiriting")
    const today = new Date().toLocaleDateString()
    const randomNumber = Math.floor(Math.random() * 101)  
    
    

     
  return (
    <div>
      <div className=' m-[39px] text-center'>
        <h1 className='text-black'>Hello my name is <span className="text-yellow-400 ">{name}</span></h1>
        <p className='text-black'>This is the day: <span className="text-yellow-400 ">{today}</span></p>
        <p className='text-black'>A random number from 0 to 100:</p><span className="text-yellow-400 ">{randomNumber}</span>
      </div>
      <h2 className='text-[30px] bg-red-500'>Meyrlan</h2>
      


    </div>
  )
}

export default Header



  
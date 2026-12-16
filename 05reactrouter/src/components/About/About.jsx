import React from 'react'

function About() {
    return (
        <>
            <h1 className='text-center text-orange-700 text-2xl m-5'>About Us</h1>
            
            <div className='flex items-center justify-between m-10'>
                <div className='text-center'>
                    <h3 className='text-xl font-bold text-gray-800'>Welcome to our about page!</h3>
                    <p className='text-gray-600'>Hey there! We're a team of passionate developers dedicated to creating amazing web experiences.</p>
                    <p className='text-gray-600'>If you have any questions, feel free to reach out to us!</p>   
                </div>
                <img src="https://media.istockphoto.com/id/2293586169/photo/vibe-coding-concept-with-programmer-hands-typing-on-a-laptop-and-futuristic-digital-icons-for.jpg?s=2048x2048&w=is&k=20&c=CZ6KRPrHILvN-WKGlk0oYRmLx2030LG58aNoBU56RG8=" alt="" srcset="" className='max-w-xl max-h-xl' />
            </div>
        </>
    )
}

export default About
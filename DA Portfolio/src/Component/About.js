import React from 'react'

const About = () => {
  return (
    <div id='about'>
        <div className=' flex flex-col w-screen justify-center items-center h-screen'>
            <div className=''>
                <img className=' w-60 h-60 rounded-full object-cover' src='https://res.cloudinary.com/manishankar0330/image/upload/v1708056848/asserts/yr1dus193mllsqlgjbae.jpg' alt='img' />

            </div>
            <div className=' flex justify-center items-center w-screen flex-col'>
                <h2 className=' text-4xl font-bold mt-3 mb-3 text-blue-950'>About Me</h2>
                <p className=' w-screen lg:w-[600px] p-5 text-justify'>Hello, I'm Mani Shankar Vasa, a final year undergraduate student from Palakol with a strong passion for Data Analytics. I possess solid skills in Python and its essential libraries such as pandas, numpy, matplotlib, seaborn, SQL, as well as proficiency in tools like PowerBI and MS Excel. My academic journey has equipped me with a comprehensive understanding of data analysis.

                    <b></b> I have successfully applied my skills to various projects, including Sales Analysis, Israel-Hamas impacts analysis, Restaurant Orders Analysis, and Super Store Product Orders and Sales Analysis. Beyond analysis, I've also demonstrated my ability to visualize insights by creating interactive dashboards in PowerBI.</p>
            </div>

            <div className=' flex gap-x-5 mt-6'>

                <p className=' text-blue-950 font-semibold'>Find me on </p>
                <a href='https://www.linkedin.com/in/vasa-mani-shankar-a71198186' className=''><img className=' w-8 h-auto cursor-pointer' src='https://cdn-icons-png.flaticon.com/128/3536/3536505.png' /></a>
                <a href='https://github.com/ManiShankar09/Data-Analytics' className=''><img className=' w-8 h-auto cursor-pointer' src='https://cdn-icons-png.flaticon.com/128/2111/2111432.png' /></a>
                <a href='https://wa.me/918247481116' target='_blank' className=''><img className=' w-8 h-auto cursor-pointer' src='https://cdn-icons-png.flaticon.com/128/3536/3536445.png' /></a>
                <a href='https://mail.google.com/mail/u/0/#inbox?compose=SxfkdhhXGGczbnmhkbNXlRwHdLPKPkjMKmwLbRfxcjrTzkNLGJdntDMjNHGWncnFdsLdnDkDXPfFNxcpcmgJcmmVdnZRdSQDLSKgHmbZnBjgncxDKdB'><img className=' w-8 h-auto cursor-pointer' src='https://cdn-icons-png.flaticon.com/128/732/732200.png' /></a>

            </div>

        </div>

    </div>
  )
}

export default About
import React, { useState } from 'react'
import one from '../asserts/Coffee Shop Sales/one.jpg'
import { CoffeSales } from './Models/CoffeSales';
import StoreOrders from './Models/StoreOrders';
import IsrealHamas from './Models/IsrealHamas';
import Youtube from './Models/Youtube';

const Works = () => {

    const [coffeeModel, setCoffeeModel] = useState(false)
    const [storeModel, setStoreModel] = useState(false)
    const [warModel, setWarModel] = useState(false)
    const [youtubeModel, setYoutubeModel] = useState(false)

  return (
    <div id='works'>
        <h2 className=' text-4xl font-bold text-blue-950 flex w-screen justify-center items-center mt-10'>Works</h2>
        <div className="max-w-screen-xl mx-auto p-5 sm:p-10 md:p-16">
            <div className="grid grid-cols-1 md:grid-cols-3 sm:grid-cols-1 gap-10">
                <div className="rounded overflow-hidden shadow-lg">

                
                    <div className="relative">
                        <a href="#">
                            <img className="w-full h-48 object-cover"
                                src='https://img.freepik.com/free-vector/business-performance-analysis-with-graphs_53876-66260.jpg?size=626&ext=jpg&ga=GA1.1.1622361607.1707651354&semt=ais'
                                alt="Coffee sales" 

                            />

                            <div
                                className="hover:bg-transparent transition duration-300 absolute bottom-0 top-0 right-0 left-0 bg-gray-900 opacity-0">
                            </div>

                       
                        </a>


                    </div>
                    <div className="px-6 py-4">

                        <a href="#"
                            className="font-semibold text-lg inline-block hover:text-indigo-600 transition duration-500 ease-in-out">
                            Coffee Shop Sales Analysis</a>
                        <p className="text-gray-500 text-sm">
                        In a recent data analysis project, I used Python, Pandas, and Matplotlib to explore coffee shop sales data. The analysis uncovered key trends and customer preferences through impactful visualizations.
                        </p>
                        <a href='https://drive.google.com/file/d/1QRob6o3PJ7zYzoWPOtT28EIb0DwutU0k/view?usp=sharing'><button className=' bg-blue-200 text-blue-800 rounded-full px-5 mt-5'>Show</button> </a>
                    </div>

                </div>
                <div className="rounded overflow-hidden shadow-lg">
                    <a href="#"></a>
                    <div className="relative">
                        <a href="#">
                            <img className="w-full h-48 object-cover"
                                src="https://img.freepik.com/free-psd/3d-rendering-graphic-design_23-2149642714.jpg?size=626&ext=jpg&ga=GA1.1.1622361607.1707651354&semt=ais"
                                alt="Sunset in the mountains" />
                            <div
                                className="hover:bg-transparent transition duration-300 absolute bottom-0 top-0 right-0 left-0 bg-gray-900 opacity-0">
                            </div>
                        </a>

                    </div>
                    <div className="px-6 py-4">

                        <a href="#"
                            className="font-semibold text-lg inline-block hover:text-indigo-600 transition duration-500 ease-in-out">
                            Super Store Orders Analysis</a>
                        <p className="text-gray-500 text-sm">
                        Analyzed store orders data, focusing on quantity, sales, profit, and key metrics. Segmented into Order, Product, Sales, and Quantity analyses using Python and visualization tools, revealing actionable insights for strategic optimization. Demonstrates proficiency in data analytics and strategic problem-solving.
                        </p>
                        <a href='https://drive.google.com/file/d/1sB_amx46-1CN2dGI-ZjaDzLoygLBau9Z/view?usp=sharing'><button className=' bg-blue-200 text-blue-800 rounded-full px-5 mt-5'>Show</button> </a>

                    </div>

                </div>
                <div className="rounded overflow-hidden shadow-lg">

                    <a href="#"></a>
                    <div className="relative">
                        <a href="#">
                            <img className="w-full h-48 object-cover"
                                src="https://img.freepik.com/premium-photo/laptop-computer-colorful-post-it-paper-report-data-graph-chart-documents-placed-table-conference-meeting-room-with-analysis-sales-target-screen-monitor-glass-board-blurred-background_102814-4804.jpg?size=626&ext=jpg&ga=GA1.1.1622361607.1707651354&semt=ais"
                                alt="Sunset in the mountains" />
                            <div
                                className="hover:bg-transparent transition duration-300 absolute bottom-0 top-0 right-0 left-0 bg-gray-900 opacity-0">
                            </div>
                        </a>


                    </div>
                    <div className="px-6 py-4">

                        <a href="#"
                            className="font-semibold text-lg inline-block hover:text-indigo-600 transition duration-500 ease-in-out">
                            Isreal Hamas War Impact Analysis</a>
                        <p className="text-gray-500 text-sm">
                            Conducted an in-depth study on total deaths, exploring the devastating consequences of the conflict. Explored patterns and trends to understand the broader implications.Lives lost during the conflict, emphasizing the urgent need for peaceful resolutions.
                        </p>
                        <a href='https://drive.google.com/file/d/1wQt9s2UEM1J4xEo5CnEQRgSR-Gbee9hv/view?usp=sharing'><button className=' bg-blue-200 text-blue-800 rounded-full px-5 mt-5'>Show</button> </a>

                    </div>
  
                </div>
                <div className="rounded overflow-hidden shadow-lg">

                    <div className="relative">
                        <a href="#">
                            <img className="w-full h-48 object-cover"
                                src="https://t4.ftcdn.net/jpg/05/89/42/79/240_F_589427987_DHuYZn4ZIhPQVSA5aoQYiWw5inuKCWig.jpg"
                                alt="Sunset in the mountains" />
                            <div
                                className="hover:bg-transparent transition duration-300 absolute bottom-0 top-0 right-0 left-0 bg-gray-900 opacity-0">
                            </div>
                        </a>


                    </div>
                    <div className="px-6 py-4">

                        <a href="#"
                            className="font-semibold text-lg inline-block hover:text-indigo-600 transition duration-500 ease-in-out">
                            Youtube metrics analysis</a>
                        <p className="text-gray-500 text-sm">
                            A comprehensive data analysis of YouTube video metrics, encompassing likes, comments, views, and keywords. Leveraging Python, I extracted meaningful insights and visualized the data to unveil trends and patterns. This exploration provides valuable information for content optimization and audience engagement strategies.
                        </p>
                        <a href='https://drive.google.com/file/d/1PWXE85tShoJPbynCVT9fIrTtajoorYAt/view?usp=sharing'><button className=' bg-blue-200 text-blue-800 rounded-full px-5 mt-5'>Show</button> </a>

                    </div>

                </div>
            </div>
        </div>


    </div>
  )
}

export default Works
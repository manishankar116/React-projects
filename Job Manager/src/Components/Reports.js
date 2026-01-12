import React, { useEffect, useState } from 'react'
import { Bar, Doughnut, Line, Pie } from 'react-chartjs-2';
import { ArcElement, BarElement, CategoryScale, Chart, Filler, LinearScale , Title, Tooltip, Legend, PointElement, LineElement } from 'chart.js';
import { useNavigate } from 'react-router-dom';
import { collection, count, onSnapshot, query, where } from 'firebase/firestore';
import { db } from '../firebase/firebase';
import toast from 'react-hot-toast';

const Reports = () => {
  Chart.register(CategoryScale);
  Chart.register(LinearScale);
  Chart.register(BarElement);
  Chart.register(ArcElement);
  Chart.register(
    Title, Tooltip, Legend, PointElement, LineElement
  );

  const navigate = useNavigate();
  const [email, setEmail] = useState('')
  
  const [statusCounts, setStatusCounts] = useState({});
  const month = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

  const [monthly, setMonthly] = useState({})

  const fetchData = async() => {
    const statusCounts = {};
    var monthly = {}

    const docRef = collection(db, 'jobs')
    const q =  query(docRef, where('email', '==', email))
    onSnapshot(q, (snapshot) => {
      
      snapshot.docs.forEach(doc => {
        const data = doc.data();
        const DT = doc.data().da.toDate();
        const status = data.jobStatus;
        if(status) {
          statusCounts[status] = (statusCounts[status] || 0) + 1;


        }

        if(month[DT.getMonth()] in monthly){
          
          monthly[month[DT.getMonth()]] += 1
        }else{
          monthly[month[DT.getMonth()]] = 1
        }
        setStatusCounts(statusCounts);
        setMonthly(monthly)
        
      })

    })
  }

  const checkUser = async() => {
    const user =  localStorage.getItem('job-manager');
    if(user){
      setEmail(user)
      fetchData()
    }
    else{
      navigate('/login')
      toast.error('You must need to login.')
    }

  }

  useEffect(() => {
      checkUser()
  }, [])


  const chartData = {
    labels : Object.keys(statusCounts),
    datasets : [{
      label : 'Job Status',
      data : Object.values(statusCounts),
      backgroundColor : ['orange', 'blue', 'green', 'red', 'yellow', 'pink'],
    }],

  }

  const monthChart = {
    labels : Object.keys(monthly),
    datasets : [{
      label : 'Monthly Stats',
      data : Object.values(monthly),
      backgroundColor : ['orange', 'blue', 'green', 'red', 'yellow', 'pink'],
    }],
  }

  return (
    <div className=' h-screen w-screen bg-gray-100 flex justify-center items-center flex-col'>
        <p className=' font-bold text-2xl mb-4'>Reports</p>
        <div className='  w-[300px] p-3 '>
          <p>Job Status</p>
          <Doughnut className=' bg-white rounded-md' data={chartData} />
        </div>
        <div className=' w-[400px] p-3'>
          <p>Monthly Jobs</p>
          <Bar data={monthChart}  className=' bg-white rounded-md'/>
        </div>
    </div>
  )
}

export default Reports
import React, { useContext, useEffect, useState } from 'react'
import { AdminContext } from '../../context/AdminContext'
import axios from 'axios'
import { toast } from 'react-toastify'
import { assets } from '../../assets/assets'

const Subscribers = () => {
  const { aToken, backendUrl } = useContext(AdminContext)
  const [subscribers, setSubscribers] = useState([])
  const [loading, setLoading] = useState(true)

  const fetchSubscribers = async () => {
    try {
      setLoading(true)
      const { data } = await axios.get(`${backendUrl}/api/admin/subscribers`, {
        headers: { aToken }
      })
      if (data.success) {
        setSubscribers(data.subscribers)
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      console.log(error)
      toast.error("Failed to load subscribers")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (aToken && backendUrl) {
      fetchSubscribers()
    }
  }, [aToken, backendUrl])

  return (
    <div className='m-5 w-full max-w-6xl'>
      {/* Top Banner / Header */}
      <div className='flex flex-col sm:flex-row justify-between items-start sm:items-center bg-white p-6 rounded-xl border border-slate-100 shadow-sm mb-6 gap-4'>
        <div>
          <h1 className='text-xl font-semibold text-slate-800'>Newsletter Subscribers</h1>
          <p className='text-sm text-slate-500 mt-0.5'>Manage and view users who signed up for your newsletter.</p>
        </div>
        <div className='flex items-center gap-3'>
          <div className='bg-primary/10 text-primary px-4 py-2 rounded-lg text-sm font-medium'>
            Total: <span className='font-bold'>{subscribers.length}</span>
          </div>
          <button 
            onClick={fetchSubscribers}
            className='bg-slate-100 hover:bg-slate-200 text-slate-700 px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 cursor-pointer'
          >
            Refresh
          </button>
        </div>
      </div>

      {/* Main Table Container */}
      <div className='bg-white border border-slate-100 rounded-xl shadow-sm text-slate-600 overflow-hidden'>
        
        {/* Table Header */}
        <div className='hidden sm:grid grid-cols-[0.5fr_3fr_2fr] py-3.5 px-6 border-b border-slate-100 bg-slate-50/70 font-semibold text-xs uppercase tracking-wider text-slate-500'>
          <p>#</p>
          <p>Email Address</p>
          <p>Subscribed Date</p>
        </div>

        {loading ? (
          <div className='flex justify-center items-center py-20'>
            <div className='animate-spin rounded-full h-8 w-8 border-b-2 border-primary'></div>
          </div>
        ) : subscribers.length === 0 ? (
          <div className='text-center py-20'>
            <p className='text-slate-400 text-sm'>No subscribers found yet.</p>
          </div>
        ) : (
          subscribers.map((item, index) => (
            <div 
              key={item._id} 
              className='flex flex-col sm:flex-row sm:grid grid-cols-[0.5fr_3fr_2fr] items-start sm:items-center py-4 px-6 border-b border-slate-100 last:border-none hover:bg-slate-50/50 transition-colors text-sm gap-2 sm:gap-0'
            >
              <p className='text-slate-400 font-medium'>{index + 1}</p>
              
              <div className='flex items-center gap-3'>
                <div className='w-8 h-8 rounded-full bg-indigo-50 text-primary flex items-center justify-center font-semibold text-xs'>
                  {item.email.charAt(0).toUpperCase()}
                </div>
                <p className='font-medium text-slate-800 break-all'>{item.email}</p>
              </div>

              <div>
                <span className='inline-block bg-slate-100 text-slate-600 text-xs px-2.5 py-1 rounded-md font-medium'>
                  {new Date(item.date).toLocaleDateString("en-US", {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric'
                  })}
                </span>
              </div>
            </div>
          ))
        )}

      </div>
    </div>
  )
}

export default Subscribers
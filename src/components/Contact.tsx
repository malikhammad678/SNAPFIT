import { Clock, Send } from 'lucide-react'
import React from 'react'

const Contact = () => {
  return (
    <div className='py-16 bg-gradient-to-br from-slate-50 to-lime-50/30'>
       <div className='container mx-auto px-4'>
          <h1 className='text-4xl md:text-7xl font-bold mb-6 text-center'>Contact Us</h1>
          <p className='text-lg md:text-xl text-slate-700 mb-8 max-w-3xl mx-auto leading-relaxed text-center'>Connect with SellerPic! Have questions? Enhance your product images and creativity with advanced AI editing. Reach out and elevate your brand today.</p>
          <h1 className='text-2xl md:text-5xl font-semibold mb-6 text-center'>Contact Information</h1>

          <div className='mt-30 flex flex-col md:flex-row items-start gap-10 mb-10'>

           <div className='md:w-1/2 w-full'>

                
                <h3 className='inline-block bg-lime-100 text-lime-800 px-4 py-2 rounded-md md:text-2xl text-md font-medium mb-4'>Contact Us</h3>

                <div className='flex items-start gap-3 mt-7'>
                    <Clock className='text-lime-700' size={32} />
                    <div>
                        <h4 className='md:text-xl text-sm font-semibold text-slate-800 pb-1'>Customer Support Hours</h4>
                        <p className='text-slate-700 text-lg '>Our customer support team is available 24/7 to assist you whenever you need help.</p>
                    </div>
                </div>
                <div className='flex items-start gap-3 mt-10'>
                    <Clock className='text-lime-700' size={32} />
                    <div>
                        <h4 className='md:text-xl text-sm font-semibold text-slate-800 pb-1'>Email Address
</h4>
                        <p className='text-slate-700 text-lg '><a href="mailto:info@snapfit.co">info@snapfit.co</a></p>
                    </div>
                </div>
                <div className='flex items-start gap-3 mt-10'>
                    <Clock className='text-lime-700' size={32} />
                    <div>
                        <h4 className='md:text-xl text-sm font-semibold text-slate-800 pb-1'>Office Address</h4>
                        <p className='text-slate-700 text-lg '>Office No. 105, Kohinoor Plaza, <br /> 1 Jaranwala Rd, Kohinoor City <br /> Faisalabad, 38000 <br /> </p>
                    </div>
                </div>


           </div>


           <div className='md:w-1/2 w-full shadow-lg p-5 rounded-xl'>
              
              <h2 className='inline-block rounded-md md:text-2xl text-slate-900 text-md font-medium mb-2'>Send Us a Message</h2>
              <p className='text-lg text-slate-600 pb-1'>Fill out the form below and our team will get back to you within 1 business day.</p>

               <form className='mt-7'>

                 <div className='flex justify-between items-center gap-2'>
                    <div className='sm:w-1/2 w-full'>
                        <label className='text-lg text-slate-800 font-semibold' htmlFor="name">Name</label>
                        <input type="text" id='name' placeholder='Name' required className='w-full px-2 py-2 border border-gray-300 outline-0 mt-1 rounded-md' />
                    </div>
                    <div className='sm:w-1/2 w-full'>
                        <label className='text-lg text-slate-800 font-semibold' htmlFor="email">Email</label>
                        <input type="email" id='email' placeholder='Email' required className='w-full px-2 py-2 border border-gray-300 outline-0 mt-1 rounded-md' />
                    </div>
                 </div>

                 <div className=' w-full mt-4'>
                        <label className='text-lg text-slate-800 font-semibold' htmlFor="subject">Subject</label>
                        <select id='subject' required className='w-full px-2 py-2 border border-gray-300 outline-0 mt-1 rounded-md' >
                            <option value="op1">Op1</option>
                            <option value="op2">Op2</option>
                            <option value="op3">Op3</option>
                        </select>
                </div>

                 <div className=' w-full mt-4'>
                        <label className='text-lg text-slate-800 font-semibold' htmlFor="msg">Message</label>
                        <textarea placeholder='Message' id='msg' required className='w-full px-2 py-2 border border-gray-300 outline-0 mt-1 rounded-md h-[100px] resize-none'  >
                        </textarea>
                </div>


                <div className='flex justify-end mt-4'>
                    <button className='px-5 flex items-center gap-2 py-2 bg-black text-white rounded-lg cursor-pointer text-lg'>
                        Send Message <Send className='text-white' size={25} />
                    </button>
                </div>

               </form>

           </div>

          </div>

    </div>
    </div>
  )
}

export default Contact

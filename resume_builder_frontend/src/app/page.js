"use client"
import Footer from '@/components/LandingPage/Footer'
import Page2 from '@/components/LandingPage/Page2'
import Page3 from '@/components/LandingPage/Page3'
import LandingPage1 from '@/components/LandingPage1'
import axios from '@/utils/axios'
const Page = () => {

  const CheckServer = async () => {
    try {
      await axios.get('/');
      console.log("Server is running");
    } catch (error) {
      console.log("Server is not running", error);
    }
  }
  CheckServer();
  return (
    <div className='h-full w-full'>
      <LandingPage1 />
      <Page2 />
      <Page3 />
      <Footer />
    </div>
  )
}

export default Page
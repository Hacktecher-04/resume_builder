"use client"
import Forms from '@/components/resumeEditing/Forms'
import Nav2 from '@/components/Nav2'
import { useRouter } from 'next/navigation'
import { getUser } from "@/utils/tokenRefresh";
import React, { useEffect, useState } from 'react'
const page = () => {
  const [user, setUser] = useState(null);
  const router = useRouter();
  
  const fetchUser = async () => {
    const userData = window.localStorage.getItem("user");
    const user = JSON.parse(userData);
    if (user) {
      setUser(user.user);

    } else {
      const res = await getUser(router);
      if (res) {
        setUser(res);
      } else {
        router.push("/auth/login");
      }
    }
  }

  useEffect(() => {
    getUser(router)
      .then((res) => {
        if (res) setUser(res);
        else router.push("/auth/login");
      })
      .catch((err) => {
        console.log("Error fetching user:", err);
        router.push("/auth/login");
      });
    fetchUser();
  }, [router]);

  return (
    <div className='relative'>
      <Nav2 user={user} />
      <Forms />
    </div>
  )
}

export default page
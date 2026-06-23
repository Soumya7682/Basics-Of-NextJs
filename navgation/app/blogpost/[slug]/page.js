"use client"
import { useParams,useRouter } from 'next/navigation'
// import { useRouter } from 'next/router'
import React, { useEffect } from 'react'

function page() {
    const params=useParams()
    const router=useRouter()
    useEffect(()=>{
setTimeout(()=>{
    router.push('/Dasboard')
},2000)
    },[])
  return (
    <div>
      <h1>my params name is -:{params.slug}</h1>
      <button type='button' onClick={()=>router.push('/Dasboard')}>My Dasboard</button>
    </div>
  )
}

export default page

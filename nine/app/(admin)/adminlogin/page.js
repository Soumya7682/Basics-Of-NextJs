import React from 'react'

function page() {
  return (
    <div>
      Admin Login
      <p>Feel free to login as a Admin</p>
    </div>
  )
}

export default page

//Dynamic Metadata
export async function generateMetadata({params}){
  return{
    title:'AdminLogin facebook'
  }
}

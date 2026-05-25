import React from 'react'

const DynamicTeampage = async ({params}) => {
    const id =(await params).id;
  return (
    <div>
      <h1 className='text-white'>DynamicTeam Page {id}</h1>
    </div>
  )
}

export default DynamicTeampage

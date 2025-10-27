import React from 'react'

function ConditionalRendering({isActive=true,status}) {
  return (
    <div className='content-container ' >
      <h1>ConditionalRendering</h1>
      {isActive && <p style={style.active}>Active</p>}
      {status == "paid" && <p>he is paid</p>}
    </div>
  )
}
const style={
  active:{
    backgroundColor:"blue",
    display:"inline",
    padding:"5px 10px"
    // borderRadius:"50%"
    
  }
}

export default ConditionalRendering
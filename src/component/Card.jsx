import React, { useEffect } from 'react';
import {useDispatch, useSelector} from 'react-redux'
import { addCart, productThunk } from './product.slice';




function Card() {

  const dispatch = useDispatch();
  const result = useSelector(state=>state.product.product);
  // console.log(result);



useEffect(()=>{
  dispatch(productThunk())
},[dispatch])



function handleAddcard(e){
dispatch(addCart(e))
  // console.log(e)
}

  return (

    <>

{
  result && result.length> 0 ? result.map((res,index)=>(


<div className="card bg-base-100 w-[350px] shadow-sm " key={index}>
  <figure>
    <img src={`${res.thumbnail}`}  style={{height: '150px'}}/>
      
  </figure>
  <div className="card-body">
    <h2 className="card-title">


      {res.title}


      <div className="badge badge-secondary">NEW</div>
    </h2>
    <p  style={{height:"100px"}}>{res.description}</p>
    <div className="card-actions justify-end">
      <div className="badge badge-outline">Rating{res.rating}</div>
      <div className="badge badge-outline">Price:${res.price}</div>
    </div>
    <button className=' btn btn-info' onClick={()=>handleAddcard(res)} >Add To cart</button>
  </div>
</div>


  ))


:<div>
  <h1>No Product available !</h1>
</div>

}



    
</>
  )
}

export default Card;

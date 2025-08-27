import React from 'react'
import {useDispatch, useSelector} from 'react-redux';
import { removeCart } from './product.slice';

function Cartitem() {

const result = useSelector(state=>(state.product.cart))
const  dispatch = useDispatch()

function handleRemove(e){
    dispatch(removeCart(e.id))
}

  return (
    <div className='flex flex-wrap justify-between gap-3 p-10 pt-20'>
      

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
    <button className=' btn btn-error' onClick={()=>handleRemove(res)} >Remove To cart !</button>
  </div>

</div>


  ))


:(<div>
  <h1>No Product available !</h1>
</div>

)}
    </div>
  )
}

export default Cartitem

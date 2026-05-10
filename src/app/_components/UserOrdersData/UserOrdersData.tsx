import React from 'react'
import OrderHeading from './OrderHeading/OrderHeading'
import { OrdersResponse } from '@/api/types/routemisr.type'
import OrderDetailes from '../OrderDetailes/OrderDetailes'

export default function UserOrdersData({UserOrders}:{UserOrders:OrdersResponse }) {


  return (
    <>
    <div className='container mx-auto px-4 py-8'>
      <OrderHeading UserOrderLength={UserOrders.length}/>
      <OrderDetailes  UserOrders={UserOrders}/>
    </div>
    </>
  )
}

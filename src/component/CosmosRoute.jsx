import React from 'react'
import { Route, Routes } from 'react-router-dom'
import ReadAllProduct from './Product/ReadAllProduct'
import CreateProduct from './Product/CreateProduct'
import ReadAllUser from './User/ReadAllUser'
import CreateUser from './User/CreateUser'
import ReadAllSchool from './School/ReadAllSchool'
import CreateSchool from './School/CreateSchool'
import ReadSpecificProduct from './Product/ReadSpecificProduct'
import ReadSpecificUser from './User/ReadSpecificUser'
import ReadSpecificSchool from './School/ReadSpecificSchool'
import UpdateProduct from './Product/UpdateProduct'
import UpdateUser from './User/UpdateUser'
import UpdateSchool from './School/UpdateSchool'

const CosmosRoute = () => {
  return (
    <div>
      <Routes>
        <Route path="/product" element={<ReadAllProduct> </ReadAllProduct>}> </Route>
        <Route path="/product/create" element={<CreateProduct> </CreateProduct>}> </Route>
        <Route path="/user" element={<ReadAllUser> </ReadAllUser>}> </Route>
        <Route path="/user/create" element={<CreateUser> </CreateUser>}> </Route>
        <Route path="/school" element={<ReadAllSchool> </ReadAllSchool>}> </Route>
        <Route path="/school/create" element={<CreateSchool> </CreateSchool>}> </Route>




        <Route path="/product/:id" element={<ReadSpecificProduct> </ReadSpecificProduct>}> </Route>

        <Route path="/user/:id" element={<ReadSpecificUser> </ReadSpecificUser>}> </Route>
        <Route path="/school/:id" element={<ReadSpecificSchool> </ReadSpecificSchool>}> </Route>

        <Route path="/product/:id/update" element={<UpdateProduct> </UpdateProduct>}> </Route>
        <Route path="/user/:id/update" element={<UpdateUser> </UpdateUser>}> </Route>
        <Route path="/school/:id/update" element={<UpdateSchool> </UpdateSchool>}> </Route>

      </Routes>
    </div>
  )
}

export default CosmosRoute

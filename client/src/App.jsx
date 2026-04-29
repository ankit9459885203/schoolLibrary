import React from 'react'
import Layout from './common/Layout'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import PrivateRoute from './PrivateRoute'
import Dashborad from './Admin/Dashborad'
import Login from './Admin/Login'
import Profile from './Admin/Profile'
import Users from './Admin/users/Users'
import Logout from './Admin/Logout'
import Password from './Admin/password'
import BookList from './Admin/books/BookList'
import AddBook from './Admin/books/AddBook'
import ViewBook from './Admin/books/ViewBook'
import UpdateBook from './Admin/books/UpdateBook'
import DeleteBook from './Admin/books/DeleteBook'
import Subadmin from './Admin/subusers/Subadmin'
import CreateUser from './Admin/users/CreateUser'
import CreateSubadmin from './Admin/subusers/CreateSubadmin'
import Terms from './Admin/cms/Terms'
import AboutUs from './Admin/cms/AboutUs'
import PrivacyPolicy from './Admin/cms/PrivacyPolicy'
import Permission from './Admin/subusers/Permission'


const App = () => {
  return (
    <>

      <Router>
        <Routes>
          <Route path='/' element={<Login />} />

          {/* Protected layout */}
          <Route element={<PrivateRoute>  <Layout />   </PrivateRoute>}>
            <Route path='/dashboard' element={<Dashborad />} />
            <Route path='/profile' element={<Profile />} />
            <Route path='/logout' element={<Logout />} />
            <Route path='/changePassword' element={<Password />} />
            <Route path='/subadmins' element={<Subadmin />} />
            <Route path='/permission/:id' element = {<Permission/>}/>

            <Route path='/users' element={<Users />} />
            <Route path='/createUser' element={<CreateUser/>} />
            <Route path='/createSubadmin' element = {<CreateSubadmin/>}/>

            <Route path='/books' element={<BookList />} />
            <Route path='/addBook' element={<AddBook />} />
            <Route path='/viewBook/:id' element={<ViewBook />} />
            <Route path='/updateBook/:id' element={<UpdateBook />} />
            <Route path='/deleteBook/:id' element={<DeleteBook />} />

            <Route path='/terms' element = {<Terms/>}/>
            <Route path='/aboutUs' element = {<AboutUs/>}/>
            <Route path='/privacyPolicy' element = {<PrivacyPolicy/>}/>



          </Route>

        </Routes>
      </Router>




    </>
  )
}

export default App;
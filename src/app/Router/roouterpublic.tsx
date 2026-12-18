import { Route, Routes } from 'react-router-dom';
import Home_page from '../../pages/Home_page';
import Layout from '../../components/layout/Layout';
const roouterpublic = () => {
  return (
    <Routes>
      <Route element = {<Layout />}>
        <Route index element = {<Home_page />} />
        <Route path='home' element={<Home_page />} />
      </Route>
    </Routes>
  )
}

export default roouterpublic
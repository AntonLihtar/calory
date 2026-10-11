import { Navigate, Route, Routes } from 'react-router-dom'
import { AppLayout } from './layout/AppLayout'
import { NutritionProvider } from './providers/NutritionProvider'
import { DiaryPage } from '../pages/diary/DiaryPage'
import { HomePage } from '../pages/home/HomePage'
import { ProductsPage } from '../pages/products/ProductsPage'
import { ProfilePage } from '../pages/profile/ProfilePage'

export default function App() {
  return (
    <NutritionProvider>
      <Routes>
        <Route element={<AppLayout />} path="/">
          <Route index element={<HomePage />} />
          <Route path="products" element={<ProductsPage />} />
          <Route path="diary" element={<DiaryPage />} />
          <Route path="profile" element={<ProfilePage />} />
          <Route path="*" element={<Navigate replace to="/" />} />
        </Route>
      </Routes>
    </NutritionProvider>
  )
}

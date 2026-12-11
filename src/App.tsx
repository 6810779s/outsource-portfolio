import { Route, Routes } from 'react-router'
import { Layout } from './components/layout/Layout'
import { CasePage } from './pages/CasePage'
import { ComponentsPage } from './pages/ComponentsPage'
import { NotFoundPage } from './pages/NotFoundPage'
import { OverviewPage } from './pages/OverviewPage'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<OverviewPage />} />
        <Route path="work/:slug" element={<CasePage />} />
        {import.meta.env.DEV && <Route path="dev/components" element={<ComponentsPage />} />}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

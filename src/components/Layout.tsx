import { ScrollToTop } from '@/components/ScrollToTop'

import { Outlet } from 'react-router-dom'

export const Layout = () => (
  <>
    <ScrollToTop />
    <Outlet />
  </>
)

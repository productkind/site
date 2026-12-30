import { Layout } from '@/components/Layout'
import About from '@/pages/About'
import Courses from '@/pages/Courses'
import Demo from '@/pages/Demo'
import Index from '@/pages/Index'
import Newsletter from '@/pages/Newsletter'
import NotFound from '@/pages/NotFound'
import Pricing from '@/pages/Pricing'
import PrivacyPolicy from '@/pages/PrivacyPolicy'
import Scholarship from '@/pages/Scholarship'
import TechnicalPmCourse from '@/pages/TechnicalPmCourse'
import TermsOfService from '@/pages/TermsOfService'

import type { RouteRecord } from 'vite-react-ssg'

export const routes: RouteRecord[] = [
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Index /> },
      { path: 'courses', element: <Courses /> },
      {
        path: 'courses/technical-foundations-for-product-managers',
        element: <TechnicalPmCourse />,
      },
      { path: 'demo', element: <Demo /> },
      { path: 'pricing', element: <Pricing /> },
      { path: 'about', element: <About /> },
      { path: 'newsletter', element: <Newsletter /> },
      { path: 'privacy-policy', element: <PrivacyPolicy /> },
      { path: 'terms-of-service', element: <TermsOfService /> },
      { path: 'scholarship', element: <Scholarship /> },
      { path: '404', element: <NotFound /> },
      { path: '*', element: <NotFound /> },
    ],
  },
]

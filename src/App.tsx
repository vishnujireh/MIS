import { lazy, Suspense, type ComponentType, type LazyExoticComponent } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { LazyMotion, domAnimation } from 'framer-motion'
import { MainLayout } from './layouts/MainLayout'
import Home from './pages/Home'
import { chairman, principalLeader } from './data/leadership'

const L = (f: () => Promise<{ default: ComponentType<any> }>) => lazy(f) // eslint-disable-line @typescript-eslint/no-explicit-any
const About = L(() => import('./pages/About'))
const VisionMission = L(() => import('./pages/VisionMission'))
const LeaderMessage = L(() => import('./pages/LeaderMessage'))
const Academics = L(() => import('./pages/Academics'))
const Curriculum = L(() => import('./pages/Curriculum'))
const TeachingMethodology = L(() => import('./pages/TeachingMethodology'))
const Facilities = L(() => import('./pages/Facilities'))
const Sports = L(() => import('./pages/Sports'))
const CoCurricular = L(() => import('./pages/CoCurricular'))
const Admissions = L(() => import('./pages/Admissions'))
const AdmissionProcedure = L(() => import('./pages/AdmissionProcedure'))
const FeeStructure = L(() => import('./pages/FeeStructure'))
const Gallery = L(() => import('./pages/Gallery'))
const News = L(() => import('./pages/News'))
const NewsDetail = L(() => import('./pages/NewsDetail'))
const Achievements = L(() => import('./pages/Achievements'))
const Disclosure = L(() => import('./pages/Disclosure'))
const Contact = L(() => import('./pages/Contact'))
const Legal = L(() => import('./pages/Legal'))
const NotFound = L(() => import('./pages/NotFound'))

const fallback = <div className="min-h-[150vh]" aria-busy="true" />
const page = (C: LazyExoticComponent<ComponentType<any>>, props: Record<string, unknown> = {}) => ( // eslint-disable-line @typescript-eslint/no-explicit-any
  <Suspense fallback={fallback}><C {...props} /></Suspense>
)

const router = createBrowserRouter([
  {
    element: <MainLayout />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/about', element: page(About) },
      { path: '/about/vision-mission', element: page(VisionMission) },
      { path: '/about/chairman-message', element: page(LeaderMessage, { leader: chairman }) },
      { path: '/about/principal-message', element: page(LeaderMessage, { leader: principalLeader }) },
      { path: '/academics', element: page(Academics) },
      { path: '/academics/curriculum', element: page(Curriculum) },
      { path: '/academics/teaching-methodology', element: page(TeachingMethodology) },
      { path: '/campus/facilities', element: page(Facilities) },
      { path: '/campus/sports', element: page(Sports) },
      { path: '/campus/co-curricular', element: page(CoCurricular) },
      { path: '/admissions', element: page(Admissions) },
      { path: '/admissions/procedure', element: page(AdmissionProcedure) },
      { path: '/admissions/fee-structure', element: page(FeeStructure) },
      { path: '/gallery', element: page(Gallery) },
      { path: '/news', element: page(News) },
      { path: '/news/:slug', element: page(NewsDetail) },
      { path: '/achievements', element: page(Achievements) },
      { path: '/cbse-disclosure', element: page(Disclosure) },
      { path: '/contact', element: page(Contact) },
      { path: '/privacy-policy', element: page(Legal, { kind: 'privacy' }) },
      { path: '/terms', element: page(Legal, { kind: 'terms' }) },
      { path: '*', element: page(NotFound) },
    ],
  },
])

export default function App() {
  return (
    <LazyMotion features={domAnimation} strict>
      <RouterProvider router={router} />
    </LazyMotion>
  )
}

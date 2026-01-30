import { Suspense } from "react"
import { Route } from "react-router"
import { Routes } from "react-router"
import Home from "../pages/home"
import Error from "../pages/not-found"
import { Link } from "react-router"
import { useLocation } from "react-router"
import { lazy } from "react"
import { ErrorFallback } from "../main"
import { ErrorBoundary } from "react-error-boundary"

const About = lazy(() => import('../pages/about'))
const Contact = lazy(() => import('../pages/contact'))
const Posts = lazy(() => import('../pages/posts'))

const navItems = [
  { to: '/', name: 'home' },
  { to: '/about', name: 'about' },
  { to: '/contact', name: 'contact' },
  { to: '/posts', name: 'posts' },
  { to: '/anything', name: 'error' }
]

export function Navigation() {
  const { pathname } = useLocation()
  console.log(location)
  return (
    // <nav aria-label="navigation">
    //   {navItems.map(navItem => {
    //     return (
    //       <>
    //         <Link className={pathname === navItem.to ? 'current': ''} aria-current={pathname === navItem.to} key={navItem} to={`${navItem.to}`}>{ navItem.name }</Link> | {' '}
    //       </>
    //     )
    //   })}
    // </nav>
    <nav aria-label="navigation">
      <div className="navbar bg-base-100 shadow-sm">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
            </div>
            <ul
              tabIndex="-1"
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
              {navItems.map(navItem => {
                return (
                  <li key={navItem.name}>
                    <Link className={pathname === navItem.to ? 'current': ''} aria-current={pathname === navItem.to} key={navItem.name} to={`${navItem.to}`}>{ navItem.name }</Link>
                  </li>
                )
              })}
              <li>
                <a>Parent</a>
                <ul className="p-2">
                  <li><a>Submenu 1</a></li>
                  <li><a>Submenu 2</a></li>
                </ul>
              </li>
              <li><a>Item 3</a></li>
            </ul>
          </div>
          <a className="btn btn-ghost text-xl">daisyUI</a>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">
            {navItems.map(navItem => {
              return (
                <li key={navItem.name}>
                  <Link className={pathname === navItem.to ? 'current': ''} aria-current={pathname === navItem.to} key={navItem.name} to={`${navItem.to}`}>{ navItem.name }</Link>
                </li>
              )
            })}
            <li>
              <details>
                <summary>Parent</summary>
                <ul className="p-2 bg-base-100 w-40 z-1">
                  <li><a>Submenu 1</a></li>
                  <li><a>Submenu 2</a></li>
                </ul>
              </details>
            </li>
            <li><a>Item 3</a></li>
          </ul>
        </div>
        <div className="navbar-end">
          <a className="btn">Button</a>
        </div>
      </div>
    </nav >
  )
}

function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={
        <ErrorBoundary FallbackComponent={ErrorFallback}>
          <Suspense fallback={<div>loading</div>}>
            <About />
          </Suspense>
        </ErrorBoundary>
      } />
      <Route path="/contact" element={<Suspense fallback={<div>loading</div>}>
        <Contact />
      </Suspense>} />
      <Route path="/posts" element={<Suspense fallback={<div>loading</div>}>
        <Posts />
      </Suspense>} />
      <Route path="*" element={<Error />} />
    </Routes>
  )
}

export default AppRouter

// package-lock
// pnpm-lock
// bun.lock

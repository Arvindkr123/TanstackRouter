import * as React from 'react'
import { createRootRoute, Link, Outlet } from "@tanstack/react-router"
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools'


export const Route = createRootRoute({
  component: RootComponent,
})

function RootComponent() {
  return (
    <React.Fragment>
      <div className='bg-green-500 p-2 flex justify-between'>
        <h1 className='text-2xl font-bold'>TANSTACK ROUTER</h1>
        <div className="p-2 flex gap-2">
          <Link to={"/"} className='[&.active]:font-bold text-xl'>Home</Link>
          <Link to={"/about"} className='[&.active]:font-bold text-xl'>About</Link>
        </div>
      </div>
      <Outlet />
      <TanStackRouterDevtools position='bottom-left' />
    </React.Fragment>
  )
}

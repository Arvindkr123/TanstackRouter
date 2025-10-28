import { createFileRoute, Outlet } from '@tanstack/react-router'
import Nav from './-components/Nav'

export const Route = createFileRoute('/_settingsLayout/settings')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div className='bg-green-500 p-2 flex flex-col justify-between'>
    <Nav/>
    <Outlet />
  </div>
}


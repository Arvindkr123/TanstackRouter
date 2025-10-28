import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/about')({
    component: RouteComponent,
})

function RouteComponent() {
    return <div className='p-2 bg-violet-500'>
        <h3 className='text-xl font-bold'>About</h3>
    </div>
}

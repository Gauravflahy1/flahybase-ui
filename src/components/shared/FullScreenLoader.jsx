import React from 'react'
import CircularProgressLoader from '@/ui/loaders/CircularProgress'

const FullScreenLoader = () =>
    <div className="flex min-h-screen items-center justify-center bg-gray-100 gap-5">
        <CircularProgressLoader color="green" />
        <span>Loading...</span>
    </div>


export default FullScreenLoader
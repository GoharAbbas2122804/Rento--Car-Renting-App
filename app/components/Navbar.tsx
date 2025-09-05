import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import CustomButton from './CustomButton'

const Navbar = () => {
    return (
        <header className='w-full absolute z-10'>
            <nav className='max-w-7xl mx-auto flex justify-between items-center sm:px-16 px-6 py-2'>
                <Link href='/' className='flex justify-center items-center'>
                    <Image src='/Rento Logo.svg' alt='Rento Logo' width={140} height={18} className='object-contain' />
                </Link>
                <CustomButton
                    title='Sign In'
                    btnType='button'
                    containerStyles='text-primary-blue rounded-full bg-white min-w-32 px-4 py-2'
                />
            </nav>
        </header>
    )
}

export default Navbar
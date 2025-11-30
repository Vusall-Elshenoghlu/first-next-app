'use client';

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useRouter } from 'next/navigation';

function Header() {
    const path_name = usePathname();
    const router = useRouter();
    console.log('pathname: ', path_name);
    return (
        <header className='flex items-center justify-between px-16 text-white w-full h-[80px] bg-blue-400 shadow'>
            <div className="logo">
                <h3 className='text-2xl font-bold'>Code Next</h3>
            </div>
            <ul className='flex gap-6 cursor-pointer'>
                <li className={`${path_name == '/' && 'bg-red-400 rounded opacity-75 text-white'} p-2 transition duration-500`}>
                    <Link href={'/'}>Home</Link>
                </li>
                <li className={`${path_name == '/about' && 'bg-gray-400 rounded opacity-75 text-white'} p-2 transition duration-500`}>
                    <Link href={'/about'}>About</Link>

                </li>
                <li className={`${path_name == '/contact' && 'bg-green-400 rounded p-2 opacity-75 text-white'} p-2 transition duration-500`}>
                    <Link href={'/contact'}>Contact</Link>

                </li>
                <button onClick={() => {
                    router.back();
                }}>
                    go back
                </button>
            </ul>
        </header>
    )
}

export default Header

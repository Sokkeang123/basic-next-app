import {NavbarType} from "@/app/types/navType";

export const MenuItem: NavbarType[] = [
    {
        path:'/',
        name: 'Home',
        active: true
    },
    {
        path:'/about',
        name: 'About',
        active: false
    },
    {
        path:'/product',
        name: 'Product',
        active: false
    },
]
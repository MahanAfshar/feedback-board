import { Link } from 'react-router'

import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from '@/components/ui/navigation-menu'
import { Button } from '@/components/ui/button'

import { navItems } from '../constants'
import { useActivePath } from '../hooks'

export const Navbar = () => {
  const { isActive } = useActivePath()

  return (
    <NavigationMenu className='p-4 grow-0'>
      <NavigationMenuList className='space-x-2'>
        {navItems.map((navItem) => (
          <NavigationMenuItem key={navItem.title}>
            <NavigationMenuLink asChild className='focus:bg-primary'>
              <Button
                asChild
                variant={isActive(navItem.href) ? 'default' : 'ghost'}
              >
                <Link to={navItem.href}>{navItem.title}</Link>
              </Button>
            </NavigationMenuLink>
          </NavigationMenuItem>
        ))}
      </NavigationMenuList>
    </NavigationMenu>
  )
}

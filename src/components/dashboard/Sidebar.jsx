'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useRole } from '@/hooks/useRole';

export default function Sidebar() {
  const pathname = usePathname();
  const { role } = useRole();

  const menuItems = {
    user: [
      { label: 'Dashboard', href: '/user' },
      { label: 'Orders', href: '/user/orders' },
      { label: 'Reports', href: '/user/reports' },
      { label: 'Profile', href: '/user/profile' },
    ],
    hotel: [
      { label: 'Dashboard', href: '/hotel' },
      { label: 'Foods', href: '/hotel/foods' },
      { label: 'Orders', href: '/hotel/orders' },
      { label: 'Earnings', href: '/hotel/earnings' },
      { label: 'Profile', href: '/hotel/profile' },
    ],
    rider: [
      { label: 'Dashboard', href: '/rider' },
      { label: 'Available Orders', href: '/rider/available-orders' },
      { label: 'Deliveries', href: '/rider/deliveries' },
      { label: 'Earnings', href: '/rider/earnings' },
      { label: 'Profile', href: '/rider/profile' },
    ],
    admin: [
      { label: 'Dashboard', href: '/admin' },
      { label: 'Users', href: '/admin/users' },
      { label: 'Restaurants', href: '/admin/restaurants' },
      { label: 'Riders', href: '/admin/riders' },
      { label: 'Orders', href: '/admin/orders' },
      { label: 'Reports', href: '/admin/reports' },
      { label: 'Profile', href: '/admin/profile' },
    ],
  };

  const items = menuItems[role] || [];

  return (
    <aside className="w-64 bg-gray-900 text-white">
      <div className="p-6">
        <h2 className="text-2xl font-bold">FoodApp</h2>
        <p className="text-sm text-gray-400 capitalize">{role} Panel</p>
      </div>
      <nav className="mt-6">
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`block px-6 py-3 hover:bg-gray-800 ${
              pathname === item.href ? 'bg-gray-800 border-l-4 border-orange-600' : ''
            }`}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}

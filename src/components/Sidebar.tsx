"use client";

import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';

const Sidebar = () => {
  const location = useLocation();

  const navItems = [
    { name: 'Members', path: '/members' },
    { name: 'Security Servers', path: '/security-servers' },
    { name: 'Management Requests', path: '/management-requests' },
  ];

  return (
    <div className="flex flex-col h-full w-64 border-r bg-sidebar text-sidebar-foreground p-4">
      <h2 className="text-xl font-bold text-sidebar-primary leading-tight">
        INSTANCE NAME <br /> X-Road Registry Server
      </h2>
      <nav className="flex flex-col gap-2 mt-6">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-2 text-sidebar-foreground transition-all hover:text-sidebar-primary",
              location.pathname.startsWith(item.path) && item.path !== '/'
                ? "bg-sidebar-accent text-sidebar-accent-foreground"
                : location.pathname === '/' && item.path === '/members'
                ? "bg-sidebar-accent text-sidebar-accent-foreground"
                : ""
            )}
          >
            {item.name}
          </Link>
        ))}
      </nav>
    </div>
  );
};

export default Sidebar;
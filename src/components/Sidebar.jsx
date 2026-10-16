import React from 'react'
import { NavLink } from 'react-router-dom'

import {
  LayoutDashboard,
  Library,
  Users,
  MessageCircle,
  Target,
  ChartNoAxesCombined,
  Settings,
  GraduationCap,
} from 'lucide-react'
import ComingSoonButton from './ComingSoonButton'
import { dashboardDemo } from '../data/demoData'
import DemoResetControl from './DemoResetControl'
import { useAuth } from '../context/AuthContext'

export default function Sidebar() {
  const { configured, session, signOut } = useAuth()
  return (
    <aside className="sidebar">
      <div className="sidebarBrand">
        <div className="brandMark">S</div>
        <span>Synetra</span>
      </div>

      <nav className="sidebarNavigation">
        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
            `sidebarLink ${isActive ? 'active' : ''}`
          }
        >
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </NavLink>

        <NavLink
          to="/library"
          className={({ isActive }) =>
            `sidebarLink ${isActive ? 'active' : ''}`
          }
        >
          <Library size={20} />
          <span>Library</span>
        </NavLink>

        <ComingSoonButton className="sidebarLink">
          <Users size={20} />
          <span>Expert Learning Profiles</span>
        </ComingSoonButton>

        <NavLink
          to="/personal-coach"
          className={({ isActive }) =>
            `sidebarLink ${isActive ? 'active' : ''}`
          }
        >
          <MessageCircle size={20} />
          <span>Personal Coach</span>
        </NavLink>

        <ComingSoonButton className="sidebarLink">
          <Target size={20} />
          <span>Competency</span>
        </ComingSoonButton>

        <ComingSoonButton className="sidebarLink">
          <ChartNoAxesCombined size={20} />
          <span>Learning Insights</span>
        </ComingSoonButton>
      </nav>

      <div className="sidebarBottom">
        <NavLink
          to="/educator"
          className={({ isActive }) =>
            `sidebarLink ${isActive ? 'active' : ''}`
          }
        >
          <GraduationCap size={20} />
          <span>Medical Education</span>
        </NavLink>

        <ComingSoonButton className="sidebarLink">
          <Settings size={20} />
          <span>Settings</span>
        </ComingSoonButton>

        <DemoResetControl compact />

        {configured && session && (
          <button
            className="demoResetButton compact"
            type="button"
            onClick={signOut}
          >
            Sign Out
          </button>
        )}

        <div className="userProfile">
          <div className="userAvatar">S</div>

          <div>
            <strong>{dashboardDemo.userName}</strong>
            <span>{dashboardDemo.role}</span>
          </div>
        </div>
      </div>
    </aside>
  )
}

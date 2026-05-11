import React from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './Sidebar.css';

const Sidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const path = location.pathname;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // Define menu groups with icons
  const allGroups = {
    user: {
      title: 'بوابة المتطوع والمتبرع',
      links: [
        { name: 'الرئيسية', path: '/user', icon: 'dashboard' },
        { name: 'فرص التطوع', path: '/user/volunteer', icon: 'volunteer_activism' },
        { name: 'لوحة التبرع', path: '/user/donor', icon: 'favorite' },
        { name: 'سجل النشاطات', path: '/user/history', icon: 'history' },
      ]
    },
    admin: {
      title: 'لوحة تحكم الإدارة',
      links: [
        { name: 'نظرة عامة', path: '/admin', icon: 'monitoring' },
        { name: 'إدارة المستخدمين', path: '/admin/users', icon: 'group' },
        { name: 'إضافة منظمة', path: '/admin/create-org', icon: 'domain_add' },
        { name: 'طلبات المستفيدين', path: '/admin/requests', icon: 'pending_actions' },
        { name: 'سجل المعاملات', path: '/admin/transactions', icon: 'receipt_long' },
        { name: 'التقارير الذكية', path: '/admin/reports', icon: 'analytics' },
      ]
    },
    beneficiary: {
      title: 'بوابة المستفيد',
      links: [
        { name: 'الرئيسية', path: '/beneficiary', icon: 'home' },
        { name: 'طلباتي السابقة', path: '/beneficiary/history', icon: 'history_edu' },
      ]
    }
  };

  // Determine which group to show based on URL
  let activeGroup = null;
  if (path.startsWith('/admin')) {
    activeGroup = allGroups.admin;
  } else if (path.startsWith('/user')) {
    activeGroup = allGroups.user;
  } else if (path.startsWith('/beneficiary')) {
    activeGroup = allGroups.beneficiary;
  }

  // If no group matches (e.g. login or home), we can show a default or nothing
  if (!activeGroup) return null;

  return (
    <aside className="sidebar w-72 h-screen sticky top-0 bg-surface border-l border-outline-variant flex flex-col shadow-sm">
      <div className="sidebar-brand p-8 flex items-center gap-3">
        <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-on-primary shadow-lg shadow-primary/20">
          <span className="material-symbols-outlined">diversity_3</span>
        </div>
        <span className="brand-name font-display-md text-headline-sm text-primary">منصة الخرج</span>
      </div>

      <div className="sidebar-scroll flex-1 px-4 overflow-y-auto space-y-8">
        <div className="sidebar-group">
          <h4 className="group-title px-4 mb-4 text-label-caps text-on-surface-variant opacity-60 uppercase tracking-widest text-[10px] font-bold">
            {activeGroup.title}
          </h4>
          <div className="group-links space-y-1">
            {activeGroup.links.map((link, idx) => (
              <NavLink
                key={idx}
                to={link.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-2xl transition-all duration-300 font-body-md ${isActive
                    ? 'bg-primary text-on-primary shadow-md shadow-primary/20'
                    : 'text-on-surface-variant hover:bg-primary-container/10 hover:text-primary'
                  }`
                }
              >
                <span className="material-symbols-outlined text-[22px]">{link.icon}</span>
                <span className="font-bold">{link.name}</span>
              </NavLink>
            ))}
          </div>
        </div>
      </div>

      <div className="sidebar-footer p-6 mt-auto border-t border-outline-variant/30">
        <div className="user-profile p-4 bg-surface-container-low rounded-2xl flex items-center gap-3 border border-outline-variant/10">
          <div className="w-10 h-10 rounded-full bg-secondary-fixed text-secondary flex items-center justify-center font-bold shadow-inner uppercase">
            {user?.fullName ? user.fullName.substring(0, 2) : 'US'}
          </div>
          <div className="user-info overflow-hidden">
            <p className="user-name font-bold text-on-surface truncate text-sm">{user?.fullName || 'المستخدم'}</p>
            <p className="user-role text-[10px] text-on-surface-variant opacity-70 uppercase tracking-tighter">
              {path.startsWith('/admin') ? 'مدير النظام' : path.startsWith('/user') ? 'متطوع' : 'مستفيد'}
            </p>
          </div>
          <button
            onClick={handleLogout}
            className="mr-auto text-on-surface-variant hover:text-error transition-colors"
          >
            <span className="material-symbols-outlined text-sm">logout</span>
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;


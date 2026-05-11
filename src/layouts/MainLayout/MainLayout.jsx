import React, { useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../../components/Sidebar/Sidebar';
import notificationService from '../../services/notification.service';

const MainLayout = () => {
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    notificationService.getMyNotifications()
      .then(data => {
        setNotifications(Array.isArray(data) ? data : []);
      })
      .catch(error => {
        console.error('Failed to fetch notifications', error);
      });
  }, []);

  return (
    <div className="app-container flex min-h-screen bg-surface-container-low">
      <Sidebar />
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Top Header */}
        <header className="h-20 border-b border-outline-variant/30 flex justify-end items-center px-8 bg-surface/80 backdrop-blur-xl z-10 shrink-0">
          <div className="relative">
            <button 
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative p-3 rounded-full hover:bg-surface-container-high text-on-surface-variant transition-colors shadow-sm bg-white"
            >
              <span className="material-symbols-outlined">notifications</span>
              {notifications.some(n => !n.isRead) && (
                <span className="absolute top-1 right-2 w-2.5 h-2.5 bg-error rounded-full animate-pulse border-2 border-white"></span>
              )}
            </button>
            {/* Notifications Dropdown */}
            {showNotifications && (
              <div className="absolute left-0 mt-3 w-80 bg-surface border border-outline-variant/30 rounded-2xl shadow-xl overflow-hidden z-50 animate-in fade-in slide-in-from-top-2">
                <div className="p-4 border-b border-outline-variant/30 font-bold text-on-surface bg-surface-container-lowest flex justify-between items-center">
                  <span>الإشعارات</span>
                  <span className="text-xs text-primary cursor-pointer hover:underline">تحديد الكل كمقروء</span>
                </div>
                <div className="max-h-80 overflow-y-auto">
                  {notifications.length > 0 ? (
                    notifications.map((n, i) => (
                      <div key={i} className={`p-4 border-b border-outline-variant/10 text-sm hover:bg-surface-container-low transition-colors cursor-pointer ${n.isRead ? 'opacity-70' : 'bg-primary/5 font-bold'}`}>
                        <div className="flex gap-3">
                          <span className={`material-symbols-outlined text-xl ${n.isRead ? 'text-on-surface-variant' : 'text-primary'}`}>
                            {n.icon || 'notifications'}
                          </span>
                          <div>
                            <p className="text-on-surface">{n.message || n.title}</p>
                            <span className="text-[10px] text-on-surface-variant mt-1 block">{n.date ? new Date(n.date).toLocaleDateString('ar-SA') : 'الآن'}</span>
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="p-8 text-center flex flex-col items-center gap-2 text-on-surface-variant">
                      <span className="material-symbols-outlined text-4xl opacity-50">notifications_paused</span>
                      <p className="text-sm">لا توجد إشعارات جديدة</p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </header>
        
        <main className="flex-1 p-8 lg:p-12 overflow-y-auto relative">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default MainLayout;


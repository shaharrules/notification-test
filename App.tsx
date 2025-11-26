import React, { useState, useEffect } from 'react';
import { Bell, BellOff, BellRing, ShieldAlert, CheckCircle2, XCircle } from 'lucide-react';

const App: React.FC = () => {
  const [isSupported, setIsSupported] = useState<boolean>(false);
  const [permission, setPermission] = useState<NotificationPermission>('default');
  const [lastCheck, setLastCheck] = useState<string>(new Date().toLocaleTimeString());

  useEffect(() => {
    // Check support on mount
    if ('Notification' in window) {
      setIsSupported(true);
      setPermission(Notification.permission);
    } else {
      setIsSupported(false);
    }
  }, []);

  const handleRequestPermission = async () => {
    if (!isSupported) return;

    try {
      const result = await Notification.requestPermission();
      setPermission(result);
      setLastCheck(new Date().toLocaleTimeString());

      if (result === 'granted') {
        new Notification("Permission Granted", {
          body: "You can now receive notifications from this app.",
          icon: "https://picsum.photos/100/100" // Placeholder icon
        });
      }
    } catch (error) {
      console.error("Failed to request permission:", error);
    }
  };

  const getStatusColor = () => {
    if (!isSupported) return 'text-red-500 bg-red-50 border-red-200';
    if (permission === 'granted') return 'text-green-600 bg-green-50 border-green-200';
    if (permission === 'denied') return 'text-red-500 bg-red-50 border-red-200';
    return 'text-amber-600 bg-amber-50 border-amber-200';
  };

  const getStatusIcon = () => {
    if (!isSupported) return <BellOff className="w-12 h-12 mb-4 text-red-400" />;
    if (permission === 'granted') return <BellRing className="w-12 h-12 mb-4 text-green-500" />;
    if (permission === 'denied') return <BellOff className="w-12 h-12 mb-4 text-red-400" />;
    return <Bell className="w-12 h-12 mb-4 text-amber-500" />;
  };

  const getStatusMessage = () => {
    if (!isSupported) return "Notifications Not Supported";
    if (permission === 'granted') return "Notifications Active";
    if (permission === 'denied') return "Notifications Blocked";
    return "Permission Required";
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-gradient-to-br from-slate-100 to-slate-200">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl overflow-hidden transition-all duration-300 hover:shadow-2xl">
        
        {/* Header Section */}
        <div className="p-8 text-center border-b border-gray-100">
          <div className="flex justify-center">
            {getStatusIcon()}
          </div>
          <h1 className="text-2xl font-bold text-gray-800 mb-2">
            {getStatusMessage()}
          </h1>
          <p className="text-gray-500 text-sm">
            {isSupported 
              ? "Manage your browser notification settings below." 
              : "Your browser does not support the Web Notifications API."}
          </p>
        </div>

        {/* Status Details */}
        <div className="p-6 space-y-4">
          <div className={`p-4 rounded-xl border flex items-center justify-between ${getStatusColor()}`}>
            <div className="flex items-center gap-3">
              {permission === 'granted' ? <CheckCircle2 size={20} /> : 
               permission === 'denied' ? <XCircle size={20} /> : 
               <ShieldAlert size={20} />}
              <span className="font-semibold capitalize">Status: {permission}</span>
            </div>
            <span className="text-xs opacity-75 font-mono">Last check: {lastCheck}</span>
          </div>

          <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
            <h3 className="text-blue-900 font-semibold text-sm mb-1">About this Check</h3>
            <p className="text-blue-700 text-xs leading-relaxed">
              An automatic check script ran in <code>index.html</code> on load. 
              Modern browsers often block automatic permission requests. Use the button below to request manually.
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="p-6 bg-gray-50 border-t border-gray-100">
          <button
            onClick={handleRequestPermission}
            disabled={!isSupported || permission === 'granted' || permission === 'denied'}
            className={`w-full py-3 px-4 rounded-xl font-bold text-sm transition-all duration-200 flex items-center justify-center gap-2
              ${!isSupported || permission === 'denied' 
                ? 'bg-gray-200 text-gray-400 cursor-not-allowed' 
                : permission === 'granted'
                ? 'bg-green-600 text-white shadow-lg shadow-green-200 hover:bg-green-700'
                : 'bg-blue-600 text-white shadow-lg shadow-blue-200 hover:bg-blue-700 hover:scale-[1.02] active:scale-[0.98]'
              }`}
          >
            {permission === 'granted' ? (
              <>
                <CheckCircle2 size={18} /> Permission Granted
              </>
            ) : permission === 'denied' ? (
              <>
                <XCircle size={18} /> Permission Denied
              </>
            ) : (
              <>
                <Bell size={18} /> Request Permission
              </>
            )}
          </button>
          
          {permission === 'denied' && (
            <p className="text-center text-xs text-red-500 mt-3">
              You must unblock notifications in your browser settings to enable them again.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default App;
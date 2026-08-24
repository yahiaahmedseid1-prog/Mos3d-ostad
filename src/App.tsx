import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { MobileBottomNav } from './components/MobileBottomNav';
import { MobileDrawer } from './components/MobileDrawer';
import { CookieConsentBanner } from './components/CookieConsentBanner';

// Screens
import { DashboardScreen } from './screens/DashboardScreen';
import { ClassesScreen } from './screens/ClassesScreen';
import { StudentsScreen } from './screens/StudentsScreen';
import { StudentDetailScreen } from './screens/StudentDetailScreen';
import { AttendanceScreen } from './screens/AttendanceScreen';
import { GradesScreen } from './screens/GradesScreen';
import { EvaluationsScreen } from './screens/EvaluationsScreen';
import { HonorsScreen } from './screens/HonorsScreen';
import { NeedsSupportScreen } from './screens/NeedsSupportScreen';
import { StatisticsScreen } from './screens/StatisticsScreen';
import { ReportsScreen } from './screens/ReportsScreen';
import { AcademicYearsScreen } from './screens/AcademicYearsScreen';
import { SettingsScreen } from './screens/SettingsScreen';
import { FlutterCodeScreen } from './screens/FlutterCodeScreen';
import { PrivacyPolicyScreen } from './screens/PrivacyPolicyScreen';
import { TermsScreen } from './screens/TermsScreen';
import { AboutScreen } from './screens/AboutScreen';
import { ContactScreen } from './screens/ContactScreen';
import { PedagogicalGuideScreen } from './screens/PedagogicalGuideScreen';

const MainLayout: React.FC = () => {
  const { activeScreen } = useApp();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const renderScreen = () => {
    switch (activeScreen) {
      case 'dashboard':
        return <DashboardScreen />;
      case 'classes':
        return <ClassesScreen />;
      case 'students':
        return <StudentsScreen />;
      case 'studentDetail':
        return <StudentDetailScreen />;
      case 'attendance':
        return <AttendanceScreen />;
      case 'grades':
        return <GradesScreen />;
      case 'evaluations':
        return <EvaluationsScreen />;
      case 'honors':
        return <HonorsScreen />;
      case 'needsSupport':
        return <NeedsSupportScreen />;
      case 'statistics':
        return <StatisticsScreen />;
      case 'reports':
        return <ReportsScreen />;
      case 'academicYears':
        return <AcademicYearsScreen />;
      case 'guide':
        return <PedagogicalGuideScreen />;
      case 'privacy':
        return <PrivacyPolicyScreen />;
      case 'terms':
        return <TermsScreen />;
      case 'about':
        return <AboutScreen />;
      case 'contact':
        return <ContactScreen />;
      case 'settings':
        return <SettingsScreen />;
      case 'flutterCode':
        return <FlutterCodeScreen />;
      default:
        return <DashboardScreen />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-100/70 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans transition-colors duration-200 flex flex-col">
      {/* Top Navbar */}
      <Navbar onToggleMobileMenu={() => setIsMobileMenuOpen(!isMobileMenuOpen)} />

      <div className="flex flex-1">
        {/* Desktop Sticky Sidebar */}
        <div className="hidden md:block">
          <Sidebar />
        </div>

        {/* Mobile Full Screen Drawer Menu */}
        <MobileDrawer
          isOpen={isMobileMenuOpen}
          onClose={() => setIsMobileMenuOpen(false)}
        />

        {/* Main Content Area */}
        <main className="flex-1 min-w-0 p-3.5 sm:p-6 lg:p-8 max-w-7xl mx-auto pb-24 md:pb-8 w-full">
          {renderScreen()}
        </main>
      </div>

      {/* Mobile-First Bottom Navigation Bar */}
      <MobileBottomNav onOpenMenu={() => setIsMobileMenuOpen(true)} />

      {/* Google AdSense GDPR / EU Cookie Consent Banner */}
      <CookieConsentBanner />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainLayout />
    </AppProvider>
  );
}


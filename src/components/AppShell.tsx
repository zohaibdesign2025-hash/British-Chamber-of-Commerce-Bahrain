import { ReactNode, useState } from 'react';
import {
  BadgeCheck,
  Building2,
  Calendar,
  ChevronLeft,
  Gift,
  Globe,
  Home,
  LayoutGrid,
  Mail,
  Menu,
  Minus,
  Newspaper,
  Phone,
  Plus,
  Shield,
  User,
  Users,
  X,
} from 'lucide-react';
import { DRAWER_MENU_ITEMS, DrawerMenuItem, NavRoute } from '../data/bccbData';
import { BccbLogo } from './BccbLogo';

interface AppShellProps {
  activeRoute: NavRoute;
  onNavigate: (route: NavRoute) => void;
  drawerOpen: boolean;
  onToggleDrawer: (open: boolean) => void;
  pageTitle?: string;
  pageSubtitle?: string;
  children: ReactNode;
}

const MOBILE_TABS: { route: NavRoute; label: string; icon: typeof Home }[] = [
  { route: NavRoute.Home, label: 'Home', icon: Home },
  { route: NavRoute.Events, label: 'Events', icon: Calendar },
  { route: NavRoute.Members, label: 'Directory', icon: Users },
  { route: NavRoute.Contact, label: 'Contact Us', icon: Phone },
  { route: NavRoute.More, label: 'More', icon: LayoutGrid },
];

function renderDrawerIcon(key: DrawerMenuItem['iconKey']) {
  const cls = 'w-4 h-4';
  switch (key) {
    case 'home':
      return <Home className={cls} />;
    case 'building':
      return <Building2 className={cls} />;
    case 'users':
      return <Users className={cls} />;
    case 'grid':
      return <LayoutGrid className={cls} />;
    case 'calendar':
      return <Calendar className={cls} />;
    case 'newspaper':
      return <Newspaper className={cls} />;
    case 'badge':
      return <BadgeCheck className={cls} />;
    case 'gift':
      return <Gift className={cls} />;
    case 'globe':
      return <Globe className={cls} />;
    case 'mail':
      return <Mail className={cls} />;
    case 'shield':
      return <Shield className={cls} />;
    case 'user':
      return <User className={cls} />;
  }
}

export function AppShell({
  activeRoute,
  onNavigate,
  drawerOpen,
  onToggleDrawer,
  pageTitle,
  pageSubtitle,
  children,
}: AppShellProps) {
  const isHome = activeRoute === NavRoute.Home;
  const aboutChildRoutes = [
    NavRoute.WhoWeAre,
    NavRoute.Team,
    NavRoute.Mission,
    NavRoute.Vision,
    NavRoute.Role,
    NavRoute.FoundingPartners,
  ];
  const [aboutMenuOpen, setAboutMenuOpen] = useState(
    aboutChildRoutes.includes(activeRoute) || activeRoute === NavRoute.About
  );

  const isTabActive = (tabRoute: NavRoute) => {
    if (tabRoute === NavRoute.More) {
      return [
        NavRoute.More,
        NavRoute.About,
        ...aboutChildRoutes,
        NavRoute.Insights,
        NavRoute.Membership,
        NavRoute.Affiliates,
        NavRoute.Benefits,
        NavRoute.Privacy,
        NavRoute.Profile,
      ].includes(activeRoute);
    }
    return activeRoute === tabRoute;
  };

  return (
    <div className="min-h-screen w-full bg-[#ECEFF3] flex justify-center">
      {/* Authentic Mobile App Viewport Frame */}
      <div className="w-full max-w-[430px] min-h-screen bg-white flex flex-col relative shadow-[0_0_40px_rgba(15,23,42,0.08)]">
        {/* Top Header matching BCCB screenshot */}
        <header className="sticky top-0 z-30 bg-white border-b border-slate-100/80 h-[68px] px-4 flex items-center justify-between gap-2 shrink-0">
          {isHome ? (
            <button
              type="button"
              onClick={() => onToggleDrawer(true)}
              aria-label="Open menu"
              className="w-[42px] h-[42px] rounded-full bg-bccb-pink border border-bccb-pink-border text-bccb-red inline-flex items-center justify-center active:scale-95 transition-transform shrink-0 focus-visible:outline-2 focus-visible:outline-bccb-red"
            >
              <Menu className="w-5 h-5" strokeWidth={2} />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onNavigate(NavRoute.Home)}
              aria-label="Back to Home"
              className="w-[42px] h-[42px] rounded-full bg-bccb-pink border border-bccb-pink-border text-bccb-red inline-flex items-center justify-center active:scale-95 transition-transform shrink-0 focus-visible:outline-2 focus-visible:outline-bccb-red"
            >
              <ChevronLeft className="w-5 h-5" strokeWidth={2.2} />
            </button>
          )}

          <div className="flex-1 flex flex-col items-center justify-center min-w-0">
            {isHome ? (
              <BccbLogo />
            ) : (
              <>
                <h1 className="text-[18px] font-bold text-bccb-ink tracking-tight leading-tight truncate max-w-full">
                  {pageTitle}
                </h1>
                {pageSubtitle && (
                  <p className="text-[11px] font-medium text-bccb-muted leading-tight mt-0.5">
                    {pageSubtitle}
                  </p>
                )}
              </>
            )}
          </div>

          <button
            type="button"
            onClick={() => onNavigate(NavRoute.Profile)}
            aria-label="Profile & Account"
            className="w-[42px] h-[42px] rounded-full bg-bccb-pink border border-bccb-pink-border text-bccb-red inline-flex items-center justify-center active:scale-95 transition-transform shrink-0 focus-visible:outline-2 focus-visible:outline-bccb-red"
          >
            <User className="w-5 h-5 fill-bccb-red" strokeWidth={1.75} />
          </button>
        </header>

        {/* Scrollable Mobile Content */}
        <main className="flex-1 pb-[88px] overflow-x-clip">
          {children}
        </main>

        {/* Fixed Bottom 5-Tab Navigation matching BCCB screenshot */}
        <nav
          aria-label="Bottom navigation"
          className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] z-30 bg-white border-t border-slate-200"
        >
          <div className="grid grid-cols-5 h-[66px]">
            {MOBILE_TABS.map((tab) => {
              const Icon = tab.icon;
              const active = isTabActive(tab.route);
              return (
                <button
                  key={tab.route}
                  type="button"
                  onClick={() => onNavigate(tab.route)}
                  aria-current={active ? 'page' : undefined}
                  className={`relative flex flex-col items-center justify-center transition-colors focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-bccb-red ${
                    active ? 'text-bccb-red' : 'text-[#555B66]'
                  }`}
                >
                  {active && (
                    <span className="absolute top-0 left-2 right-2 h-[2.5px] bg-bccb-red rounded-b-sm" />
                  )}
                  <Icon
                    className="w-[21px] h-[21px]"
                    strokeWidth={active ? 2.1 : 1.65}
                    aria-hidden="true"
                  />
                  <span
                    className={`text-[10.5px] leading-none mt-1.5 whitespace-nowrap ${
                      active ? 'font-bold' : 'font-medium'
                    }`}
                  >
                    {tab.label}
                  </span>
                </button>
              );
            })}
          </div>
        </nav>

        {/* Slide-out Complete Client IA Drawer */}
        {drawerOpen && (
          <div
            className="fixed inset-0 z-50 flex justify-center bg-slate-950/45"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            onClick={() => onToggleDrawer(false)}
          >
            <div className="w-full max-w-[430px] h-full flex">
              <aside
                className="w-[310px] max-w-[85%] bg-white h-full flex flex-col shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center justify-between px-4 h-[68px] border-b border-bccb-border shrink-0">
                  <BccbLogo />
                  <button
                    type="button"
                    onClick={() => onToggleDrawer(false)}
                    aria-label="Close menu"
                    className="w-10 h-10 rounded-full inline-flex items-center justify-center bg-bccb-pink text-bccb-red shrink-0"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex-1 overflow-y-auto px-3 py-3 space-y-1">
                  {DRAWER_MENU_ITEMS.map((item) => {
                    const hasChildren = Boolean(item.children?.length);
                    const isChildActive =
                      hasChildren &&
                      item.children!.some((child) => child.route === activeRoute);
                    const active = activeRoute === item.route || isChildActive;

                    if (hasChildren) {
                      return (
                        <div key={item.route} className="space-y-1">
                          <button
                            type="button"
                            onClick={() => setAboutMenuOpen((prev) => !prev)}
                            aria-expanded={aboutMenuOpen}
                            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-colors ${
                              active ? 'bg-bccb-pink/75' : 'hover:bg-slate-50'
                            }`}
                          >
                            <span
                              className={`w-9 h-9 rounded-full inline-flex items-center justify-center shrink-0 ${
                                active
                                  ? 'bg-bccb-red text-white'
                                  : 'bg-bccb-pink text-bccb-red'
                              }`}
                            >
                              {renderDrawerIcon(item.iconKey)}
                            </span>
                            <div className="min-w-0 flex-1">
                              <p className="text-[14px] font-semibold text-bccb-ink leading-snug">
                                {item.label}
                              </p>
                            </div>
                            <span className="w-[22px] h-[22px] rounded-full bg-bccb-red text-white inline-flex items-center justify-center shrink-0">
                              {aboutMenuOpen ? (
                                <Minus className="w-3.5 h-3.5" strokeWidth={2.8} aria-hidden="true" />
                              ) : (
                                <Plus className="w-3.5 h-3.5" strokeWidth={2.8} aria-hidden="true" />
                              )}
                            </span>
                          </button>

                          {aboutMenuOpen && (
                            <div className="ml-6 pl-4 border-l-2 border-bccb-pink-border space-y-1 py-1">
                              {item.children!.map((child) => {
                                const childSelected = activeRoute === child.route;
                                return (
                                  <button
                                    key={child.route}
                                    type="button"
                                    onClick={() => {
                                      onNavigate(child.route);
                                      onToggleDrawer(false);
                                    }}
                                    className={`w-full text-left px-3 py-2 rounded-lg text-[13px] transition-colors ${
                                      childSelected
                                        ? 'bg-bccb-pink text-bccb-red font-bold'
                                        : 'text-[#475569] font-medium hover:bg-slate-50 hover:text-bccb-ink'
                                    }`}
                                  >
                                    {child.label}
                                  </button>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      );
                    }

                    return (
                      <button
                        key={item.route}
                        type="button"
                        onClick={() => {
                          onNavigate(item.route);
                          onToggleDrawer(false);
                        }}
                        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-colors ${
                          active ? 'bg-bccb-pink/75' : 'hover:bg-slate-50'
                        }`}
                      >
                        <span
                          className={`w-9 h-9 rounded-full inline-flex items-center justify-center shrink-0 ${
                            active
                              ? 'bg-bccb-red text-white'
                              : 'bg-bccb-pink text-bccb-red'
                          }`}
                        >
                          {renderDrawerIcon(item.iconKey)}
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="text-[14px] font-semibold text-bccb-ink leading-snug">
                            {item.label}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="p-4 border-t border-bccb-border shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      onNavigate(NavRoute.Membership);
                      onToggleDrawer(false);
                    }}
                    className="w-full h-[46px] rounded-xl bg-bccb-red text-white text-sm font-semibold active:scale-[0.98] transition-transform"
                  >
                    Become a Member Today
                  </button>
                </div>
              </aside>
              <div className="flex-1" onClick={() => onToggleDrawer(false)} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

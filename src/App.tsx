/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { AboutView } from './components/AboutView';
import {
  FoundingPartnersView,
  MissionView,
  RoleView,
  VisionView,
  WhoWeAreView,
} from './components/AboutSubPages';
import { AffiliatesView } from './components/AffiliatesView';
import { AppShell } from './components/AppShell';
import { ContactView } from './components/ContactView';
import { EventDetailSheet } from './components/EventDetailSheet';
import { EventsView } from './components/EventsView';
import { HomeView } from './components/HomeView';
import { InsightsView } from './components/InsightsView';
import { MeetTheTeamView } from './components/MeetTheTeamView';
import { MembersView } from './components/MembersView';
import { MembershipView } from './components/MembershipView';
import { PartnersSheet } from './components/PartnersSection';
import { PrivacyView } from './components/PrivacyView';
import { SectionPreview } from './components/SectionPreview';
import { BCCBEvent, NavRoute, PHASE_PREVIEWS } from './data/bccbData';

export default function App() {
  const [activeRoute, setActiveRoute] = useState<NavRoute>(NavRoute.Home);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<BCCBEvent | null>(null);
  const [partnersSheetOpen, setPartnersSheetOpen] = useState(false);

  const handleNavigate = (route: NavRoute) => {
    setActiveRoute(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDrawerOpen(false);
        setSelectedEvent(null);
        setPartnersSheetOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const pageTitle =
    activeRoute === NavRoute.Home
      ? 'BCCB'
      : activeRoute === NavRoute.About
        ? 'About'
        : PHASE_PREVIEWS[activeRoute].title;

  const pageSubtitle = undefined;

  const renderPage = () => {
    switch (activeRoute) {
      case NavRoute.Home:
        return (
          <HomeView
            onNavigate={handleNavigate}
            onSelectEvent={setSelectedEvent}
            onOpenPartners={() => setPartnersSheetOpen(true)}
          />
        );
      case NavRoute.About:
        return (
          <AboutView
            onNavigate={handleNavigate}
            onOpenSponsors={() => setPartnersSheetOpen(true)}
          />
        );
      case NavRoute.WhoWeAre:
        return (
          <WhoWeAreView
            onOpenSponsors={() => setPartnersSheetOpen(true)}
          />
        );
      case NavRoute.Team:
        return (
          <MeetTheTeamView
            onOpenSponsors={() => setPartnersSheetOpen(true)}
          />
        );
      case NavRoute.Mission:
        return (
          <MissionView
            onOpenSponsors={() => setPartnersSheetOpen(true)}
          />
        );
      case NavRoute.Vision:
        return (
          <VisionView
            onOpenSponsors={() => setPartnersSheetOpen(true)}
          />
        );
      case NavRoute.Role:
        return (
          <RoleView
            onOpenSponsors={() => setPartnersSheetOpen(true)}
          />
        );
      case NavRoute.FoundingPartners:
        return (
          <FoundingPartnersView
            onOpenSponsors={() => setPartnersSheetOpen(true)}
          />
        );
      case NavRoute.Affiliates:
        return (
          <AffiliatesView
            onOpenSponsors={() => setPartnersSheetOpen(true)}
          />
        );
      case NavRoute.Members:
        return (
          <MembersView
            onOpenSponsors={() => setPartnersSheetOpen(true)}
          />
        );
      case NavRoute.Events:
        return (
          <EventsView
            onOpenSponsors={() => setPartnersSheetOpen(true)}
          />
        );
      case NavRoute.Insights:
        return (
          <InsightsView
            onNavigate={handleNavigate}
            onOpenSponsors={() => setPartnersSheetOpen(true)}
          />
        );
      case NavRoute.Membership:
        return (
          <MembershipView
            onOpenSponsors={() => setPartnersSheetOpen(true)}
          />
        );
      case NavRoute.Contact:
        return (
          <ContactView
            onOpenSponsors={() => setPartnersSheetOpen(true)}
          />
        );
      case NavRoute.Privacy:
        return (
          <PrivacyView
            onOpenSponsors={() => setPartnersSheetOpen(true)}
          />
        );
      default:
        return (
          <SectionPreview
            route={activeRoute}
            onNavigate={handleNavigate}
            onOpenSponsors={() => setPartnersSheetOpen(true)}
          />
        );
    }
  };

  return (
    <>
      <AppShell
        activeRoute={activeRoute}
        onNavigate={handleNavigate}
        drawerOpen={drawerOpen}
        onToggleDrawer={setDrawerOpen}
        pageTitle={pageTitle}
        pageSubtitle={pageSubtitle}
      >
        {renderPage()}
      </AppShell>

      <EventDetailSheet
        event={selectedEvent}
        onClose={() => setSelectedEvent(null)}
        onViewAllEvents={() => handleNavigate(NavRoute.Events)}
      />

      <PartnersSheet
        open={partnersSheetOpen}
        onClose={() => setPartnersSheetOpen(false)}
      />
    </>
  );
}

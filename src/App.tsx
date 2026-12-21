/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useEffect, useState} from 'react';
import {CallBriefDialog} from './components/CallBriefDialog';
import {EthosSection} from './components/EthosSection';
import {Footer} from './components/Footer';
import {Header} from './components/Header';
import {HeroSection} from './components/HeroSection';
import {OpenCallsSection} from './components/OpenCallsSection';
import {RosterSection} from './components/RosterSection';
import {SubmissionDesk} from './components/SubmissionDesk';
import type {OpenCall, TrackId} from './data/houseData';
import {
  loadSubmissions,
  prependSubmission,
  removeSubmissionById,
  saveSubmissions,
  type SubmissionKind,
  type SubmissionRecord,
} from './utils/submissions';

export default function App() {
  const [activeCall, setActiveCall] = useState<OpenCall | null>(null);
  const [deskTab, setDeskTab] = useState<SubmissionKind>('portfolio');
  const [selectedTrack, setSelectedTrack] = useState<TrackId>('director');
  const [focusRequestId, setFocusRequestId] = useState(0);
  const [savedSubmissions, setSavedSubmissions] = useState<SubmissionRecord[]>(() =>
    loadSubmissions(),
  );

  useEffect(() => {
    saveSubmissions(savedSubmissions);
  }, [savedSubmissions]);

  const scrollToDesk = (tab: SubmissionKind, track?: TrackId) => {
    setDeskTab(tab);
    if (track) {
      setSelectedTrack(track);
    }
    setFocusRequestId((n) => n + 1);

    const target = document.getElementById('submissions');
    if (target) {
      target.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  const handleApplyForCall = (call: OpenCall) => {
    setActiveCall(null);
    scrollToDesk('portfolio', call.defaultTrack);
  };

  const handleSaveSubmission = (record: SubmissionRecord) => {
    setSavedSubmissions((prev) => prependSubmission(prev, record));
  };

  const handleRemoveSubmission = (id: string) => {
    setSavedSubmissions((prev) => removeSubmissionById(prev, id));
  };

  return (
    <div className="relative min-h-screen bg-[#09090b] text-[#f2f0ea]">
      <div className="film-grain" aria-hidden="true" />

      <Header onSubmitClick={() => scrollToDesk('portfolio')} />

      <main>
        <HeroSection
          onSubmitPortfolio={() => scrollToDesk('portfolio', 'director')}
          onDirectMessage={() => scrollToDesk('message')}
        />
        <EthosSection />
        <OpenCallsSection onSelectCall={setActiveCall} />
        <RosterSection onOpenMessage={() => scrollToDesk('message')} />
        <SubmissionDesk
          activeTab={deskTab}
          onTabChange={setDeskTab}
          selectedTrack={selectedTrack}
          onTrackChange={setSelectedTrack}
          savedSubmissions={savedSubmissions}
          onSaveSubmission={handleSaveSubmission}
          onRemoveSubmission={handleRemoveSubmission}
          focusRequestId={focusRequestId}
        />
      </main>

      <Footer />

      <CallBriefDialog
        call={activeCall}
        onClose={() => setActiveCall(null)}
        onApply={handleApplyForCall}
      />
    </div>
  );
}

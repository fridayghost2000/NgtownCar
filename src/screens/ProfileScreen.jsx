import { useState } from 'react';
import { TopHeader } from '../components/Header';
import {
  ChevronRightIcon,
  LogOutIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  ShieldCheckIcon,
  UserIcon,
  XIcon,
} from '../components/Icons';
import { COMPANY_INFO } from '../data/ngtowncarData';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from '../components/ui/dialog';
import { Input } from '../components/ui/input';

const SAVED_LOCATIONS = [
  { label: 'Sea-Tac Airport (SEA)', address: '17801 International Blvd, SeaTac, WA' },
  { label: 'Downtown Seattle', address: 'Seattle, WA 98101' },
  { label: 'Bellevue Downtown', address: 'Bellevue, WA 98005' },
  { label: 'Lynnwood Office', address: 'Lynnwood, WA 98036' },
];

export default function ProfileScreen({
  profile,
  onUpdateProfile,
  onGoBookings,
  onSelectSavedLocation,
  onLogout,
  onOpenNotifications,
}) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(profile);
  const [infoModal, setInfoModal] = useState(null); // 'about' | 'privacy' | 'terms'

  const handleSave = (e) => {
    e.preventDefault();
    onUpdateProfile(draft);
    setEditing(false);
  };

  return (
    <div className="flex-1 overflow-y-auto no-scrollbar pb-24">
      <TopHeader
        onOpenNotifications={onOpenNotifications}
        onOpenProfile={() => {}}
      />

      <div className="px-5 pt-1">
        <h1 className="text-[28px] font-semibold leading-tight tracking-tight text-[#111111]">
          Profile
        </h1>
        <p className="mt-0.5 text-[13px] text-[#6E6E6E]">
          Account preferences &amp; NG Town Car support
        </p>
      </div>

      {/* Profile Card */}
      <Card className="mx-5 mt-4 rounded-[28px] border-0 p-4 shadow-[0_4px_20px_rgba(0,0,0,0.03)]">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#0D0D0D] text-white">
              <UserIcon className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-[16px] font-semibold text-[#111111]">
                {profile.name}
              </h2>
              <p className="text-[12px] text-[#6E6E6E]">{profile.email}</p>
              <p className="text-[11.5px] text-[#6E6E6E]">{profile.phone}</p>
            </div>
          </div>

          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={() => {
              setDraft(profile);
              setEditing((s) => !s);
            }}
            className="rounded-full bg-[#F5F3F0] px-3.5 py-1.5 text-[12px] font-semibold text-[#111111]"
          >
            {editing ? 'Cancel' : 'Edit'}
          </Button>
        </div>

        {editing && (
          <form onSubmit={handleSave} className="mt-4 space-y-2.5 border-t border-[#ECE9E3] pt-3.5">
            <Input
              value={draft.name}
              onChange={(e) => setDraft({ ...draft, name: e.target.value })}
              placeholder="Full Name"
              className="h-10 w-full rounded-2xl border-0 bg-[#F5F3F0] px-3.5 py-2.5 text-[12.5px] shadow-none focus-visible:ring-2"
            />
            <Input
              type="email"
              value={draft.email}
              onChange={(e) => setDraft({ ...draft, email: e.target.value })}
              placeholder="Email"
              className="h-10 w-full rounded-2xl border-0 bg-[#F5F3F0] px-3.5 py-2.5 text-[12.5px] shadow-none focus-visible:ring-2"
            />
            <Input
              type="tel"
              value={draft.phone}
              onChange={(e) => setDraft({ ...draft, phone: e.target.value })}
              placeholder="Phone"
              className="h-10 w-full rounded-2xl border-0 bg-[#F5F3F0] px-3.5 py-2.5 text-[12.5px] shadow-none focus-visible:ring-2"
            />
            <Button
              type="submit"
              className="h-10 w-full rounded-full bg-[#0D0D0D] text-[12.5px] font-semibold text-white"
            >
              Save Changes
            </Button>
          </form>
        )}
      </Card>

      {/* Saved Locations */}
      <Card as="section" className="mx-5 mt-4 rounded-[26px] border-0 p-4 shadow-[0_4px_18px_rgba(0,0,0,0.03)]">
        <p className="text-[12.5px] font-semibold text-[#111111]">Saved Locations</p>
        <div className="mt-2.5 space-y-2">
          {SAVED_LOCATIONS.map((loc) => (
            <Button
              key={loc.label}
              type="button"
              variant="ghost"
              onClick={() => onSelectSavedLocation(loc.label)}
              className="h-auto w-full justify-between whitespace-normal rounded-2xl bg-[#F5F3F0] px-3.5 py-2.5 text-left transition-colors hover:bg-[#ECE9E3]"
            >
              <div className="flex items-center gap-2.5">
                <MapPinIcon className="h-4 w-4 text-[#111111]" />
                <div>
                  <p className="text-[12.5px] font-semibold text-[#111111]">
                    {loc.label}
                  </p>
                  <p className="text-[11px] text-[#6E6E6E]">{loc.address}</p>
                </div>
              </div>
              <ChevronRightIcon className="h-4 w-4 text-[#6E6E6E]" />
            </Button>
          ))}
        </div>
      </Card>

      {/* Contact Support */}
      <Card as="section" className="mx-5 mt-4 space-y-2.5 rounded-[26px] border-0 p-4 shadow-[0_4px_18px_rgba(0,0,0,0.03)]">
        <p className="text-[12.5px] font-semibold text-[#111111]">
          Contact Support (24/7)
        </p>
        <a
          href={COMPANY_INFO.phoneHref}
          className="flex items-center gap-3 rounded-2xl bg-[#F5F3F0] px-3.5 py-2.5 text-[12.5px] font-medium text-[#111111]"
        >
          <PhoneIcon className="h-4 w-4" />
          <span>{COMPANY_INFO.phone}</span>
        </a>
        <a
          href={`mailto:${COMPANY_INFO.email}`}
          className="flex items-center gap-3 rounded-2xl bg-[#F5F3F0] px-3.5 py-2.5 text-[12.5px] font-medium text-[#111111]"
        >
          <MailIcon className="h-4 w-4" />
          <span>{COMPANY_INFO.email}</span>
        </a>
      </Card>

      {/* Menu Links */}
      <Card as="section" className="mx-5 mt-4 rounded-[26px] border-0 p-2 shadow-[0_4px_18px_rgba(0,0,0,0.03)]">
        {[
          { label: 'My Bookings', action: onGoBookings },
          { label: 'About NG Town Car', action: () => setInfoModal('about') },
          { label: 'Privacy Policy', action: () => setInfoModal('privacy') },
          { label: 'Terms & Conditions', action: () => setInfoModal('terms') },
        ].map((item) => (
          <Button
            key={item.label}
            type="button"
            variant="ghost"
            onClick={item.action}
            className="h-auto w-full justify-between rounded-2xl px-3.5 py-3 text-left text-[13px] font-medium text-[#111111] hover:bg-[#F5F3F0]"
          >
            <span>{item.label}</span>
            <ChevronRightIcon className="h-4 w-4 text-[#6E6E6E]" />
          </Button>
        ))}
      </Card>

      {/* Logout */}
      <div className="mx-5 mt-4">
        <Button
          type="button"
          variant="ghost"
          onClick={onLogout}
          className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-white text-[13px] font-semibold text-[#D92D20] shadow-[0_2px_12px_rgba(0,0,0,0.03)]"
        >
          <LogOutIcon className="h-4 w-4" />
          <span>Log Out</span>
        </Button>
      </div>

      {/* Info Modal */}
      <Dialog
        open={Boolean(infoModal)}
        onOpenChange={(open) => {
          if (!open) setInfoModal(null);
        }}
      >
        {infoModal && (
          <DialogContent className="top-auto bottom-3 left-1/2 w-[calc(100%-24px)] max-w-[358px] translate-x-[-50%] translate-y-0 rounded-[28px] border border-black/[0.06] p-5 shadow-2xl md:bottom-auto md:top-1/2 md:translate-y-[-50%]">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShieldCheckIcon className="h-4 w-4 text-[#111111]" />
                <DialogTitle className="text-[15px] font-semibold text-[#111111]">
                  {infoModal === 'about'
                    ? 'About NG Town Car'
                    : infoModal === 'privacy'
                    ? 'Privacy Policy'
                    : 'Terms & Conditions'}
                </DialogTitle>
              </div>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => setInfoModal(null)}
                className="h-8 w-8 rounded-full bg-[#F5F3F0] p-0"
              >
                <XIcon className="h-4 w-4" />
              </Button>
            </div>

            <div className="mt-3 text-[12.5px] leading-relaxed text-[#6E6E6E]">
              {infoModal === 'about' && (
                <p>
                  {COMPANY_INFO.name} ({COMPANY_INFO.altName}) has over 20 years of
                  experience providing 24/7 private chauffeur, Sea-Tac airport, luxury
                  SUV, and group van transportation across Seattle, Lynnwood, Bothell,
                  Sammamish, Bellevue, and Washington State. All chauffeurs pass police
                  checks and drug tests and are fully licensed and insured.
                </p>
              )}
              {infoModal === 'privacy' && (
                <p>
                  This mobile web prototype stores profile and booking entries locally
                  in your browser session only. No personal data is transmitted to
                  external servers or third parties.
                </p>
              )}
              {infoModal === 'terms' && (
                <p>
                  Published Sea-Tac flat rates apply up to 3 passengers (extra $20 for
                  5-pax SUV, $35 for 7-pax SUV, $90 for 11-pax Van). Rates exclude 20%
                  gratuity and include a $20 surcharge for pickups between 11:00 PM and
                  5:00 AM. No Meet &amp; Greet.
                </p>
              )}
            </div>

            <Button
              type="button"
              variant="default"
              onClick={() => setInfoModal(null)}
              className="mt-4 h-11 w-full rounded-full bg-[#0D0D0D] text-[13px] font-semibold text-white"
            >
              Done
            </Button>
          </DialogContent>
        )}
      </Dialog>
    </div>
  );
}

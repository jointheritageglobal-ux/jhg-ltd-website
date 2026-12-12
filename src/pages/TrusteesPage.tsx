import React, { useState } from 'react';
import { Eye, EyeOff, Plus, UserCheck } from 'lucide-react';
import { TrusteeItem } from '../types/jhg';

interface TrusteesPageProps {
  trustees: TrusteeItem[];
  isAdmin: boolean;
  onToggleTrustee: (trustee: TrusteeItem) => Promise<void>;
  onAddTrustee: (trustee: Omit<TrusteeItem, 'id'>) => Promise<void>;
}

export const TrusteesPage: React.FC<TrusteesPageProps> = ({
  trustees,
  isAdmin,
  onToggleTrustee,
  onAddTrustee,
}) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [fullName, setFullName] = useState('');
  const [roleTitle, setRoleTitle] = useState('');
  const [committee, setCommittee] = useState('');
  const [bio, setBio] = useState('');
  const [trackRecord, setTrackRecord] = useState('');
  const [portraitUrl, setPortraitUrl] = useState('');
  const [saving, setSaving] = useState(false);

  const displayedTrustees = isAdmin ? trustees : trustees.filter((t) => t.isVisible);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await onAddTrustee({
        fullName: fullName.trim(),
        roleTitle: roleTitle.trim(),
        committee: committee.trim() || 'Executive Governance Committee',
        bio: bio.trim(),
        trackRecord: trackRecord.trim(),
        portraitUrl: portraitUrl.trim().slice(0, 490),
        isVisible: true,
        displayOrder: trustees.length + 1,
      });
      setFullName('');
      setRoleTitle('');
      setCommittee('');
      setBio('');
      setTrackRecord('');
      setPortraitUrl('');
      setShowAddForm(false);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-10">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-[#3F7D20] mb-1">
            Corporate Governance &amp; Executive Leadership
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#142214] jhg-heading-hover">
            Board of Trustees &amp; Directors
          </h1>
          <p className="text-sm text-neutral-600 mt-2 max-w-2xl">
            Fiduciary oversight, industrial engineering, agronomy leadership, and treasury controls guiding Joint Heritage Global Ltd.
          </p>
        </div>

        {isAdmin && (
          <button
            onClick={() => setShowAddForm((prev) => !prev)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#2D3B1E] text-[#A3E635] hover:bg-[#3F7D20] hover:text-white text-xs font-bold transition-colors self-start"
          >
            <Plus className="w-4 h-4" />
            <span>{showAddForm ? 'Close Member Form' : 'Add Board Member'}</span>
          </button>
        )}
      </div>

      {/* Admin-only Add Trustee Form */}
      {isAdmin && showAddForm && (
        <form
          onSubmit={handleAdd}
          className="bg-white p-6 rounded-2xl border border-[#3F7D20]/40 space-y-4"
        >
          <h2 className="font-display text-lg font-bold text-[#142214]">
            Add New Board of Trustees Member (Admin Only)
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <input
              required
              minLength={2}
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Full Name & Title"
              className="px-3 py-2 text-sm border border-neutral-300 rounded-lg focus:outline-none focus:border-[#3F7D20]"
            />
            <input
              required
              minLength={2}
              value={roleTitle}
              onChange={(e) => setRoleTitle(e.target.value)}
              placeholder="Board Role (e.g. Trustee)"
              className="px-3 py-2 text-sm border border-neutral-300 rounded-lg focus:outline-none focus:border-[#3F7D20]"
            />
            <input
              value={committee}
              onChange={(e) => setCommittee(e.target.value)}
              placeholder="Committee Assignment"
              className="px-3 py-2 text-sm border border-neutral-300 rounded-lg focus:outline-none focus:border-[#3F7D20]"
            />
            <input
              value={portraitUrl}
              onChange={(e) => setPortraitUrl(e.target.value)}
              placeholder="Passport Photo URL (optional, e.g. /assets/chair.jpg)"
              className="px-3 py-2 text-sm border border-neutral-300 rounded-lg focus:outline-none focus:border-[#3F7D20]"
            />
            <input
              value={trackRecord}
              onChange={(e) => setTrackRecord(e.target.value)}
              placeholder="Industry Track Record"
              className="px-3 py-2 text-sm border border-neutral-300 rounded-lg sm:col-span-2 focus:outline-none focus:border-[#3F7D20]"
            />
          </div>
          <textarea
            required
            rows={2}
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            placeholder="Executive biography and governance scope..."
            className="w-full px-3 py-2 text-sm border border-neutral-300 rounded-lg focus:outline-none focus:border-[#3F7D20]"
          />
          <div className="flex justify-end">
            <button
              type="submit"
              disabled={saving}
              className="px-5 py-2 rounded-lg bg-[#3F7D20] hover:bg-[#2D3B1E] text-white text-xs font-bold transition-colors"
            >
              {saving ? 'Saving...' : 'Save Trustee Profile'}
            </button>
          </div>
        </form>
      )}

      {/* Trustees Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {displayedTrustees.map((member) => {
          const initials = member.fullName
            .split(' ')
            .filter(Boolean)
            .slice(0, 2)
            .map((w) => w[0])
            .join('');

          return (
            <div
              key={member.id}
              className={`bg-white rounded-2xl border p-6 flex flex-col sm:flex-row gap-5 ${
                member.isVisible ? 'border-[#2D3B1E]/15' : 'border-amber-300 bg-amber-50/40'
              }`}
            >
              {/* Passport Portrait Frame */}
              <div className="w-28 h-36 rounded-xl bg-[#EEF3E8] border border-[#2D3B1E]/15 overflow-hidden shrink-0 flex flex-col items-center justify-center">
                {member.portraitUrl ? (
                  <img
                    src={member.portraitUrl}
                    alt={member.fullName}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="text-center p-2">
                    <div className="w-12 h-12 rounded-full bg-[#2D3B1E] text-[#A3E635] font-display font-bold text-lg flex items-center justify-center mx-auto">
                      {initials}
                    </div>
                    <p className="text-[10px] text-neutral-500 mt-2">Passport Slot</p>
                  </div>
                )}
              </div>

              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-xs font-semibold text-[#3F7D20]">{member.roleTitle}</p>
                      <h2 className="font-display text-xl font-bold text-[#142214] jhg-heading-hover">
                        {member.fullName}
                      </h2>
                    </div>
                    {isAdmin && (
                      <button
                        onClick={() => onToggleTrustee(member)}
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded text-[11px] font-bold transition-colors shrink-0 ${
                          member.isVisible
                            ? 'bg-[#EEF3E8] text-[#2D3B1E] hover:bg-amber-200'
                            : 'bg-amber-200 text-[#1C2612] hover:bg-[#A3E635]'
                        }`}
                      >
                        {member.isVisible ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                        <span>{member.isVisible ? 'Open' : 'Closed'}</span>
                      </button>
                    )}
                  </div>
                  <p className="text-xs text-neutral-500 mt-1 flex items-center gap-1">
                    <UserCheck className="w-3.5 h-3.5 text-[#3F7D20]" />
                    <span>{member.committee}</span>
                  </p>
                  <p className="text-xs text-neutral-700 mt-3 leading-relaxed">{member.bio}</p>
                </div>

                {member.trackRecord && (
                  <p className="text-[11px] text-[#2D3B1E] mt-3 pt-2 border-t border-neutral-100">
                    <strong>Track Record:</strong> {member.trackRecord}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
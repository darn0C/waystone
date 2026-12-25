'use client';

import { useEffect, useState } from 'react';
import { decodeGuide, encodeGuide, normalizeNote, noteLimit, guideLinkPrefix, viewedGuideKey } from './creator-notes';
import { guideZones } from './guide-zones';

export function useCreatorGuide() {
  const [draftNotes, setDraftNotes] = useState(new Map());
  const [view, setView] = useState(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let active = true;
    let request = 0;

    function readDrafts() {
      try {
        const notes = new Map();
        for (const key of guideZones.keys()) {
          const text = normalizeNote(window.localStorage.getItem(key));
          if (text) notes.set(key, text);
        }
        setDraftNotes(notes);
      } catch {
        // Editing will report an error if storage is blocked.
      }
    }

    async function readLink() {
      const version = ++request;
      const { hash } = window.location;
      if (!hash.startsWith(guideLinkPrefix)) {
        setView(null);
        setReady(true);
        return;
      }

      setView({ hash, notes: null, loading: true });
      setReady(true);
      const notes = await decodeGuide(hash.slice(guideLinkPrefix.length), guideZones);
      if (!active || version !== request || window.location.hash !== hash) return;
      setView({ hash, notes });
      if (notes) {
        try {
          window.localStorage.setItem(viewedGuideKey, JSON.stringify([...notes]));
        } catch {
          // The guide can still be viewed from its URL.
        }
      }
    }

    readDrafts();
    readLink();
    window.addEventListener('storage', readDrafts);
    window.addEventListener('hashchange', readLink);
    return () => {
      active = false;
      window.removeEventListener('storage', readDrafts);
      window.removeEventListener('hashchange', readLink);
    };
  }, []);

  function saveNote(key, text) {
    try {
      if (text) window.localStorage.setItem(key, text);
      else window.localStorage.removeItem(key);

      setDraftNotes((previous) => {
        const notes = new Map(previous);
        if (text) notes.set(key, text);
        else notes.delete(key);
        return notes;
      });
      return true;
    } catch {
      return false;
    }
  }

  function exitGuide() {
    const url = new URL(window.location.href);
    url.hash = '';
    window.history.replaceState(window.history.state, '', url);
    setView(null);
  }

  return { draftNotes, view, ready, saveNote, exitGuide };
}

export function GuideActions({ ready, view, draftNotes, exitGuide }) {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [shareLink, setShareLink] = useState('');

  if (!ready) return null;

  if (view) {
    return (
      <div className="guide-tools">
        <span className="guide-mode" role="status">
          {view.loading ? 'Opening guide…' : view.notes ? 'Viewing shared guide' : 'This guide link is invalid.'}
        </span>
        <button className="guide-button" type="button" onClick={exitGuide}>Exit guide</button>
      </div>
    );
  }

  async function share() {
    setBusy(true);
    setShareLink('');
    setMessage('');
    try {
      const entries = [...draftNotes].map(([key, text]) => [...guideZones.get(key), text]);
      const payload = await encodeGuide(entries);
      if (!payload) {
        setMessage('This guide is too long to share as a link.');
        return;
      }

      const link = new URL('/poe2/act1/', window.location.origin);
      link.hash = guideLinkPrefix + payload;
      try {
        await navigator.clipboard.writeText(link.href);
        setMessage('Guide link copied.');
      } catch {
        setShareLink(link.href);
        setMessage('Select and copy the guide link.');
      }
    } catch {
      setMessage('Could not create the guide link.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="guide-tools">
      <button className="guide-button guide-primary" type="button" disabled={busy || !draftNotes.size} onClick={share}>
        {busy ? 'Creating link…' : 'Share guide'}
      </button>
      <span className="guide-feedback" role="status">{message}</span>
      {shareLink && (
        <input
          className="guide-share-link"
          aria-label="Guide share link"
          readOnly
          value={shareLink}
          onFocus={(event) => event.target.select()}
        />
      )}
    </div>
  );
}

export default function ZoneNote({ stop, note, editable, saveNote }) {
  const [draft, setDraft] = useState(null);
  const [error, setError] = useState('');
  const label = stop.visit ? stop.name + ' · ' + stop.visit : stop.name;
  const fieldId = stop.id + '-creator-note';

  function save(text) {
    if (!saveNote(text)) {
      setError('Could not save this note in your browser.');
      return;
    }
    setDraft(null);
    setError('');
  }

  if (!editable && !note) return null;

  return (
    <div className="zone-note">
      {editable && draft !== null ? (
        <form className="zone-note-editor" onSubmit={(event) => {
          event.preventDefault();
          const text = normalizeNote(draft);
          if (text) save(text);
        }}>
          <label htmlFor={fieldId}>Creator note for {label}</label>
          <textarea
            id={fieldId}
            rows={3}
            maxLength={noteLimit}
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            autoFocus
          />
          <div className="zone-note-actions">
            <button type="submit" className="guide-button guide-primary" disabled={!draft.trim()}>Save note</button>
            <button className="guide-button" type="button" onClick={() => { setDraft(null); setError(''); }}>Cancel</button>
            {note && <button className="guide-button note-remove" type="button" onClick={() => save(null)}>Remove note</button>}
          </div>
          {error && <p className="guide-feedback" role="alert">{error}</p>}
        </form>
      ) : (
        <>
          <div className="zone-note-header">
            {note && <h4>Creator note</h4>}
            {editable && (
              <button
                className="guide-button"
                type="button"
                onClick={() => setDraft(note ?? '')}
                aria-label={(note ? 'Edit' : 'Add') + ' note for ' + label}
              >
                {note ? 'Edit note' : '+ Add note'}
              </button>
            )}
          </div>
          {note && <p className="zone-note-text">{note}</p>}
        </>
      )}
    </div>
  );
}

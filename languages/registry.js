/* The languages Tara! teaches. Each one has a folder in languages/ (see README → "Adding a language").
   status: 'available' — offered in the app
           'soon'      — shown greyed out as "coming soon" (no folder needed yet)
           'hidden'    — being written: only opens with ?lang=<id> in the address, for testing */
(window.Tara = window.Tara || {}).languages = [
  { id: 'tl', name: 'Tagalog', native: 'Filipino', flag: '🇵🇭', status: 'available' },
  { id: 'sr', name: 'Serbian', native: 'Srpski', flag: '🇷🇸', status: 'available' },
  { id: 'sq', name: 'Albanian', native: 'Shqip', flag: '🇦🇱', status: 'available' }
];

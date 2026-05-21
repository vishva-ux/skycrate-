export const FOLDERS = [
  { id: 1, name: 'Photos',    icon: '🖼️', files: '1,842 files', shared: true,  size: '9.2 GB' },
  { id: 2, name: 'Documents', icon: '📁', files: '384 files',   shared: false, size: '2.1 GB' },
  { id: 3, name: 'Music',     icon: '🎵', files: '67 files',    shared: false, size: '4.4 GB' },
  { id: 4, name: 'Projects',  icon: '📂', files: '53 files',    shared: true,  size: '1.8 GB' },
  { id: 5, name: 'Downloads', icon: '⬇️', files: '12 files',    shared: false, size: '800 MB' },
  { id: 6, name: 'Backups',   icon: '💾', files: '8 files',     shared: false, size: '300 MB' },
]

export const FILES = [
  { id: 1, name: 'Project Brief Q3.docx',  icon: '📄', size: '320 KB', date: 'Today, 14:22',  type: 'doc' },
  { id: 2, name: 'Invoice_2026.pdf',        icon: '📋', size: '84 KB',  date: 'Yesterday',     type: 'pdf' },
  { id: 3, name: 'Meeting Recording.mp4',   icon: '🎬', size: '1.2 GB', date: '2 days ago',    type: 'video' },
  { id: 4, name: 'Design Assets.zip',       icon: '📦', size: '540 MB', date: 'May 15',        type: 'zip' },
  { id: 5, name: 'Budget_2026.xlsx',        icon: '📊', size: '112 KB', date: 'May 12',        type: 'sheet' },
  { id: 6, name: 'Team Photo.jpg',          icon: '🖼️', size: '4.1 MB', date: 'May 10',        type: 'image' },
  { id: 7, name: 'Presentation_Final.pptx', icon: '📑', size: '8.3 MB', date: 'May 8',         type: 'ppt' },
  { id: 8, name: 'README.md',               icon: '📝', size: '12 KB',  date: 'May 5',         type: 'text' },
]

export const ACTIVITY = [
  { id: 1, icon: '✏️', text: 'You edited',          bold: 'Project Brief Q3.docx', time: '2 min ago' },
  { id: 2, icon: '📤', text: 'Priya shared',        bold: 'Design Assets.zip with you', time: '1 hr ago' },
  { id: 3, icon: '🔗', text: 'You created a link for', bold: 'Invoice_2026.pdf',    time: 'Yesterday' },
  { id: 4, icon: '⬆️', text: 'You uploaded',        bold: 'Meeting Recording.mp4', time: '2 days ago' },
  { id: 5, icon: '⭐', text: 'You starred',          bold: 'Budget_2026.xlsx',      time: 'May 12' },
]

export const NAV_ITEMS = [
  { id: 'files',   icon: 'ti-files',    label: 'All Files',  badge: '247' },
  { id: 'recent',  icon: 'ti-clock',    label: 'Recent',     badge: null  },
  { id: 'shared',  icon: 'ti-share',    label: 'Shared',     badge: '12'  },
  { id: 'starred', icon: 'ti-star',     label: 'Starred',    badge: null  },
  { id: 'trash',   icon: 'ti-trash',    label: 'Trash',      badge: null  },
]

export const WORKSPACE_ITEMS = [
  { id: 'calendar', icon: 'ti-calendar', label: 'Calendar' },
  { id: 'talk',     icon: 'ti-messages', label: 'Talk'     },
  { id: 'notes',    icon: 'ti-notes',    label: 'Notes'    },
]

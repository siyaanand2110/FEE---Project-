const paths = {
  CalendarIcon: 'M8 2v4m8-4v4M4 5h16a1 1 0 0 1 1 1v14H3V6a1 1 0 0 1 1-1Zm-1 5h18M7 14h3m4 0h3',
  ChevronLeft: 'm15 18-6-6 6-6', ChevronRight: 'm9 18 6-6-6-6',
  ArrowLeft: 'M19 12H5m7 7-7-7 7-7', ArrowRight: 'M5 12h14m-7-7 7 7-7 7',
  CheckCircle: 'M22 11.1V12a10 10 0 1 1-5.9-9.1M22 4 12 14l-3-3',
  CheckCircle2: 'M22 11.1V12a10 10 0 1 1-5.9-9.1M22 4 12 14l-3-3',
  Circle: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z',
  Home: 'm3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z',
  Sun: 'M12 3v2m0 14v2M3 12h2m14 0h2m-15.4-6.4 1.4 1.4m10 10 1.4 1.4m0-12.8L17 7m-10 10-1.4 1.4M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',
  Moon: 'M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z',
  Folder: 'M3 5h7l2 2h9v12H3Z', AlertTriangle: 'm10.3 4.3-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.7-2.7l-8-14a2 2 0 0 0-3.4 0ZM12 9v4m0 4h.01',
  ListTodo: 'M9 6h12M9 12h12M9 18h12M3 6h.01M3 12h.01M3 18h.01',
  BookOpen: 'M12 7v14m0-14C10.5 5.7 8.8 5 6.8 5c-1.3 0-2.6.3-3.8 1v14c1.2-.7 2.5-1 3.8-1 2 0 3.7.7 5.2 2m0-14c1.5-1.3 3.2-2 5.2-2 1.3 0 2.6.3 3.8 1v14c-1.2-.7-2.5-1-3.8-1-2 0-3.7.7-5.2 2',
  ShieldCheck: 'M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Zm-4-11 3 3 5-5',
  LogIn: 'M10 17l5-5-5-5m5 5H3m9-9h7a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-7',
  Clock: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Zm0-16v6l4 2',
  Play: 'm7 4 14 8-14 8Z', Pause: 'M8 5h3v14H8zm5 0h3v14h-3z',
  RotateCcw: 'M3 12a9 9 0 1 0 3-6.7L3 8m0-5v5h5m4-1v5l4 2',
  X: 'M18 6 6 18M6 6l12 12', PlusCircle: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20ZM12 8v8m-4-4h8',
  Save: 'M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2ZM17 21v-8H7v8M7 3v5h8',
  AlertCircle: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Zm0-14v5m0 4h.01',
  Tag: 'm20.6 13.4-7.2 7.2a2 2 0 0 1-2.8 0l-8-8A2 2 0 0 1 2 11.2V4a2 2 0 0 1 2-2h7.2a2 2 0 0 1 1.4.6l8 8a2 2 0 0 1 0 2.8ZM7 7h.01',
  AlignLeft: 'M3 6h18M3 12h12M3 18h18', Lightbulb: 'M9 18h6m-5 4h4m-2-20a7 7 0 0 0-4 12.7c.6.4 1 1 1 1.8h6c0-.8.4-1.4 1-1.8A7 7 0 0 0 12 2Z',
  Check: 'm5 12 4 4L19 6', Edit3: 'M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z',
  Trash2: 'M3 6h18m-2 0-1 14H6L5 6m3 0V4h8v2m-6 4v7m4-7v7',
  Target: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Zm0-5a5 5 0 1 0 0-10 5 5 0 0 0 0 10Zm0-5h.01',
  Search: 'M11 19a8 8 0 1 1 0-16 8 8 0 0 1 0 16Zm6-2 5 5', SlidersHorizontal: 'M4 21v-7m0-4V3m8 18v-9m0-4V3m8 18v-5m0-4V3M2 14h4m4-6h4m4 6h4',
  Lock: 'M5 11h14v10H5Zm3 0V7a4 4 0 1 1 8 0v4m-4 4v2', Mail: 'M3 5h18v14H3Zm0 1 9 7 9-7',
  Eye: 'M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Zm10 3a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z',
  EyeOff: 'm3 3 18 18M10.6 10.6a2 2 0 0 0 2.8 2.8M9.9 5.2A11 11 0 0 1 12 5c6.4 0 10 7 10 7a16 16 0 0 1-3 3.8M6.2 6.2C3.5 8 2 12 2 12s3.6 7 10 7a10 10 0 0 0 4-.8',
};

function Icon({ name, className, ...props }) {
  return <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" {...props}><path d={paths[name]} /></svg>;
}

export const CalendarIcon = (props) => <Icon name="CalendarIcon" {...props} />;
export const Calendar = (props) => <Icon name="CalendarIcon" {...props} />;
export const CalendarDays = (props) => <Icon name="CalendarIcon" {...props} />;
export const ChevronLeft = (props) => <Icon name="ChevronLeft" {...props} />;
export const ChevronRight = (props) => <Icon name="ChevronRight" {...props} />;
export const ArrowLeft = (props) => <Icon name="ArrowLeft" {...props} />;
export const ArrowRight = (props) => <Icon name="ArrowRight" {...props} />;
export const CheckCircle = (props) => <Icon name="CheckCircle" {...props} />;
export const CheckCircle2 = (props) => <Icon name="CheckCircle2" {...props} />;
export const Circle = (props) => <Icon name="Circle" {...props} />;
export const Home = (props) => <Icon name="Home" {...props} />;
export const Sun = (props) => <Icon name="Sun" {...props} />;
export const Moon = (props) => <Icon name="Moon" {...props} />;
export const Folder = (props) => <Icon name="Folder" {...props} />;
export const AlertTriangle = (props) => <Icon name="AlertTriangle" {...props} />;
export const ListTodo = (props) => <Icon name="ListTodo" {...props} />;
export const BookOpen = (props) => <Icon name="BookOpen" {...props} />;
export const ShieldCheck = (props) => <Icon name="ShieldCheck" {...props} />;
export const LogIn = (props) => <Icon name="LogIn" {...props} />;
export const Clock = (props) => <Icon name="Clock" {...props} />;
export const Play = (props) => <Icon name="Play" {...props} />;
export const Pause = (props) => <Icon name="Pause" {...props} />;
export const RotateCcw = (props) => <Icon name="RotateCcw" {...props} />;
export const X = (props) => <Icon name="X" {...props} />;
export const PlusCircle = (props) => <Icon name="PlusCircle" {...props} />;
export const Save = (props) => <Icon name="Save" {...props} />;
export const AlertCircle = (props) => <Icon name="AlertCircle" {...props} />;
export const Tag = (props) => <Icon name="Tag" {...props} />;
export const AlignLeft = (props) => <Icon name="AlignLeft" {...props} />;
export const Lightbulb = (props) => <Icon name="Lightbulb" {...props} />;
export const Check = (props) => <Icon name="Check" {...props} />;
export const Edit3 = (props) => <Icon name="Edit3" {...props} />;
export const Trash2 = (props) => <Icon name="Trash2" {...props} />;
export const Target = (props) => <Icon name="Target" {...props} />;
export const Search = (props) => <Icon name="Search" {...props} />;
export const SlidersHorizontal = (props) => <Icon name="SlidersHorizontal" {...props} />;
export const Lock = (props) => <Icon name="Lock" {...props} />;
export const Mail = (props) => <Icon name="Mail" {...props} />;
export const Eye = (props) => <Icon name="Eye" {...props} />;
export const EyeOff = (props) => <Icon name="EyeOff" {...props} />;

import React from 'react';
import {
  Building2,
  Users,
  Calendar,
  BedDouble,
  FolderHeart,
  Stethoscope,
  CreditCard,
  Receipt,
  CalendarCheck,
  Sliders,
  HelpCircle,
  Settings,
  Search,
  Activity,
  AlertCircle,
  FileText,
  Clock,
  HeartPulse,
  Sparkles,
  Baby,
  Smile,
  Scissors,
  Pill,
  Siren,
  Microscope,
  UserCheck,
  Contact2,
  Truck,
  ShieldCheck,
  FlaskConical,
  Package,
  Scan,
  Network,
  LucideProps
} from 'lucide-react';

interface DynamicIconProps extends LucideProps {
  name: string;
}

export function DynamicIcon({ name, ...props }: DynamicIconProps) {
  switch (name) {
    case 'Building2':
      return <Building2 {...props} />;
    case 'Users':
      return <Users {...props} />;
    case 'Calendar':
      return <Calendar {...props} />;
    case 'BedDouble':
      return <BedDouble {...props} />;
    case 'FolderHeart':
      return <FolderHeart {...props} />;
    case 'Stethoscope':
      return <Stethoscope {...props} />;
    case 'CreditCard':
      return <CreditCard {...props} />;
    case 'Receipt':
      return <Receipt {...props} />;
    case 'CalendarCheck':
      return <CalendarCheck {...props} />;
    case 'Sliders':
      return <Sliders {...props} />;
    case 'HelpCircle':
      return <HelpCircle {...props} />;
    case 'Settings':
      return <Settings {...props} />;
    case 'Search':
      return <Search {...props} />;
    case 'Activity':
      return <Activity {...props} />;
    case 'AlertCircle':
      return <AlertCircle {...props} />;
    case 'FileText':
      return <FileText {...props} />;
    case 'Clock':
      return <Clock {...props} />;
    case 'HeartPulse':
      return <HeartPulse {...props} />;
    case 'Sparkles':
      return <Sparkles {...props} />;
    case 'Baby':
      return <Baby {...props} />;
    case 'Smile':
      return <Smile {...props} />;
    case 'Scissors':
      return <Scissors {...props} />;
    case 'Pill':
      return <Pill {...props} />;
    case 'Siren':
      return <Siren {...props} />;
    case 'Microscope':
      return <Microscope {...props} />;
    case 'UserCheck':
      return <UserCheck {...props} />;
    case 'Contact2':
      return <Contact2 {...props} />;
    case 'Truck':
      return <Truck {...props} />;
    case 'ShieldCheck':
      return <ShieldCheck {...props} />;
    case 'FlaskConical':
      return <FlaskConical {...props} />;
    case 'Package':
      return <Package {...props} />;
    case 'Scan':
      return <Scan {...props} />;
    case 'Network':
      return <Network {...props} />;
    default:
      return <Activity {...props} />;
  }
}

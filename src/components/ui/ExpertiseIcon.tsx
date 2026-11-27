import {
  Anchor,
  BarChart3,
  Building2,
  Compass,
  Droplets,
  GraduationCap,
  HardHat,
  Landmark,
  Leaf,
  MapPin,
  Plane,
  Route,
  SearchCheck,
  ShieldCheck,
  TrainFront,
  Warehouse,
} from 'lucide-react';
import type { ExpertiseItem } from '@/types';

const ICONS = {
  Route,
  Landmark,
  Plane,
  Anchor,
  TrainFront,
  Droplets,
  Leaf,
  BarChart3,
  Building2,
  MapPin,
  Warehouse,
  Compass,
  HardHat,
  ShieldCheck,
  SearchCheck,
  GraduationCap,
} as const;

export function ExpertiseIcon({
  name,
  className = 'h-6 w-6',
}: {
  name: ExpertiseItem['iconName'];
  className?: string;
}) {
  const Icon = ICONS[name] ?? Compass;
  return <Icon className={className} strokeWidth={1.65} aria-hidden="true" />;
}

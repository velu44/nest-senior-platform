import type { LucideIcon } from 'lucide-react';
import {
  Sun, HeartPulse, MessageCircle, Images, ShieldCheck, Users, GraduationCap,
  MapPin, LifeBuoy, FileText, BookOpen, Search, Sparkles, Clock, Lock,
  Coffee, Video, Footprints, Music, Smile, Moon, Utensils, KeyRound,
  Pill, Glasses, BookUser, Gem, Phone, Calculator, Type, HelpCircle,
  LayoutGrid, Palette, Settings, ShoppingBag, Wallet,
  Bot, TrendingUp, Lightbulb, Star, Wind, Droplets, Brain, HandHeart,
  PenTool, Mic, ChevronRight, ChevronLeft, Send, AlertTriangle,
  CheckCircle2, Calendar, Heart, Flower2, Quote, Zap, Eye,
  Minus, Square,
} from 'lucide-react';

const ICONS: Record<string, LucideIcon> = {
  Sun, HeartPulse, MessageCircle, Images, ShieldCheck, Users, GraduationCap,
  MapPin, LifeBuoy, FileText, BookOpen, Search, Sparkles, Clock, Lock,
  Coffee, Video, Footprints, Music, Smile, Moon, Utensils, KeyRound,
  Pill, Glasses, BookUser, Gem, Phone, Calculator, Type, HelpCircle,
  LayoutGrid, Palette, Settings, ShoppingBag, Wallet,
  Bot, TrendingUp, Lightbulb, Star, Wind, Droplets, Brain, HandHeart,
  PenTool, Mic, ChevronRight, ChevronLeft, Send, AlertTriangle,
  CheckCircle2, Calendar, Heart, Flower2, Quote, Zap, Eye,
  Minus, Square,
};

interface IconProps {
  name: string;
  size?: number;
  className?: string;
  strokeWidth?: number;
}

export function Icon({ name, size = 24, className = '', strokeWidth = 2 }: IconProps) {
  const Cmp = ICONS[name] ?? Sun;
  return <Cmp size={size} className={className} strokeWidth={strokeWidth} />;
}

import React from 'react';
import { Mail, Linkedin, Github, BookOpen, MapPin, FileText, Award, GraduationCap, Briefcase, Cpu, Layers } from 'lucide-react';

export const IconMap: Record<string, React.FC<{ className?: string }>> = {
  'mail': Mail,
  'linkedin': Linkedin,
  'github': Github,
  'book-open': BookOpen,
  'map-pin': MapPin,
  'file-text': FileText,
  'award': Award,
  'graduation-cap': GraduationCap,
  'briefcase': Briefcase,
  'cpu': Cpu,
  'layers': Layers
};

interface IconProps {
  name: string;
  className?: string;
}

export const Icon: React.FC<IconProps> = ({ name, className }) => {
  const IconComponent = IconMap[name] || FileText;
  return <IconComponent className={className} />;
};
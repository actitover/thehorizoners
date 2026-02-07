// Specialization data with descriptions and icons

import { Specialization } from '@/types';

export interface SpecializationInfo {
  name: Specialization;
  description: string;
  icon: string;
}

export const SPECIALIZATION_INFO: SpecializationInfo[] = [
  {
    name: 'Engineering',
    description: 'Mechanical, Civil, Electrical, Chemical, and other engineering fields',
    icon: 'EngineeringIcon',
  },
  {
    name: 'Medicine',
    description: 'Medical practice, nursing, pharmacy, and healthcare careers',
    icon: 'LocalHospitalIcon',
  },
  {
    name: 'Business',
    description: 'Management, entrepreneurship, marketing, and business administration',
    icon: 'BusinessCenterIcon',
  },
  {
    name: 'Law',
    description: 'Legal practice, corporate law, human rights, and legal advocacy',
    icon: 'GavelIcon',
  },
  {
    name: 'Arts',
    description: 'Fine arts, music, theater, creative writing, and design',
    icon: 'PaletteIcon',
  },
  {
    name: 'Education',
    description: 'Teaching, academic research, curriculum development, and training',
    icon: 'SchoolIcon',
  },
  {
    name: 'IT',
    description: 'Software development, cybersecurity, data science, and tech innovation',
    icon: 'ComputerIcon',
  },
  {
    name: 'Finance',
    description: 'Banking, investment, accounting, and financial planning',
    icon: 'AccountBalanceIcon',
  },
  {
    name: 'Architecture',
    description: 'Building design, urban planning, interior design, and construction',
    icon: 'ArchitectureIcon',
  },
  {
    name: 'Agriculture',
    description: 'Farming, agribusiness, food science, and sustainable agriculture',
    icon: 'AgricultureIcon',
  },
];

export const getSpecializationInfo = (name: Specialization): SpecializationInfo | undefined => {
  return SPECIALIZATION_INFO.find((s) => s.name === name);
};

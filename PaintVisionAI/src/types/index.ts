export type RoomType = 'Hall' | 'Bedroom' | 'Kitchen' | 'Bathroom' | 'Dining Room' | 'Other';

export interface RoomDimensions {
  length: number;
  width: number;
  height: number;
  floorArea: number;
  wallArea: number;
}

export interface PaintRequirement {
  paintableArea: number;
  requiredLitres: number;
  recommendedLitres: number;
  coats: number;
}

export type RoomSize = 'Small' | 'Medium' | 'Large';
export type NaturalLighting = 'Low' | 'Medium' | 'High';
export type PreferredMood = 'Calm' | 'Modern' | 'Luxury' | 'Minimal' | 'Energetic' | 'Cozy';

export interface ColourRecommendation {
  name: string;
  hex: string;
  reason: string;
  isBestMatch?: boolean;
}

export interface AnalysisResult {
  roomType: RoomType;
  dimensions: RoomDimensions;
  paintRequirement: PaintRequirement;
  colours: ColourRecommendation[];
}

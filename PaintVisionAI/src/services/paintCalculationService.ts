import type { PaintRequirement } from '../types';

interface CalcOptions {
  wallArea: number;
  doors: number;
  windows: number;
  coats: number;
  coveragePerLitre: number; // usually 10-12
}

/**
 * Calculates the required paint based on estimated wall area.
 */
export const calculatePaintRequirements = (options: CalcOptions): PaintRequirement => {
  // Standard sizes (approximate)
  const DOOR_AREA = 1.6; // m^2 (e.g. 0.8m x 2.0m)
  const WINDOW_AREA = 1.2; // m^2 (e.g. 1.0m x 1.2m)
  
  const totalDeductions = (options.doors * DOOR_AREA) + (options.windows * WINDOW_AREA);
  const paintableArea = Math.max(0, options.wallArea - totalDeductions);
  
  const totalAreaToCover = paintableArea * options.coats;
  const requiredLitres = totalAreaToCover / options.coveragePerLitre;
  
  // Recommend an extra ~10% for wastage and absorption, rounded to nearest 0.5 litre
  const recommendedLitres = Math.ceil((requiredLitres * 1.1) * 2) / 2;

  return {
    paintableArea: parseFloat(paintableArea.toFixed(2)),
    requiredLitres: parseFloat(requiredLitres.toFixed(2)),
    recommendedLitres,
    coats: options.coats
  };
};

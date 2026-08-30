import type { RoomType, RoomDimensions } from '../types';

/**
 * MOCK AI SERVICE
 * Simulates computer vision dimension estimation.
 * In a real application, this would send the image to a backend CV model.
 */
export const estimateDimensions = async (
  _imageFile: File,
  roomType: RoomType,
  referenceMeasurement?: { object: string; sizeCm: number }
): Promise<RoomDimensions> => {
  // Simulate network delay for AI processing
  await new Promise((resolve) => setTimeout(resolve, 2000));

  // Generate mock realistic dimensions based on room type
  let length = 4.0;
  let width = 3.5;
  let height = 2.8;

  switch (roomType) {
    case 'Hall':
      length = 6.5; width = 5.0; break;
    case 'Bedroom':
      length = 4.2; width = 3.8; break;
    case 'Kitchen':
      length = 4.0; width = 3.0; break;
    case 'Bathroom':
      length = 2.5; width = 2.0; break;
    case 'Dining Room':
      length = 4.5; width = 3.5; break;
  }

  // Add slight randomization for realism
  length = parseFloat((length + (Math.random() * 0.5 - 0.25)).toFixed(2));
  width = parseFloat((width + (Math.random() * 0.5 - 0.25)).toFixed(2));
  height = parseFloat((height + (Math.random() * 0.2 - 0.1)).toFixed(2));

  // If a reference measurement is provided, pretend we use it for higher accuracy
  if (referenceMeasurement) {
    // We would scale based on the reference, but for mock we just slightly tweak it
    length = parseFloat((length * 1.02).toFixed(2)); 
  }

  const floorArea = parseFloat((length * width).toFixed(2));
  const wallArea = parseFloat((2 * (length + width) * height).toFixed(2));

  return {
    length,
    width,
    height,
    floorArea,
    wallArea
  };
};

import type { RoomType, RoomSize, NaturalLighting, PreferredMood, ColourRecommendation } from '../types';

const colourDatabase: Record<PreferredMood, ColourRecommendation[]> = {
  Calm: [
    { name: 'Soft Blue', hex: '#A8C3D8', reason: 'A soothing tone that promotes relaxation and tranquility, perfect for a peaceful environment.' },
    { name: 'Sage Green', hex: '#9CA68F', reason: 'Brings the calmness of nature indoors, helping to reduce stress.' },
    { name: 'Lavender Mist', hex: '#DCD4E2', reason: 'A gentle, muted purple that feels airy and restful.' },
    { name: 'Warm Beige', hex: '#E5D9C5', reason: 'Provides a cozy and grounding backdrop without overwhelming the space.' }
  ],
  Modern: [
    { name: 'Charcoal Grey', hex: '#374151', reason: 'A strong, neutral foundation that highlights modern furniture and architecture.' },
    { name: 'Crisp White', hex: '#F9FAFB', reason: 'Maximizes light and creates a clean, expansive, contemporary look.' },
    { name: 'Steel Blue', hex: '#4B5563', reason: 'A sophisticated, muted blue-grey that adds subtle depth.' },
    { name: 'Matte Black', hex: '#111827', reason: 'A bold, dramatic choice for accent walls in modern spaces.' }
  ],
  Luxury: [
    { name: 'Deep Navy', hex: '#1E3A8A', reason: 'Exudes elegance and pairs beautifully with metallic accents and warm woods.' },
    { name: 'Emerald Green', hex: '#065F46', reason: 'Rich and opulent, giving the room a highly premium feel.' },
    { name: 'Rich Terracotta', hex: '#9A3412', reason: 'A warm, grounded, yet luxurious color for an inviting ambiance.' },
    { name: 'Taupe', hex: '#8B8276', reason: 'A highly sophisticated neutral that feels incredibly high-end.' }
  ],
  Minimal: [
    { name: 'Off White', hex: '#F3F4F6', reason: 'Soft and unassuming, allowing space and light to be the focus.' },
    { name: 'Ash Grey', hex: '#9CA3AF', reason: 'A balanced mid-tone grey for a clean, distraction-free environment.' },
    { name: 'Sand', hex: '#E5E7EB', reason: 'A barely-there warm tone that prevents minimalism from feeling stark.' },
    { name: 'Muted Clay', hex: '#D1D5DB', reason: 'A soft, earthy neutral perfect for a restrained aesthetic.' }
  ],
  Energetic: [
    { name: 'Vibrant Yellow', hex: '#FBBF24', reason: 'Instantly uplifts the mood and makes the space feel sunny and lively.' },
    { name: 'Coral Pink', hex: '#FB7185', reason: 'A dynamic, playful hue that stimulates creativity and conversation.' },
    { name: 'Electric Blue', hex: '#3B82F6', reason: 'A bold, invigorating color that adds a sharp modern edge.' },
    { name: 'Tangerine', hex: '#F97316', reason: 'Warm, intense, and highly engaging for active spaces.' }
  ],
  Cozy: [
    { name: 'Warm Mocha', hex: '#78350F', reason: 'A deep, comforting brown that wraps the room in warmth.' },
    { name: 'Olive Green', hex: '#4D7C0F', reason: 'Earthy and reassuring, ideal for snuggling down.' },
    { name: 'Soft Peach', hex: '#FFEDD5', reason: 'A gentle, warm glow that makes any room feel instantly welcoming.' },
    { name: 'Dusty Rose', hex: '#BE123C', reason: 'Romantic and inviting without being overly bright.' }
  ]
};

export const getColourRecommendations = async (
  roomType: RoomType,
  _roomSize: RoomSize,
  lighting: NaturalLighting,
  mood: PreferredMood
): Promise<ColourRecommendation[]> => {
  // Simulate AI delay
  await new Promise(resolve => setTimeout(resolve, 1500));

  let recommendations = [...colourDatabase[mood]];

  // Simple "AI" heuristic: if lighting is low, make the lightest color the best match
  if (lighting === 'Low') {
    // Sort logic mockup: we just pick the first or a specific one based on logic
    // For simplicity, we just mark the first one as best match
    recommendations[0].isBestMatch = true;
    recommendations[0].reason += ` Because your room has low natural lighting, this lighter shade helps brighten the space.`;
  } else if (lighting === 'High' && mood === 'Luxury') {
    recommendations[1].isBestMatch = true;
    recommendations[1].reason += ` High natural light beautifully highlights the rich undertones of this dark color without making the room feel small.`;
  } else {
    // Default best match
    recommendations[0].isBestMatch = true;
    recommendations[0].reason += ` This is the ideal ${mood.toLowerCase()} tone for a ${roomType}.`;
  }

  return recommendations;
};

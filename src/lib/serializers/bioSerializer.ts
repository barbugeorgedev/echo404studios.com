import type { PortableTextBlock } from '@portabletext/types';

/**
 * Serializes bio field from GraphQL response
 * Handles both string and Portable Text block formats
 * Also handles partial/corrupted data from GraphQL serialization errors
 */
export const serializeBio = (bio: unknown): string | PortableTextBlock[] | undefined => {
  if (!bio) return undefined;
  
  // If it's already a string, return it
  if (typeof bio === 'string') return bio;
  
  // If it's an array, check if it's Portable Text blocks
  if (Array.isArray(bio)) {
    if (bio.length === 0) return undefined;
    
    // Check if first element has Portable Text block structure
    const firstItem = bio[0];
    if (typeof firstItem === 'object' && firstItem !== null) {
      // Check for Portable Text block indicators
      if ('_type' in firstItem || '_key' in firstItem || 'children' in firstItem) {
        // Normalize each block to ensure proper structure
        const normalizedBlocks = bio
          .map((block: unknown) => {
            if (typeof block !== 'object' || block === null) return null;
            
            const blockObj = block as Record<string, unknown>;
            
            return {
              _type: blockObj._type || 'block',
              _key: blockObj._key || `block-${Math.random().toString(36).substr(2, 9)}`,
              style: blockObj.style || 'normal',
              children: Array.isArray(blockObj.children) 
                ? blockObj.children.map((child: unknown) => {
                    if (typeof child !== 'object' || child === null) return null;
                    const childObj = child as Record<string, unknown>;
                    return {
                      _type: childObj._type || 'span',
                      text: childObj.text || '',
                      marks: Array.isArray(childObj.marks) ? childObj.marks : [],
                    };
                  })
                : [],
              markDefs: Array.isArray(blockObj.markDefs) ? blockObj.markDefs : [],
            };
          })
          .filter((block) => block !== null) as PortableTextBlock[];
        
        return normalizedBlocks.length > 0 ? normalizedBlocks : undefined;
      }
    }
  }
  
  // If it's an object (single block), wrap it in an array
  if (typeof bio === 'object' && bio !== null) {
    const bioObj = bio as Record<string, unknown>;
    if ('_type' in bioObj || '_key' in bioObj || 'children' in bioObj) {
      return serializeBio([bio]);
    }
  }
  
  return undefined;
};

/**
 * Extracts plain text from bio for SEO/display purposes
 */
export const extractBioText = (bio: string | PortableTextBlock[] | undefined): string => {
  if (!bio) return '';
  if (typeof bio === 'string') return bio;
  
  return bio
    .map((block) => {
      if (block._type === 'block' && Array.isArray(block.children)) {
        return block.children
          .map((child) => {
            if ('text' in child && typeof child.text === 'string') {
              return child.text;
            }
            return '';
          })
          .join('');
      }
      return '';
    })
    .join(' ')
    .trim();
};


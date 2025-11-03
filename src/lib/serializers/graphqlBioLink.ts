import { ApolloLink } from '@apollo/client';
import { serializeBio } from './bioSerializer';

/**
 * Apollo Link to serialize bio fields from GraphQL responses
 * Handles Portable Text blocks that GraphQL can't serialize properly
 */
export const bioSerializationLink = new ApolloLink((operation, forward) => {
  return forward(operation).map((response) => {
    if (response.data) {
      // Recursively transform bio fields in the response
      response.data = transformBioFields(response.data) as typeof response.data;
    }
    return response;
  });
});

/**
 * Recursively transforms bio fields in GraphQL response data
 */
const transformBioFields = (data: unknown): unknown => {
  if (!data || typeof data !== 'object') {
    return data;
  }

  if (Array.isArray(data)) {
    return data.map((item) => transformBioFields(item));
  }

  const obj = data as Record<string, unknown>;
  const transformed: Record<string, unknown> = {};

  for (const [key, value] of Object.entries(obj)) {
    if (key === 'bioRaw') {
      // Serialize bioRaw field and map it to bio for compatibility
      transformed['bio'] = serializeBio(value);
    } else if (key === 'bio') {
      // Also handle direct bio field for backward compatibility
      transformed[key] = serializeBio(value);
    } else if (key === 'allPersona' || key === 'persona') {
      // Handle persona objects/arrays
      if (Array.isArray(value)) {
        transformed[key] = value.map((persona) => {
          const personaObj = persona as Record<string, unknown>;
          return {
            ...personaObj,
            bio: serializeBio(personaObj.bioRaw || personaObj.bio),
          };
        });
      } else if (value && typeof value === 'object') {
        const personaObj = value as Record<string, unknown>;
        transformed[key] = {
          ...personaObj,
          bio: serializeBio(personaObj.bioRaw || personaObj.bio),
        };
      } else {
        transformed[key] = transformBioFields(value);
      }
    } else if (value && typeof value === 'object') {
      // Recursively transform nested objects
      transformed[key] = transformBioFields(value);
    } else {
      transformed[key] = value;
    }
  }

  return transformed;
};


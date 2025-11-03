import { NextResponse } from 'next/server';
import { apolloClient } from '@/lib/apollo';
import { gql } from 'graphql-tag';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { query, variables } = body;

    if (!query) {
      return NextResponse.json(
        { error: 'Query is required' },
        { status: 400 }
      );
    }

    const { data, errors } = await apolloClient.query({
      query: gql`${query}`,
      variables: variables || {},
      fetchPolicy: 'no-cache',
    });

    if (errors) {
      console.error('GraphQL errors:', errors);
      return NextResponse.json(
        { errors },
        { status: 400 }
      );
    }

    return NextResponse.json({ data });
  } catch (error) {
    console.error('GraphQL API error:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : String(error) },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json(
    { message: 'GraphQL endpoint - use POST for queries' },
    { status: 200 }
  );
} 
import {
  MOCK_USERS,
  MOCK_ANALYSIS_REQUESTS,
  MOCK_NICHE_REPORTS,
  STATS,
} from '@/lib/data';

const GET_POST_HEADERS = {
  'Access-Control-Allow-Origin': '*',
};

const OPTIONS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, PATCH, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

export async function GET(): Promise<Response> {
  return Response.json(
    {
      ok: true,
      data: {
        users: MOCK_USERS,
        analysisRequests: MOCK_ANALYSIS_REQUESTS,
        nicheReports: MOCK_NICHE_REPORTS,
        stats: STATS,
      },
      total: {
        users: MOCK_USERS.length,
        analysisRequests: MOCK_ANALYSIS_REQUESTS.length,
        nicheReports: MOCK_NICHE_REPORTS.length,
      },
    },
    { headers: GET_POST_HEADERS }
  );
}

export async function POST(request: Request): Promise<Response> {
  const body = await request.json();
  return Response.json(
    {
      ok: true,
      message: 'Demo mode — data not persisted',
      received: body,
    },
    { headers: GET_POST_HEADERS }
  );
}

export async function OPTIONS(): Promise<Response> {
  return new Response(null, { status: 200, headers: OPTIONS_HEADERS });
}
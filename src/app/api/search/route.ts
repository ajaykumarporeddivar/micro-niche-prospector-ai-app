import {
  MOCK_USERS,
  MOCK_ANALYSIS_REQUESTS,
  MOCK_NICHE_REPORTS,
  IUser,
  IAnalysisRequest,
  INicheReport,
} from '@/lib/data';

const GET_HEADERS = {
  'Access-Control-Allow-Origin': '*',
};

const MAX_SEARCH_RESULTS = 20;
const DEFAULT_EMPTY_QUERY_RESULTS = 5;

export async function GET(request: Request): Promise<Response> {
  const url = new URL(request.url);
  const q = url.searchParams.get('q')?.toLowerCase() || '';
  const type = url.searchParams.get('type')?.toLowerCase(); // e.g., 'users', 'analysisrequests', 'nichereports'

  let allResults: (IUser | IAnalysisRequest | INicheReport)[] = [];

  if (q === '') {
    // If no query, return a default set of items (e.g., recent analysis requests)
    allResults = MOCK_ANALYSIS_REQUESTS.slice(0, DEFAULT_EMPTY_QUERY_RESULTS);
  } else {
    // Search users
    if (!type || type === 'users') {
      const userMatches = MOCK_USERS.filter((user) =>
        user.email.toLowerCase().includes(q)
      );
      allResults.push(...userMatches);
    }

    // Search analysis requests
    if (!type || type === 'analysisrequests') {
      const analysisMatches = MOCK_ANALYSIS_REQUESTS.filter((req) =>
        (req.rawInput && req.rawInput.toLowerCase().includes(q)) ||
        (req.targetAudience && req.targetAudience.toLowerCase().includes(q)) ||
        (req.initialKeywords && req.initialKeywords.toLowerCase().includes(q))
      );
      allResults.push(...analysisMatches);
    }

    // Search niche reports
    if (!type || type === 'nichereports') {
      const reportMatches = MOCK_NICHE_REPORTS.filter((report) =>
        report.nicheTitle.toLowerCase().includes(q) ||
        report.targetAudienceRefined.toLowerCase().includes(q) ||
        report.keywordsRefined.toLowerCase().includes(q)
      );
      allResults.push(...reportMatches);
    }
  }

  const results = allResults.slice(0, MAX_SEARCH_RESULTS);

  return Response.json(
    {
      ok: true,
      data: {
        results: results,
        total: results.length,
        query: q,
      },
    },
    { headers: GET_HEADERS }
  );
}
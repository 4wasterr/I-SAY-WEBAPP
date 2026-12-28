export async function GET() {
  return Response.json({
    tallies: [],
    responses: [],
    timestamp: new Date().toISOString(),
  });
}

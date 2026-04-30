import { httpRouter } from "convex/server";
import { httpAction } from "./_generated/server";
import { api } from "./_generated/api";

const http = httpRouter();

// CORS headers for GitHub Pages origin
function corsHeaders(origin: string) {
  return {
    "Access-Control-Allow-Origin": origin || "*",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
  };
}

// Handle preflight
http.route({
  path: "/submit-enquiry",
  method: "OPTIONS",
  handler: httpAction(async (_, request) => {
    const origin = request.headers.get("Origin") ?? "*";
    return new Response(null, { status: 204, headers: corsHeaders(origin) });
  }),
});

// POST /submit-enquiry — called by the contact form
http.route({
  path: "/submit-enquiry",
  method: "POST",
  handler: httpAction(async (ctx, request) => {
    const origin = request.headers.get("Origin") ?? "*";
    try {
      const body = await request.json();
      const { name, phone, event, date, message } = body;

      if (!name || !phone) {
        return new Response(
          JSON.stringify({ success: false, error: "Name and phone are required" }),
          { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders(origin) } }
        );
      }

      const result = await ctx.runMutation(api.enquiries.submitEnquiry, {
        name: String(name),
        phone: String(phone),
        event: event ? String(event) : undefined,
        date: date ? String(date) : undefined,
        message: message ? String(message) : undefined,
      });

      return new Response(
        JSON.stringify({ success: true, id: result.id }),
        { status: 200, headers: { "Content-Type": "application/json", ...corsHeaders(origin) } }
      );
    } catch (err) {
      return new Response(
        JSON.stringify({ success: false, error: "Server error" }),
        { status: 500, headers: { "Content-Type": "application/json", ...corsHeaders(origin) } }
      );
    }
  }),
});

export default http;

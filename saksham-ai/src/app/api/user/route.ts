

export async function GET(request: Request) {
  console.log("GET request received", request);
  return new Response("Hello, this is the user router!");
}
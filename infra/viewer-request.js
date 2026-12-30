// CloudFront Function, run on every request. It runs in CloudFront's own
// JavaScript runtime, so it can't import anything or use newer syntax such as
// optional chaining. A syntax error there makes every page return 503.

const CANONICAL = "https://www.avsconsultantsllc.com";

// Addresses from the old Wix site.
const REDIRECTS = {
  "/book-online": "/",
  "/service-page/corporate-services": "/office-supplies",
  "/service-page/technology-services": "/",
};

// biome-ignore lint/correctness/noUnusedVariables: CloudFront calls it by name
function handler(event) {
  const request = event.request;
  const path = request.uri.replace(/\/+$/, "") || "/";
  const target = REDIRECTS[path];

  if (request.headers.host.value === "avsconsultantsllc.com") {
    return redirect(CANONICAL + (target || request.uri));
  }
  if (target) return redirect(target);

  // Pages are stored as folders: /office-supplies/index.html.
  if (!/\.[^/]+$/.test(path)) {
    request.uri = path === "/" ? "/index.html" : `${path}/index.html`;
  }
  return request;
}

function redirect(location) {
  return {
    statusCode: 301,
    statusDescription: "Moved Permanently",
    headers: { location: { value: location } },
  };
}

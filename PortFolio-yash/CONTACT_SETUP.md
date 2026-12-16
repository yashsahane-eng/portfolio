# Contact Form Setup

The portfolio does not currently have an email service or backend endpoint. The form only reports success after a configured endpoint responds with a successful HTTP status; without one, it clearly reports that no message was sent and keeps the direct `mailto:` option available.

## Configure an endpoint

Set `VITE_CONTACT_ENDPOINT` to the URL of a secure backend endpoint in the local environment and in the deployment environment:

```env
VITE_CONTACT_ENDPOINT=<your-secure-contact-endpoint>
```

The endpoint must accept `POST` requests with `Content-Type: application/json` and a JSON body containing `name`, `email`, `subject`, and `message`. Return a `2xx` status only after the message has been accepted for delivery. Non-`2xx` responses are shown as send failures.

Implement email delivery, validation, spam protection, rate limiting, and any provider credentials on the server. `VITE_` values are public in a browser bundle; never put API keys or private credentials in this variable. Configure CORS on the endpoint to allow the portfolio origin.

After setting the variable, restart the Vite development server. The direct email link and copy-email action work independently of the form endpoint.
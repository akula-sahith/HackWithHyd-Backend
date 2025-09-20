import * as FlexPrice from "@flexprice/sdk";
import * as dotenv from "dotenv";

dotenv.config();

// Configure the API client with type safety
const defaultClient = FlexPrice.ApiClient.instance;
defaultClient.basePath = "https://api.cloud.flexprice.io/v1";

const apiKeyAuth = defaultClient.authentications["ApiKeyAuth"];
apiKeyAuth.apiKey = process.env.FLEXPRICE_API_KEY;
apiKeyAuth.in = "header";
apiKeyAuth.name = "x-api-key";

// Type-safe API calls
const eventsApi = new FlexPrice.EventsApi();
try {
  const result = await eventsApi.eventsPost({ event: eventRequest });
  console.log("Event created:", result);
} catch (error) {
  console.error("Error:", error);
}


// export const eventsApi = new FlexPrice.EventsApi();
export const customersApi = new FlexPrice.CustomersApi();
export const invoicesApi = new FlexPrice.InvoicesApi();

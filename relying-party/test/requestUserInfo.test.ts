import { requestUserInfo } from "../src/requestUserInfo";
import { mockIdentityProviderPublicJWKs, mockRelyingParty, mockUserInfo } from "./mocks";

const authenticationRequest = {
  code_verifier: "",
  provider_jwks: mockIdentityProviderPublicJWKs,
  redirect_uri: "",
  revocation_endpoint: "",
  state: "",
  token_endpoint: "",
  userinfo_endpoint: "",
};

describe("request user info", () => {
  test("it fails on invalid claims format", async () => {
    await expect(
      requestUserInfo(
        {
          ...(await mockRelyingParty.getConfiguration()),
          async httpClient() {
            return {
              status: 200,
              headers: { "content-type": "application/jose" },
              body: await mockUserInfo({ "https://attributes.spid.gov.it/name": 42 }),
            };
          },
        },
        authenticationRequest,
        ""
      )
    ).rejects.toThrow("Invalid user info response");
  });
  // examples from the "User attributes" page of the SPID/CIE OIDC technical rules
  const structuredClaims = {
    email_verified: true,
    phone_number_verified: false,
    address: {
      street_address: "Via Liszt 21",
      postal_code: "00144",
      locality: "Roma",
      region: "RM",
      country_code: "IT",
    },
    place_of_birth: { region: "MI", locality: "F205" },
    document_details: {
      type: "cartaIdentita",
      document_number: "AS09452389",
      issuer: { name: "ComuneRoma" },
      date_of_issuance: "2013-01-02",
      date_of_expiry: "2013-01-31",
    },
  };
  const stringClaims = {
    email_verified: "true",
    phone_number_verified: "false",
    address: "Via Liszt 21, 00144 Roma",
    place_of_birth: "F205",
    document_details: "AS09452389",
  };
  test.each([
    ["structured", structuredClaims],
    ["string", stringClaims],
  ])("it accepts %s claims", async (_, claims) => {
    await expect(
      requestUserInfo(
        {
          ...(await mockRelyingParty.getConfiguration()),
          async httpClient() {
            return {
              status: 200,
              headers: { "content-type": "application/jose" },
              body: await mockUserInfo({ sub: "sub", ...claims }),
            };
          },
        },
        authenticationRequest,
        ""
      )
    ).resolves.toEqual({ sub: "sub", ...claims });
  });
  test.each([{ email_verified: 1 }, { place_of_birth: ["F205"] }, { document_details: 42 }])(
    "it fails on invalid claim %j",
    async (claims) => {
      await expect(
        requestUserInfo(
          {
            ...(await mockRelyingParty.getConfiguration()),
            async httpClient() {
              return {
                status: 200,
                headers: { "content-type": "application/jose" },
                body: await mockUserInfo(claims),
              };
            },
          },
          authenticationRequest,
          ""
        )
      ).rejects.toThrow("Invalid user info response");
    }
  );
  test("it fails on bad response", async () => {
    await expect(
      requestUserInfo(
        {
          ...(await mockRelyingParty.getConfiguration()),
          async httpClient() {
            return { status: 400, headers: {}, body: "" };
          },
        },
        authenticationRequest,
        ""
      )
    ).rejects.toThrow("User info request failed");
  });
});

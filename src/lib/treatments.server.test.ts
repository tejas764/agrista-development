import assert from "node:assert/strict";
import test from "node:test";

import { retrieveTreatmentGuidance, TreatmentProviderError } from "./treatments.server.ts";

const diagnosis = {
  detectedCrop: "Tomato",
  selectedCrop: "Tomato",
  condition: "Possible early blight",
  alternativeConditions: ["Nutrient stress"],
  severity: "moderate",
  confidence: 68,
  uncertaintyNote: "Other leaf problems can look similar.",
  symptoms: ["Concentric leaf spots"],
};

const candidate = {
  recommendationType: "active_ingredient",
  activeIngredient: "Example ingredient",
  targetCrop: "Tomato",
  targetCondition: "Early blight",
  rationale: "Supported by the source.",
  sourceUrl: "https://ppqs.gov.in/record",
  dose: "model-generated dose",
};
const output = {
  causeCategory: "fungal",
  generalCare: ["Check nearby plants."],
  organicManagement: [],
  organicBiological: [],
  chemical: [candidate],
};
const opened = [{
  name: "browser.open",
  output: "L1: URL: https://ppqs.gov.in/record\nL2: Official record\nL3: Tomato early blight Example ingredient",
}];

test("uses the research key and requires official evidence before showing a product", async (t) => {
  const originalKey = process.env["GROQ_SPRAY_API_KEY"];
  process.env["GROQ_SPRAY_API_KEY"] = "research-test-key";
  t.after(() => {
    if (originalKey === undefined) delete process.env["GROQ_SPRAY_API_KEY"];
    else process.env["GROQ_SPRAY_API_KEY"] = originalKey;
  });
  let evidence: typeof opened = [];
  t.mock.method(globalThis, "fetch", async (_url: string, init: RequestInit) => {
    assert.equal(new Headers(init.headers).get("authorization"), "Bearer research-test-key");
    const request = JSON.parse(String(init.body));
    assert.deepEqual(request.tools, [{ type: "browser_search" }]);
    assert.equal(JSON.parse(request.messages[1].content).diagnosis.crop, "Tomato");
    return Response.json({ choices: [{ message: {
      content: JSON.stringify(output), executed_tools: evidence,
    } }] });
  });

  const unsupported = await retrieveTreatmentGuidance(diagnosis, "en");
  assert.deepEqual(unsupported.chemical, []);

  evidence = opened;
  const supported = await retrieveTreatmentGuidance(diagnosis, "en");
  assert.equal(supported.chemical.length, 1);
  assert.equal(supported.chemical[0]?.sourceUrl, candidate.sourceUrl);
  assert.equal(supported.chemical[0]?.dose, null);

  const uncertain = await retrieveTreatmentGuidance({ ...diagnosis, confidence: 30 }, "en");
  assert.deepEqual(uncertain.chemical, []);
});

test("does not retry an uncertain network failure", async () => {
  const originalFetch = globalThis.fetch;
  const originalSprayApiKey = process.env["GROQ_SPRAY_API_KEY"];
  let attempts = 0;
  process.env["GROQ_SPRAY_API_KEY"] = "spray-only-test-key";
  globalThis.fetch = (async () => {
    attempts += 1;
    throw new TypeError("network connection reset");
  }) as typeof fetch;

  try {
    await assert.rejects(
      retrieveTreatmentGuidance(diagnosis, "en"),
      (error: unknown) =>
        error instanceof TreatmentProviderError && error.code === "TREATMENT_PROVIDER_UNAVAILABLE",
    );
    assert.equal(attempts, 1);
  } finally {
    globalThis.fetch = originalFetch;
    if (originalSprayApiKey === undefined) delete process.env["GROQ_SPRAY_API_KEY"];
    else process.env["GROQ_SPRAY_API_KEY"] = originalSprayApiKey;
  }
});

test("classifies provider timeouts without retrying", async () => {
  const originalFetch = globalThis.fetch;
  const originalSprayApiKey = process.env["GROQ_SPRAY_API_KEY"];
  let attempts = 0;
  process.env["GROQ_SPRAY_API_KEY"] = "spray-only-test-key";
  globalThis.fetch = (async () => {
    attempts += 1;
    throw new DOMException("upstream timeout detail", "TimeoutError");
  }) as typeof fetch;

  try {
    await assert.rejects(
      retrieveTreatmentGuidance(diagnosis, "en"),
      (error: unknown) => error instanceof Error && error.message === "TREATMENT_PROVIDER_TIMEOUT",
    );
    assert.equal(attempts, 1);
  } finally {
    globalThis.fetch = originalFetch;
    if (originalSprayApiKey === undefined) delete process.env["GROQ_SPRAY_API_KEY"];
    else process.env["GROQ_SPRAY_API_KEY"] = originalSprayApiKey;
  }
});

test("does not retry provider server errors", async () => {
  const originalFetch = globalThis.fetch;
  const originalSprayApiKey = process.env["GROQ_SPRAY_API_KEY"];
  let attempts = 0;
  process.env["GROQ_SPRAY_API_KEY"] = "spray-only-test-key";
  globalThis.fetch = (async () => {
    attempts += 1;
    return new Response("private provider detail", { status: 503 });
  }) as typeof fetch;

  try {
    const requestId = crypto.randomUUID();
    await assert.rejects(
      retrieveTreatmentGuidance(diagnosis, "en", requestId),
      (error: unknown) =>
        error instanceof Error &&
        error.message === "TREATMENT_PROVIDER_UNAVAILABLE" &&
        "status" in error &&
        error.status === 503 &&
        "requestId" in error &&
        error.requestId === requestId,
    );
    assert.equal(attempts, 1);
  } finally {
    globalThis.fetch = originalFetch;
    if (originalSprayApiKey === undefined) delete process.env["GROQ_SPRAY_API_KEY"];
    else process.env["GROQ_SPRAY_API_KEY"] = originalSprayApiKey;
  }
});

test("classifies provider authentication failures without exposing upstream body", async () => {
  const originalFetch = globalThis.fetch;
  const originalSprayApiKey = process.env["GROQ_SPRAY_API_KEY"];
  process.env["GROQ_SPRAY_API_KEY"] = "spray-only-test-key";
  globalThis.fetch = (async () =>
    new Response("secret authorization detail", { status: 401 })) as typeof fetch;

  try {
    const requestId = crypto.randomUUID();
    await assert.rejects(
      retrieveTreatmentGuidance(diagnosis, "en", requestId),
      (error: unknown) =>
        error instanceof Error &&
        error.message === "TREATMENT_PROVIDER_AUTH_FAILED" &&
        "status" in error &&
        error.status === 401 &&
        !error.message.includes("secret authorization detail"),
    );
  } finally {
    globalThis.fetch = originalFetch;
    if (originalSprayApiKey === undefined) delete process.env["GROQ_SPRAY_API_KEY"];
    else process.env["GROQ_SPRAY_API_KEY"] = originalSprayApiKey;
  }
});

test("classifies Groq generated-output parse failures without leaking private details", async () => {
  const originalFetch = globalThis.fetch;
  const originalSprayApiKey = process.env["GROQ_SPRAY_API_KEY"];
  process.env["GROQ_SPRAY_API_KEY"] = "spray-only-test-key";
  let attempts = 0;
  globalThis.fetch = (async () => {
    attempts += 1;
    return new Response(
      JSON.stringify({
        error: {
          type: "invalid_request_error",
          message:
            "Parsing failed. The model generated output that could not be parsed. Please adjust your prompt. See 'failed_generation' for more details. Diagnosis: Possible early blight; token=secret-value https://private.example/path",
        },
      }),
      { status: 400 },
    );
  }) as typeof fetch;

  try {
    await assert.rejects(retrieveTreatmentGuidance(diagnosis, "en"), (error: unknown) => {
      assert.ok(error instanceof TreatmentProviderError);
      assert.equal(error.code, "TREATMENT_PROVIDER_INVALID_RESPONSE");
      assert.equal(error.status, 400);
      assert.equal(error.providerErrorType, "invalid_request_error");
      assert.match(error.providerMessage ?? "", /model generated output that could not be parsed/i);
      assert.equal(error.failureStage, "provider_output_parsing");
      assert.doesNotMatch(
        error.providerMessage ?? "",
        /Possible early blight|secret-value|private\.example/,
      );
      return true;
    });
    assert.equal(attempts, 1);
  } finally {
    globalThis.fetch = originalFetch;
    if (originalSprayApiKey === undefined) delete process.env["GROQ_SPRAY_API_KEY"];
    else process.env["GROQ_SPRAY_API_KEY"] = originalSprayApiKey;
  }
});

test("turns provider rate limits into a safe recoverable error", async () => {
  const originalFetch = globalThis.fetch;
  const originalSprayApiKey = process.env["GROQ_SPRAY_API_KEY"];
  process.env["GROQ_SPRAY_API_KEY"] = "spray-only-test-key";
  globalThis.fetch = (async () =>
    new Response("private upstream detail", { status: 429 })) as typeof fetch;

  try {
    const requestId = crypto.randomUUID();
    await assert.rejects(
      retrieveTreatmentGuidance(diagnosis, "en", requestId),
      (error: unknown) =>
        error instanceof Error &&
        error.message === "TREATMENT_PROVIDER_RATE_LIMITED" &&
        "status" in error &&
        error.status === 429 &&
        "requestId" in error &&
        error.requestId === requestId,
    );
  } finally {
    globalThis.fetch = originalFetch;
    if (originalSprayApiKey === undefined) delete process.env["GROQ_SPRAY_API_KEY"];
    else process.env["GROQ_SPRAY_API_KEY"] = originalSprayApiKey;
  }
});

test("captures only documented rate-limit headers and does not retry a 429", async () => {
  const originalFetch = globalThis.fetch;
  const originalSprayApiKey = process.env["GROQ_SPRAY_API_KEY"];
  process.env["GROQ_SPRAY_API_KEY"] = "spray-only-test-key";
  let attempts = 0;
  globalThis.fetch = (async () => {
    attempts += 1;
    return new Response(
      JSON.stringify({
        error: {
          type: "rate_limit_exceeded",
          message:
            "Rate limit reached for this request. Diagnosis: Possible early blight. token=secret-value https://private.example/path",
        },
      }),
      {
        status: 429,
        headers: {
          "retry-after": "142",
          "x-ratelimit-limit-requests": "1000",
          "x-ratelimit-remaining-requests": "1000",
          "x-ratelimit-reset-requests": "1ms",
          "x-ratelimit-limit-tokens": "8000",
          "x-ratelimit-remaining-tokens": "8000",
          "x-ratelimit-reset-tokens": "1ms",
        },
      },
    );
  }) as typeof fetch;

  try {
    await assert.rejects(retrieveTreatmentGuidance(diagnosis, "en"), (error: unknown) => {
      assert.ok(error instanceof TreatmentProviderError);
      assert.equal(error.message, "TREATMENT_PROVIDER_RATE_LIMITED;retry_after_ms=142000");
      assert.deepEqual(error.rateLimit, {
        retryAfterMs: 142_000,
        requestsLimit: 1000,
        requestsRemaining: 1000,
        requestsResetMs: 1,
        tokensLimit: 8000,
        tokensRemaining: 8000,
        tokensResetMs: 1,
      });
      assert.equal(error.providerErrorType, "rate_limit_exceeded");
      const providerMessage = error.providerMessage;
      assert.match(providerMessage ?? "", /Rate limit reached for this request/);
      assert.doesNotMatch(
        providerMessage ?? "",
        /Possible early blight|secret-value|private\.example/,
      );
      assert.doesNotMatch(error.message, /rate_limit_exceeded|Possible early blight|secret-value/);
      assert.doesNotMatch(JSON.stringify(error), /rate_limit_exceeded|Rate limit reached/);
      return true;
    });
    assert.equal(attempts, 1);
  } finally {
    globalThis.fetch = originalFetch;
    if (originalSprayApiKey === undefined) delete process.env["GROQ_SPRAY_API_KEY"];
    else process.env["GROQ_SPRAY_API_KEY"] = originalSprayApiKey;
  }
});

test("rejects malformed structured model output without exposing its contents", async () => {
  const originalFetch = globalThis.fetch;
  const originalSprayApiKey = process.env["GROQ_SPRAY_API_KEY"];
  process.env["GROQ_SPRAY_API_KEY"] = "spray-only-test-key";
  globalThis.fetch = (async () =>
    new Response(
      JSON.stringify({ choices: [{ message: { content: "not-json-private-upstream-detail" } }] }),
      { status: 200 },
    )) as typeof fetch;

  try {
    await assert.rejects(
      retrieveTreatmentGuidance(diagnosis, "en"),
      (error: unknown) =>
        error instanceof TreatmentProviderError &&
        error.message === "TREATMENT_PROVIDER_INVALID_RESPONSE" &&
        error.failureStage === "invalid_json",
    );
  } finally {
    globalThis.fetch = originalFetch;
    if (originalSprayApiKey === undefined) delete process.env["GROQ_SPRAY_API_KEY"];
    else process.env["GROQ_SPRAY_API_KEY"] = originalSprayApiKey;
  }
});

test("rejects incomplete structured model output", async () => {
  const originalFetch = globalThis.fetch;
  const originalSprayApiKey = process.env["GROQ_SPRAY_API_KEY"];
  process.env["GROQ_SPRAY_API_KEY"] = "spray-only-test-key";
  globalThis.fetch = (async () =>
    new Response(
      JSON.stringify({
        choices: [{ message: { content: JSON.stringify({ causeCategory: "fungal" }) } }],
      }),
      { status: 200 },
    )) as typeof fetch;

  try {
    await assert.rejects(
      retrieveTreatmentGuidance(diagnosis, "en"),
      (error: unknown) =>
        error instanceof TreatmentProviderError &&
        error.message === "TREATMENT_PROVIDER_INVALID_RESPONSE" &&
        error.failureStage === "schema_validation",
    );
  } finally {
    globalThis.fetch = originalFetch;
    if (originalSprayApiKey === undefined) delete process.env["GROQ_SPRAY_API_KEY"];
    else process.env["GROQ_SPRAY_API_KEY"] = originalSprayApiKey;
  }
});

test("classifies provider responses truncated at the completion limit without exposing content", async () => {
  const originalFetch = globalThis.fetch;
  const originalSprayApiKey = process.env["GROQ_SPRAY_API_KEY"];
  process.env["GROQ_SPRAY_API_KEY"] = "spray-only-test-key";
  globalThis.fetch = (async () =>
    new Response(
      JSON.stringify({
        choices: [
          {
            finish_reason: "length",
            message: { content: null, executed_tools: [] },
          },
        ],
      }),
      { status: 200 },
    )) as typeof fetch;

  try {
    await assert.rejects(
      retrieveTreatmentGuidance(diagnosis, "en"),
      (error: unknown) =>
        error instanceof TreatmentProviderError &&
        error.message === "TREATMENT_PROVIDER_INVALID_RESPONSE" &&
        error.failureStage === "truncated_content",
    );
  } finally {
    globalThis.fetch = originalFetch;
    if (originalSprayApiKey === undefined) delete process.env["GROQ_SPRAY_API_KEY"];
    else process.env["GROQ_SPRAY_API_KEY"] = originalSprayApiKey;
  }
});

test("requires the spray-specific key even when the ordinary Groq key exists", async () => {
  const originalFetch = globalThis.fetch;
  const originalApiKey = process.env["GROQ_API_KEY"];
  const originalSprayApiKey = process.env["GROQ_SPRAY_API_KEY"];
  process.env["GROQ_API_KEY"] = "ordinary-ai-test-key";
  delete process.env["GROQ_SPRAY_API_KEY"];
  let providerRequested = false;
  globalThis.fetch = (async () => {
    providerRequested = true;
    throw new Error("Treatment request must not be sent without the spray key");
  }) as typeof fetch;

  try {
    await assert.rejects(
      retrieveTreatmentGuidance(diagnosis, "en"),
      (error: unknown) =>
        error instanceof Error && error.message === "TREATMENT_PROVIDER_NOT_CONFIGURED",
    );
    assert.equal(providerRequested, false);
  } finally {
    globalThis.fetch = originalFetch;
    if (originalApiKey === undefined) delete process.env["GROQ_API_KEY"];
    else process.env["GROQ_API_KEY"] = originalApiKey;
    if (originalSprayApiKey === undefined) delete process.env["GROQ_SPRAY_API_KEY"];
    else process.env["GROQ_SPRAY_API_KEY"] = originalSprayApiKey;
  }
});

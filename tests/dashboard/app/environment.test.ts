import { afterEach, beforeEach, describe, expect, test } from "bun:test";

import { getApiUrl, getPublicApiUrl } from "../../../apps/dashboard/src/app/environment";

const previousApiUrl = process.env.BASANGO_DASHBOARD_API_URL;

describe("getApiUrl", () => {
  beforeEach(() => {
    delete process.env.BASANGO_DASHBOARD_API_URL;
  });

  afterEach(() => {
    if (previousApiUrl === undefined) {
      delete process.env.BASANGO_DASHBOARD_API_URL;
    } else {
      process.env.BASANGO_DASHBOARD_API_URL = previousApiUrl;
    }
  });

  test("uses the internal address on the server", () => {
    process.env.BASANGO_DASHBOARD_API_URL = "http://api:3080";

    expect(getApiUrl()).toBe("http://api:3080");
    expect(getPublicApiUrl()).not.toBe("http://api:3080");
  });

  test("falls back to the public address", () => {
    expect(getApiUrl()).toBe(getPublicApiUrl());
  });

  test("ignores an empty address", () => {
    process.env.BASANGO_DASHBOARD_API_URL = "";

    expect(getApiUrl()).toBe(getPublicApiUrl());
  });
});

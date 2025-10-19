import axios from "axios";

describe("dummyjson API Tests for login and authorization", () => {
  const BASE_URL = "https://dummyjson.com";
  const credentials = { username: 'emilys', password: 'emilyspass', expiresInMins: 30 };

  test("POST /auth/login successfully logins user and returns JWT tokens", async () => {
    const response = await axios.post(`${BASE_URL}/auth/login`, credentials);
    console.log(response.data);
    expect(response.status).toBe(200);
    expect(response.data.username).toBe(credentials.username);
    expect(response.data.accessToken).not.toBeNull();
    expect(response.data.refreshToken).not.toBeNull();
  });

  describe("dummyjson API Tests with using JWT token", () => {
    var accessToken: string;
    var refreshToken: string;

    beforeAll(async () => {
      const response = await axios.post(`${BASE_URL}/auth/login`, credentials);
      accessToken = response.data.accessToken;
      refreshToken = response.data.refreshToken;
    });

    test("POST /auth/me returns currenly logged in user", async () => {
      const response = await axios.get(`${BASE_URL}/auth/me`, {
        headers: { Authorization: `Bearer ${accessToken}` }
      });
      console.log(response.data);
      expect(response.status).toBe(200);
      expect(response.data.username).toBe(credentials.username);
    });

    test("POST /auth/refresh returns refreshed tokens", async () => {
      const body = {
        refreshToken: `${refreshToken}`,
        expiresInMins: 30
      };
      const response = await axios.post(`${BASE_URL}/auth/refresh`, body);
      console.log(response.data);
      expect(response.status).toBe(200);
      expect(response.data.accessToken).not.toBe(accessToken);
      expect(response.data.refreshToken).not.toBe(refreshToken);
    });

  });
});



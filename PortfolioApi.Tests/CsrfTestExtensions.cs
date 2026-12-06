using System.Net.Http.Json;
using System.Text.Json;

namespace PortfolioApi.Tests;

// Hulpmethoden voor HTTP-tests met CSRF-beveiliging.
public static class CsrfTestExtensions
{
    // Haalt een geldig CSRF-token op bij de API.
    private static async Task<string> GetCsrfTokenAsync(HttpClient client)
    {
        using var response = await client.GetAsync("/api/security/csrf");

        response.EnsureSuccessStatusCode();

        var data = await response.Content.ReadFromJsonAsync<JsonElement>();

        return data.GetProperty("token").GetString()
            ?? throw new InvalidOperationException("CSRF-token ontbreekt.");
    }

    // Verstuurt een verzoek met een geldig CSRF-token.
    private static async Task<HttpResponseMessage> SendWithCsrfAsync(
        HttpClient client,
        HttpMethod method,
        string url,
        HttpContent? content = null)
    {
        var token = await GetCsrfTokenAsync(client);

        using var request = new HttpRequestMessage(method, url);

        request.Headers.Add("X-CSRF-TOKEN", token);
        request.Content = content;

        return await client.SendAsync(request);
    }

    // POST met JSON en CSRF-token.
    public static Task<HttpResponseMessage> PostWithCsrfAsync<T>(
        this HttpClient client,
        string url,
        T data)
    {
        return SendWithCsrfAsync(
            client, HttpMethod.Post, url, JsonContent.Create(data));
    }

    // PUT met JSON en CSRF-token.
    public static Task<HttpResponseMessage> PutWithCsrfAsync<T>(
        this HttpClient client,
        string url,
        T data)
    {
        return SendWithCsrfAsync(
            client, HttpMethod.Put, url, JsonContent.Create(data));
    }

    // DELETE met CSRF-token.
    public static Task<HttpResponseMessage> DeleteWithCsrfAsync(
        this HttpClient client,
        string url)
    {
        return SendWithCsrfAsync(client, HttpMethod.Delete, url);
    }

    // POST zonder JSON, bijvoorbeeld bij uitloggen.
    public static Task<HttpResponseMessage> PostWithCsrfAsync(
        this HttpClient client,
        string url,
        HttpContent? content)
    {
        return SendWithCsrfAsync(client, HttpMethod.Post, url, content);
    }
}
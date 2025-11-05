using appointment.Server.Controllers;
using appointment.Server.Models;
using System.Text.Json;

public class ApiService : IApiService
{
    private static readonly JsonSerializerOptions _jsonOpts =
        new(JsonSerializerDefaults.Web) { PropertyNameCaseInsensitive = true };

    private readonly HttpClient _httpClient;
    public ApiService(HttpClient httpClient) => _httpClient = httpClient;

    public async Task<List<MenuModel>> GetFoodMenusAsync()
    {
        using var response = await _httpClient.GetAsync(
            "https://free-food-menus-api-two.vercel.app/burgers",
            HttpCompletionOption.ResponseHeadersRead);

        response.EnsureSuccessStatusCode();

        var json = await response.Content.ReadAsStringAsync();
        return JsonSerializer.Deserialize<List<MenuModel>>(json, _jsonOpts) ?? new();
    }
}

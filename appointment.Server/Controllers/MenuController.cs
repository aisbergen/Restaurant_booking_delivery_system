using appointment.Server.Controllers;
using appointment.Server.Models;
using Microsoft.AspNetCore.Mvc;

[ApiController]
[Route("menu")]
public class MenuController : ControllerBase
{
    private readonly IApiService _apiService;
    public MenuController(IApiService apiService) => _apiService = apiService;

    [HttpGet]
    public async Task<ActionResult<IEnumerable<MenuModel>>> Get()
        => Ok(await _apiService.GetFoodMenusAsync());
}

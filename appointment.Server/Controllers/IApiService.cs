using appointment.Server.Models;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace appointment.Server.Controllers
{
    public interface IApiService
    {
        Task<List<MenuModel>> GetFoodMenusAsync();
    }
}

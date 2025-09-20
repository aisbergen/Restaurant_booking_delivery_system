using System.Collections.Generic;
using System.Threading.Tasks;

namespace appointment.Server.Services
{
    public interface IApiService
    {
        Task<List<MenuModel>> GetFoodMenusAsync();
    }
}

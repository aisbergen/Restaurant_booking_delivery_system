using Microsoft.AspNetCore.Identity;

namespace appointment.Server.Models
{
    public class ApplicationUser : IdentityUser
    {
        public int Id { get; set; }
        public string Name { get; set; }
        public string Surname { get; set; }
        public string Address { get; set; }
    }
   
}

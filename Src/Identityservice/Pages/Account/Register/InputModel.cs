using System.ComponentModel.DataAnnotations;

namespace Identityservice.Pages.Account.Register
{
    public class InputModel
    {

        [Required] 
        public string? Email { get; set; }
        [Required]
        public string? Username { get; set; }
        [Required]
        public string? Fullname { get; set; }
        [Required]
        public string? Password { get; set; }
        public bool RememberLogin { get; set; }
        public string? ReturnUrl { get; set; }
        public string? Button { get; set; }
    }
}

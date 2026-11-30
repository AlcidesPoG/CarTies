using Duende.IdentityModel;
using Identityservice.Models;
using Identityservice.Pages.Account.Login;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;
using System.Security.Claims;

namespace Identityservice.Pages.Account.Register
{
    [SecurityHeaders]
    [AllowAnonymous]
    public class IndexModel(UserManager<ApplicationUser> userManager, IConfiguration config) : PageModel
    {

        [BindProperty] public InputModel Input { get; set; } = null!;
        [BindProperty] public bool RegisterSuccess { get; set; }

        public string ClientAppUrl => config["ClientAppUrl"]!;
        public IActionResult OnGet(string? returnUrl)
        {
            Input = new InputModel
            {
                ReturnUrl = returnUrl
            };

            return Page();
        }

        public async  Task<IActionResult> OnPost() 
        {
            if (Input?.Button != "register") return Redirect("~/");

            if (!ModelState.IsValid) return Page();

            var user = new ApplicationUser
            {
                UserName = Input.Username,
                Email = Input.Email,
                EmailConfirmed = true
            };

            var result = await userManager.CreateAsync(user, Input.Password!);

            if (result.Succeeded)
            {
                await userManager.AddClaimsAsync(user, [new Claim(JwtClaimTypes.Name, Input.Fullname!)]);
            }

            RegisterSuccess = true;

            return Page();
        }
    }
}

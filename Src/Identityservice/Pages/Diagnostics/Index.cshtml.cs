using Duende.IdentityServer.Extensions;
using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;

namespace Identityservice.Pages.Diagnostics
{
    [SecurityHeaders]
    [Authorize]
    public class Index : PageModel
    {
        public ViewModel View { get; set; } = default!;

        public async Task<IActionResult> OnGetAsync(CancellationToken ct)
        {
            //Replace with an authorization policy check
            if (!HttpContext.User.IsAuthenticated())
            {
                Console.WriteLine("User is not authenticated");
                return NotFound();
            }

            View = new ViewModel(await HttpContext.AuthenticateAsync());

            return Page();
        }
    }
}

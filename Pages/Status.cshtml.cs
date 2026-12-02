using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;

namespace IzharPortfolio.Pages;

[ResponseCache(Duration = 0, Location = ResponseCacheLocation.None, NoStore = true)]
public sealed class StatusModel : PageModel
{
    public int StatusCodeValue { get; private set; }
    public void OnGet(int code)
    {
        StatusCodeValue = code is >= 400 and <= 599 ? code : 404;
        Response.StatusCode = StatusCodeValue;
    }
}

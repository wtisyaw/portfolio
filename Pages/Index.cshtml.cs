using System.ComponentModel.DataAnnotations;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;

namespace IzharPortfolio.Pages;

// Portfolio text, image paths, links, and the contact recipient live in Index.cshtml.
// This model handles visitor input only; it loads no content or configuration.
public sealed class IndexModel : PageModel
{
    public bool ContactDraftReady { get; private set; }

    [BindProperty]
    public ContactInput Input { get; set; } = new();

    [BindProperty, StringLength(100)]
    public string? Website { get; set; }

    public void OnGet() { }

    // Fallback for browsers without JavaScript. Antiforgery validation is automatic.
    // This handler sends no email, stores nothing, and never accepts a recipient.
    public IActionResult OnPostContact()
    {
        if (!string.IsNullOrWhiteSpace(Website)) return BadRequest();

        CheckTrimmedLength(nameof(Input.Name), Input.Name, 2, "Your name");
        CheckTrimmedLength(nameof(Input.Subject), Input.Subject, 3, "Project or subject");
        CheckTrimmedLength(nameof(Input.Message), Input.Message, 20, "Your message");

        if (!ModelState.IsValid) return Page();
        ContactDraftReady = true;
        return Page();
    }

    private void CheckTrimmedLength(string property, string? value, int minimum, string label)
    {
        // Required/StringLength handle empty and short values. Catch padding too.
        if (value is not null && value.Length >= minimum && value.Trim().Length < minimum)
        {
            ModelState.AddModelError($"Input.{property}",
                $"{label} must contain at least {minimum} characters, excluding extra spaces.");
        }
    }

    public sealed class ContactInput
    {
        [Required, StringLength(100, MinimumLength = 2)]
        [Display(Name = "Your name")]
        public string Name { get; set; } = "";

        [Required, EmailAddress, StringLength(254)]
        [Display(Name = "Your email")]
        public string Email { get; set; } = "";

        [Required, StringLength(120, MinimumLength = 3)]
        [Display(Name = "Project or subject")]
        public string Subject { get; set; } = "";

        [Required, StringLength(2000, MinimumLength = 20)]
        [Display(Name = "Your message")]
        public string Message { get; set; } = "";
    }
}

# Izhar Portfolio - eight-section Razor Pages template

A single scrolling portfolio with the existing dark/pink design, Tailwind Play CDN, and Font Awesome icons. All portfolio content is written directly in **Pages/Index.cshtml**. There is no portfolio JSON file, content service, database, Preview folder, project-detail page, or project popup.

## Sections

| Section | Included content | Edit in Index.cshtml |
|---|---|---|
| Hero | Name, role/tagline, profile photo slot, field of study, introduction | SECTION 1 |
| About Me | Biography, interests, career goals, development approach | SECTION 2 |
| Education | University/college, diploma/degree, study period, optional CGPA | SECTION 3 |
| Technical Skills | Application development, front-end development, databases/tools | SECTION 4 |
| Projects | Four picture cards with descriptions, technology tags, website and GitHub links | SECTION 5 |
| Experience | Current system-development role; editable dates and responsibilities | SECTION 6 |
| Certificates | Online course, professional certificate, competition/award placeholders | SECTION 7 |
| Contact | Email, LinkedIn, GitHub, downloadable resume, email-draft form | SECTION 8 |

The earlier Services section has been removed. Projects now includes the descriptions, technologies and GitHub actions requested in the updated brief, instead of the earlier image-only presentation. The sidebar has eight icon-and-label links. All links scroll within this one page; external project/credential/social links open in another tab.

## Run

The project still targets **.NET 10**. Install/use the .NET 10 SDK and a compatible Visual Studio installation.

Extract the ZIP into a new folder. Open `IzharPortfolio.sln`, choose the **http** launch profile, and run. Alternatively, from the folder containing the project file:

```powershell
dotnet restore
dotnet build
dotnet run --launch-profile http
```

Open `http://localhost:5180`.

No SQL Server setup, SMTP setup, npm installation, or CSS build is required for this template. The browser needs internet access and JavaScript to load the requested Tailwind Play CDN. Font Awesome and Poppins also use CDN references. The frontend QA screenshots used a system-font fallback, not the live Poppins CDN.

## Personalize the page

Open **Pages/Index.cshtml**. Search for the `SECTION 1` through `SECTION 8` comments. Edit ordinary HTML text directly. There is no collection/model/JSON content file to maintain.

Search for `[` in the visible text and replace all bracketed placeholders before publishing. Education, study field, academic results, employment dates and certificates were not supplied and have not been invented. The current developer role and project descriptions are editable draft content based on your existing portfolio. Review your biography and career-goal wording as well.

Your name appears in the title/description, navigation, hero, photo alt text, initials placeholder, and footer. Update each of those when adapting the template for someone else.

The standard `appsettings.json`, `appsettings.Development.json` and `Properties/launchSettings.json` remain for logging, allowed hosts and startup only. They contain no portfolio content.

### Profile picture

Add your own approved portrait here:

```text
wwwroot/images/portrait.jpg
```

Then change the existing declaration at the top of the Razor page:

```csharp
string? portraitPath = "~/images/portrait.jpg";
```

Leave it `null` to keep the initials illustration. No photograph of another person is included. Adjust the image alt text in SECTION 1 if needed.

### Education and optional CGPA

In SECTION 3, replace the qualification, institution, period, location and short academic summary. Also update the field of study in SECTION 1.

CGPA is hidden by default:

```csharp
string? educationCgpa = null;
```

To display it, replace `null` with your actual result and grading scale in quotation marks. Do not use an invented result. Copy the education `<article>` for another qualification and give the new block a top margin if needed.

### Technical skills

Edit the skill `<li>` elements in SECTION 4. All groups are visible; there are no skills tabs, ratings or fabricated proficiency percentages. Remove any tools that do not describe your own abilities.

### Projects: pictures, descriptions and links

Four starter cards are included: i-MIS Helpdesk, MaintainX, Isuzu Kaizen, and Document Approval. Keep your strongest three to six projects. Replace the descriptions and technology tags directly in each `<article data-project>`.

Set your real project addresses in the existing declarations at the top of the page:

```csharp
var helpdeskUrl = WebsiteUrl("");
var carecraveGitHubUrl = WebsiteUrl("");
var todoUrl = WebsiteUrl("");
var todoGitHubUrl = WebsiteUrl("");
var assignmentcontributionUrl = WebsiteUrl("");
var assignmentcontributionGitHubUrl = WebsiteUrl("");
var badmintonreservationUrl = WebsiteUrl("");
var badmintonreservationGitHubUrl = WebsiteUrl("");
```

Each project supports a website, a repository, or both. The picture opens the website when present, otherwise the repository. Blank/invalid links are inactive; they never navigate to a fake destination. Website and GitHub actions use independent URLs. They open in new tabs with `noopener noreferrer`.

`WebsiteUrl` is a small behavior helper in this same page. It accepts absolute HTTP/HTTPS URLs and rejects embedded credentials/other schemes. It does not verify destination availability or privacy.

Replace the sample images in:

```text
wwwroot/images/projects/
```

The four bundled images are **illustrative mockups, not production screenshots**. Each has a visible `Sample interface` badge. After replacing a mockup with a real, approved screenshot, update its alt text and remove that badge. The supplied images are 1140 x 700 pixels; a similar aspect ratio keeps cards consistent.

To add another project, duplicate an article in SECTION 5, add two URL declarations at the top of this page, and change the image/text/tags. No code-behind model changes are required.

### Experience

SECTION 6 contains an editable System Developer entry. Replace `[Start month / year]` with the real period, confirm the organization/title, and adjust the responsibilities. Duplicate the article for an internship, freelance project, university activity or volunteer role. Include only experience you actually have.

### Certificates

SECTION 7 contains three clearly marked example slots, not claimed credentials. Replace each certificate/award name, issuing organization and date. Remove cards that do not apply.

Enter public verification links in:

```csharp
var courseCredentialUrl = WebsiteUrl("");
var professionalCredentialUrl = WebsiteUrl("");
var awardCredentialUrl = WebsiteUrl("");
```

A card shows `View credential` only when its address is configured. Otherwise it remains a non-clickable placeholder. Never publish personal account-login URLs or documents with sensitive identifiers.

### Contact and social links

Fill the existing values at the top of the same page:

```csharp
var contactEmail = "";
var gitHubUrl = WebsiteUrl("");
var linkedInUrl = WebsiteUrl("");
var siteUrl = WebsiteUrl("");
```

`siteUrl` is optional canonical metadata; use the full public portfolio address including any virtual-directory path. The email form stays disabled until a valid real email is supplied. Placeholder email domains example.com, example.org and example.net are deliberately rejected.

The four contact cards stay visible as editable placeholders until their destinations are configured. Empty social links in the hero are hidden.

### Downloadable resume

Add your actual resume:

```text
wwwroot/files/resume.pdf
```

Then update the existing page declaration:

```csharp
string? resumePath = "~/files/resume.pdf";
```

Contact and footer resume links use the HTML `download` attribute. The browser controls the final download experience. Leave the declaration `null` to avoid displaying a broken file link. The template does not generate your resume or automatically check local file existence; ensure your configured file exists.

## Contact-form behavior

The existing form prepares an email draft. It **does not send mail or store submissions**. The visitor opens the draft in an email application, reviews it and sends it themselves. Editing the fields clears an old draft so the user does not accidentally send stale text.

With JavaScript, the draft is prepared in the browser. The retained Razor POST handler supports server-side validation and draft-link creation when JavaScript is unavailable; the full Tailwind appearance still depends on the CDN script. Server-side fallback execution has not been tested in this environment.

The recipient comes only from Index.cshtml, never from submitted form data. Required/length validation and the existing honeypot are retained. Mailto URLs are subject to browser and email-client length limits.

`Pages/Index.cshtml.cs` contains visitor-input validation only, not portfolio content. Error and Status remain technical error handlers, not additional portfolio content pages.

## Styling

`Pages/Shared/_Layout.cshtml` is the document shell with metadata and asset references. The requested CDN remains:

```html
<script src="https://cdn.tailwindcss.com"></script>
```

`wwwroot/js/tailwind-config.js` defines the dark/pink palette. Tailwind utility classes in the Razor page own the layout, spacing and typography. `wwwroot/css/site.css` handles small browser/interaction states. `wwwroot/js/site.js` handles navigation, sharing and email drafts. All interface icons use Font Awesome Free 6.7.2. No font files are bundled.

Tailwind describes Play CDN as a development tool rather than its recommended production setup. This project retains the CDN/no-build setup you requested. Official reference: https://v3.tailwindcss.com/docs/installation/play-cdn

Razor Pages documentation: https://learn.microsoft.com/en-us/aspnet/core/razor-pages/?view=aspnetcore-10.0

## Validation

**81 offline front-end checks passed** for this revision. These covered section order, navigation targets, core content, configured/unconfigured project and credential links, resume-link attributes, optional CGPA, safe new-tab attributes, 


drawer/focus behavior, active-section highlighting, email-draft interactions and no horizontal overflow at 320, 375, 390, 768, 1024, 1440 and 1920 pixels. JavaScript syntax was checked with Node. Rendered desktop/mobile layouts were visually inspected.

The checks used a limited HTML projection of the Razor markup in an in-memory Chromium page, with locally generated **Tailwind 4.1.10** CSS, local Font Awesome assets and a system-font fallback. The delivered app uses the requested **Tailwind v3 Play CDN** and Poppins. The tests are not proof of exact live-CDN rendering or Razor compilation. Resume tests checked link attributes, not a real resume download; no resume was supplied.

**C#/Razor compilation, server POST execution, IIS deployment, and live CDN loading were not verified.** A .NET SDK and external network access were unavailable in the runtime. Run `dotnet build` and test the actual application before deployment.

The offline test harness, generated CSS, local font assets, test contact data, screenshots and preview HTML are not included in the project ZIP.

## Before publishing

Replace all placeholders, confirm links and files, check mobile/desktop in the running application, and review every work-related description. Publish only approved screenshots, public project URLs and repositories you are authorized to share. Anything under `wwwroot` is public.
